import { NextResponse } from "next/server";
import { FieldValue } from "firebase-admin/firestore";
import { getAdminDb } from "@/lib/firebase-admin";
import { enviarAvisoLead } from "@/lib/email/aviso-lead";
import { dentroDelLimite, limpiarLimites } from "@/lib/limite";
import type { TipoLead } from "@/lib/types";
import {
  HIPOTECA_COMPRA,
  PLAZOS_VENTA,
  SITUACIONES_VENTA,
  valorValido,
} from "@/lib/leads/preguntas-venta";

const TIPOS: TipoLead[] = [
  "interes_inmueble",
  "valoracion_casa",
  "contacto_general",
  "inversor",
];
const DIEZ_MIN = 10 * 60_000;
const MAX_POR_IP = 8;
const MAX_EMAILS_HORA = 40;
const MAX_CUERPO = 20_000;

type Datos = Record<string, unknown>;

function objeto(v: unknown): Datos {
  return v && typeof v === "object" && !Array.isArray(v) ? (v as Datos) : {};
}

/** Texto limpio y recortado, o null si no hay nada. */
function texto(v: unknown, max: number): string | null {
  return typeof v === "string" ? v.trim().slice(0, max) || null : null;
}

function numero(v: unknown, max: number): number | null {
  return typeof v === "number" && Number.isFinite(v) && v > 0 && v <= max
    ? v
    : null;
}

/**
 * Entrada única de los formularios públicos. Los visitantes no escriben en
 * Firestore: lo hace el servidor después de validar y limitar.
 */
export async function POST(request: Request) {
  let body: Datos;
  try {
    const crudo = await request.text();
    if (crudo.length > MAX_CUERPO) {
      return NextResponse.json({ error: "Mensaje demasiado largo" }, { status: 413 });
    }
    body = objeto(JSON.parse(crudo));
  } catch {
    return NextResponse.json({ error: "Petición no válida" }, { status: 400 });
  }

  const tipo = TIPOS.find((t) => t === body.tipo);
  const nombre = texto(body.nombre, 120);
  const email = texto(body.email, 200)?.toLowerCase() ?? "";
  const telefono = texto(body.telefono, 40) ?? "";
  if (!tipo || !nombre || (!email && !telefono)) {
    return NextResponse.json({ error: "Faltan datos" }, { status: 400 });
  }
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "El email no es válido" }, { status: 400 });
  }

  try {
    const db = getAdminDb();

    const ip =
      request.headers.get("x-real-ip") ??
      request.headers.get("x-forwarded-for")?.split(",")[0].trim() ??
      "desconocida";
    // Si falla el contador dejamos pasar: es peor perder un cliente.
    const permitido = await dentroDelLimite(
      db,
      `lead:${ip}`,
      MAX_POR_IP,
      DIEZ_MIN,
    ).catch(() => true);
    if (!permitido) {
      return NextResponse.json(
        { error: "Demasiados envíos. Inténtalo en unos minutos." },
        { status: 429 },
      );
    }

    const origen = objeto(body.origen);
    const est = objeto(body.estimacion);
    const min = numero(est.min, 1e9);
    const max = numero(est.max, 1e9);
    const m2Referencia = numero(est.m2Referencia, 1e6);
    const esInteres = tipo === "interes_inmueble";
    const esValoracion = tipo === "valoracion_casa";

    const lead = {
      tipo,
      nombre,
      email,
      telefono,
      mensaje: texto(body.mensaje, 5000),
      estado: "nuevo",
      notas: [],
      origen: {
        pagina: texto(origen.pagina, 300) ?? "",
        referer: texto(origen.referer, 500),
        userAgent: texto(origen.userAgent, 300),
        fuente: texto(origen.fuente, 100),
        entrada: texto(origen.entrada, 300),
      },
      inmuebleId: esInteres ? texto(body.inmuebleId, 100) : null,
      inmuebleRef: esInteres ? texto(body.inmuebleRef, 50) : null,
      inmuebleTitulo: esInteres ? texto(body.inmuebleTitulo, 300) : null,
      direccionInmueble: null,
      tipoInmuebleVender: esValoracion
        ? texto(body.tipoInmuebleVender, 50)
        : null,
      metrosVender: esValoracion ? numero(body.metrosVender, 1e6) : null,
      municipio: esValoracion ? texto(body.municipio, 100) : null,
      estimacion:
        esValoracion && min && max && m2Referencia
          ? { min, max, m2Referencia, fuente: texto(est.fuente, 200) ?? "" }
          : null,
      plazoVenta: esValoracion ? valorValido(PLAZOS_VENTA, body.plazoVenta) : null,
      situacionVenta: esValoracion
        ? valorValido(SITUACIONES_VENTA, body.situacionVenta)
        : null,
      hipotecaCompra: esValoracion
        ? valorValido(HIPOTECA_COMPRA, body.hipotecaCompra)
        : null,
      // Lo decide un administrador desde el panel, nunca el visitante.
      agenteAsignado: null,
    };

    const ref = await db.collection("leads").add({
      ...lead,
      fechaCreacion: FieldValue.serverTimestamp(),
      fechaActualizacion: FieldValue.serverTimestamp(),
    });

    // El lead ya está guardado: un fallo del email no debe verlo el visitante.
    try {
      if (await dentroDelLimite(db, "emails-leads", MAX_EMAILS_HORA, 3_600_000)) {
        await enviarAvisoLead(db, ref.id, lead);
      } else {
        console.error("[/api/leads] Límite de emails por hora alcanzado");
      }
      await limpiarLimites(db);
    } catch (err) {
      console.error("[/api/leads] aviso:", err instanceof Error ? err.message : err);
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[/api/leads]", err instanceof Error ? err.message : err);
    return NextResponse.json(
      { error: "No se pudo guardar. Inténtalo más tarde." },
      { status: 500 },
    );
  }
}
