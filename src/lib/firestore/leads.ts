import { eventoGA } from "@/lib/analytics/ga";
import {
  collection,
  doc,
  addDoc,
  deleteDoc,
  getDoc,
  getDocs,
  query,
  where,
  updateDoc,
  arrayUnion,
  serverTimestamp,
  Timestamp,
  type DocumentData,
} from "firebase/firestore";
import { db } from "@/lib/firebase";
import { leerPrimeraVisita, clasificarFuente } from "@/lib/origen";
import type { TipoLead, EstadoLead, NotaLead } from "@/lib/types";

const COL = "leads";

export interface OrigenLeadInput {
  pagina: string;
  referer: string | null;
  userAgent: string | null;
  fuente: string | null;
  /** Primera página vista en la visita (p. ej. /vender-piso/coslada). */
  entrada?: string | null;
}

interface BaseLeadInput {
  nombre: string;
  email: string;
  telefono: string;
  mensaje: string | null;
  origen: OrigenLeadInput;
  /** Si se indica, sobrescribe la fecha de creación (alta manual retroactiva). */
  fechaCreacion?: Date | null;
  /** Solo para alta manual: notifyEmail=false evita disparar la notificación. */
  notificarEmail?: boolean;
}

export interface NuevoLeadInteresInput extends BaseLeadInput {
  tipo: "interes_inmueble";
  inmuebleId: string;
  inmuebleRef: string;
  inmuebleTitulo: string;
  agenteAsignado: string | null;
}

export interface NuevoLeadValoracionInput extends BaseLeadInput {
  tipo: "valoracion_casa";
  tipoInmuebleVender: string | null;
  municipio: string | null;
  metrosVender: number | null;
  /** Rango orientativo que vio el propietario en el valorador. */
  estimacion?: EstimacionLead | null;
}

export interface NuevoLeadContactoInput extends BaseLeadInput {
  tipo: "contacto_general";
}

export interface NuevoLeadInversorInput extends BaseLeadInput {
  tipo: "inversor";
}

export type NuevoLeadInput =
  | NuevoLeadInteresInput
  | NuevoLeadValoracionInput
  | NuevoLeadContactoInput
  | NuevoLeadInversorInput;

export async function crearLead(input: NuevoLeadInput): Promise<string> {
  const fechaCreacion = input.fechaCreacion
    ? Timestamp.fromDate(input.fechaCreacion)
    : serverTimestamp();

  const base = {
    nombre: input.nombre.trim(),
    email: input.email.trim().toLowerCase(),
    telefono: input.telefono.trim(),
    mensaje: input.mensaje?.trim() || null,
    tipo: input.tipo,
    estado: "nuevo" as EstadoLead,
    notas: [] as NotaLead[],
    origen: input.origen,
    fechaCreacion,
    fechaActualizacion: fechaCreacion,
    inmuebleId: null as string | null,
    inmuebleRef: null as string | null,
    inmuebleTitulo: null as string | null,
    direccionInmueble: null as string | null,
    tipoInmuebleVender: null as string | null,
    metrosVender: null as number | null,
    estimacion: null as EstimacionLead | null,
    municipio: null as string | null,
    agenteAsignado: null as string | null,
  };

  if (input.tipo === "interes_inmueble") {
    base.inmuebleId = input.inmuebleId;
    base.inmuebleRef = input.inmuebleRef;
    base.inmuebleTitulo = input.inmuebleTitulo;
    base.agenteAsignado = input.agenteAsignado;
  } else if (input.tipo === "valoracion_casa") {
    base.tipoInmuebleVender = input.tipoInmuebleVender;
    base.municipio = input.municipio;
    base.metrosVender = input.metrosVender;
    base.estimacion = input.estimacion ?? null;
  }

  const ref = await addDoc(collection(db, COL), base);
  // Conversión en Analytics (solo si hay consentimiento; nunca desde /admin)
  eventoGA("generate_lead", { tipo_lead: input.tipo, pagina: window.location.pathname });

  const debeNotificar = input.notificarEmail !== false;
  if (debeNotificar && typeof window !== "undefined") {
    fetch("/api/leads/notify", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ leadId: ref.id }),
    }).catch(() => {
      // Silencioso, no bloqueamos el flujo.
    });
  }

  return ref.id;
}

// ============================================================================
// Lectura (admin)
// ============================================================================

export interface LeadListadoItem {
  id: string;
  tipo: TipoLead;
  nombre: string;
  email: string;
  telefono: string;
  estado: EstadoLead;
  inmuebleTitulo: string | null;
  inmuebleId: string | null;
  /** "Google", "Facebook", "Directo"… null en leads antiguos. */
  fuente: string | null;
  /** Primera página vista en la visita. */
  entrada: string | null;
  fechaCreacionMs: number;
}

function mapLeadListado(d: {
  id: string;
  data: () => DocumentData;
}): LeadListadoItem {
  const data = d.data();
  return {
    id: d.id,
    tipo: data.tipo ?? "contacto_general",
    nombre: data.nombre ?? "",
    email: data.email ?? "",
    telefono: data.telefono ?? "",
    estado: data.estado ?? "nuevo",
    inmuebleTitulo: data.inmuebleTitulo ?? null,
    inmuebleId: data.inmuebleId ?? null,
    fuente: data.origen?.fuente ?? null,
    entrada: data.origen?.entrada ?? null,
    fechaCreacionMs:
      typeof data.fechaCreacion?.toMillis === "function"
        ? data.fechaCreacion.toMillis()
        : 0,
  };
}

export async function listarLeads(filtros?: {
  estado?: EstadoLead;
  tipo?: TipoLead;
}): Promise<LeadListadoItem[]> {
  const constraints = [];
  if (filtros?.estado) constraints.push(where("estado", "==", filtros.estado));
  if (filtros?.tipo) constraints.push(where("tipo", "==", filtros.tipo));

  const q = constraints.length
    ? query(collection(db, COL), ...constraints)
    : query(collection(db, COL));

  const snap = await getDocs(q);
  return snap.docs
    .map(mapLeadListado)
    .sort((a, b) => b.fechaCreacionMs - a.fechaCreacionMs);
}

export interface EstimacionLead {
  min: number;
  max: number;
  m2Referencia: number;
  fuente: string;
}

export interface LeadDetalle extends LeadListadoItem {
  mensaje: string | null;
  estimacion: EstimacionLead | null;
  inmuebleRef: string | null;
  tipoInmuebleVender: string | null;
  municipio: string | null;
  metrosVender: number | null;
  agenteAsignado: string | null;
  notas: NotaLead[];
  origen: {
    pagina: string;
    referer: string | null;
    userAgent: string | null;
    fuente: string | null;
    entrada: string | null;
  };
  inmuebleId: string | null;
  inmuebleTitulo: string | null;
  fechaActualizacionMs: number;
  fechaContactadoMs: number;
}

export async function obtenerLeadPorId(
  id: string,
): Promise<LeadDetalle | null> {
  const snap = await getDoc(doc(db, COL, id));
  if (!snap.exists()) return null;
  const data = snap.data();
  const base = mapLeadListado(snap);
  return {
    ...base,
    mensaje: data.mensaje ?? null,
    inmuebleRef: data.inmuebleRef ?? null,
    tipoInmuebleVender: data.tipoInmuebleVender ?? null,
    municipio: data.municipio ?? null,
    metrosVender: data.metrosVender ?? null,
    estimacion: data.estimacion ?? null,
    agenteAsignado: data.agenteAsignado ?? null,
    notas: (data.notas ?? []) as NotaLead[],
    origen: {
      pagina: data.origen?.pagina ?? "",
      referer: data.origen?.referer ?? null,
      userAgent: data.origen?.userAgent ?? null,
      fuente: data.origen?.fuente ?? null,
      entrada: data.origen?.entrada ?? null,
    },
    inmuebleId: data.inmuebleId ?? null,
    inmuebleTitulo: data.inmuebleTitulo ?? null,
    fechaActualizacionMs:
      typeof data.fechaActualizacion?.toMillis === "function"
        ? data.fechaActualizacion.toMillis()
        : 0,
    fechaContactadoMs:
      typeof data.fechaContactado?.toMillis === "function"
        ? data.fechaContactado.toMillis()
        : 0,
  };
}

export async function actualizarEstadoLead(
  id: string,
  estado: EstadoLead,
): Promise<void> {
  const payload: Record<string, unknown> = {
    estado,
    fechaActualizacion: serverTimestamp(),
  };
  // Si pasamos de "nuevo" a otro estado, registramos cuándo se contactó por
  // primera vez para calcular el tiempo de respuesta.
  if (estado !== "nuevo") {
    payload.fechaContactado = serverTimestamp();
  }
  await updateDoc(doc(db, COL, id), payload);
}

export async function asignarAgenteLead(
  id: string,
  agenteUid: string | null,
): Promise<void> {
  await updateDoc(doc(db, COL, id), {
    agenteAsignado: agenteUid,
    fechaActualizacion: serverTimestamp(),
  });
}

export async function eliminarLead(id: string): Promise<void> {
  await deleteDoc(doc(db, COL, id));
}

export interface KpiLeads {
  totalMes: number;
  totalNuevos: number;
  tiempoRespuestaMedioMs: number | null;
}

export async function obtenerKpisLeads(): Promise<KpiLeads> {
  const snap = await getDocs(collection(db, COL));
  const ahora = Date.now();
  const inicioMes = new Date();
  inicioMes.setDate(1);
  inicioMes.setHours(0, 0, 0, 0);
  const inicioMesMs = inicioMes.getTime();

  let totalMes = 0;
  let totalNuevos = 0;
  let sumaResp = 0;
  let countResp = 0;

  snap.docs.forEach((d) => {
    const data = d.data();
    const creacionMs =
      typeof data.fechaCreacion?.toMillis === "function"
        ? data.fechaCreacion.toMillis()
        : 0;
    const contactoMs =
      typeof data.fechaContactado?.toMillis === "function"
        ? data.fechaContactado.toMillis()
        : 0;

    if (creacionMs >= inicioMesMs && creacionMs <= ahora) totalMes++;
    if (data.estado === "nuevo") totalNuevos++;
    if (contactoMs > 0 && creacionMs > 0 && contactoMs > creacionMs) {
      sumaResp += contactoMs - creacionMs;
      countResp++;
    }
  });

  return {
    totalMes,
    totalNuevos,
    tiempoRespuestaMedioMs: countResp > 0 ? sumaResp / countResp : null,
  };
}

export async function buscarDuplicadosPorContacto(
  email: string,
  telefono: string,
  excluyendoId: string,
): Promise<LeadListadoItem[]> {
  const resultados = new Map<string, LeadListadoItem>();

  if (email) {
    const snap = await getDocs(
      query(collection(db, COL), where("email", "==", email.toLowerCase())),
    );
    snap.docs.forEach((d) => {
      if (d.id !== excluyendoId) resultados.set(d.id, mapLeadListado(d));
    });
  }
  if (telefono) {
    const snap = await getDocs(
      query(collection(db, COL), where("telefono", "==", telefono)),
    );
    snap.docs.forEach((d) => {
      if (d.id !== excluyendoId) resultados.set(d.id, mapLeadListado(d));
    });
  }

  return Array.from(resultados.values()).sort(
    (a, b) => b.fechaCreacionMs - a.fechaCreacionMs,
  );
}

export async function anadirNotaLead(
  id: string,
  texto: string,
  autorUid: string,
): Promise<void> {
  const nota = {
    texto: texto.trim(),
    autor: autorUid,
    // arrayUnion no admite serverTimestamp dentro; usamos Timestamp.now().
    fecha: Timestamp.now(),
  };
  await updateDoc(doc(db, COL, id), {
    notas: arrayUnion(nota),
    fechaActualizacion: serverTimestamp(),
  });
}

// ============================================================================
// Utilidades de visualización
// ============================================================================

export function labelTipoLead(tipo: TipoLead): string {
  return {
    interes_inmueble: "Interés en inmueble",
    valoracion_casa: "Valoración de casa",
    contacto_general: "Contacto general",
    inversor: "Inversor",
  }[tipo];
}

export function labelEstadoLead(estado: EstadoLead): string {
  return {
    nuevo: "Nuevo",
    contactado: "Contactado",
    cualificado: "Cualificado",
    cerrado_exito: "Cerrado con éxito",
    cerrado_fallido: "Cerrado sin éxito",
  }[estado];
}

export function colorEstadoLead(estado: EstadoLead): string {
  return {
    nuevo: "bg-blue-100 text-blue-800",
    contactado: "bg-yellow-100 text-yellow-800",
    cualificado: "bg-purple-100 text-purple-800",
    cerrado_exito: "bg-green-100 text-green-800",
    cerrado_fallido: "bg-gray-200 text-gray-700",
  }[estado];
}

/**
 * Origen del lead desde el navegador.
 * - `pagina`: ruta real donde se envió el formulario (el parámetro solo se
 *   usa como respaldo si no hay window).
 * - `entrada` y `fuente`: primera página de la visita y de dónde venía
 *   (Google, Facebook, Directo…), ver `@/lib/origen`.
 */
export function obtenerOrigenDelBrowser(paginaRespaldo: string): OrigenLeadInput {
  if (typeof window === "undefined") {
    return {
      pagina: paginaRespaldo,
      referer: null,
      userAgent: null,
      fuente: null,
      entrada: null,
    };
  }
  const visita = leerPrimeraVisita();
  return {
    pagina: window.location.pathname || paginaRespaldo,
    referer: visita?.referer ?? (document.referrer || null),
    userAgent: navigator.userAgent,
    fuente: clasificarFuente(visita),
    entrada: visita?.entrada ?? null,
  };
}
