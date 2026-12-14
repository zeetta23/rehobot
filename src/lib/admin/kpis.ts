import type { Firestore, Query } from "firebase-admin/firestore";

export interface KpisPanel {
  activos: number;
  leadsMes: number;
  leadsNuevos: number;
  tiempoRespuestaMedioMs: number | null;
  ventasAno: number;
}

/** "2026-12" en hora de España (el servidor de Vercel va en UTC). */
const formatoMes = new Intl.DateTimeFormat("sv-SE", {
  timeZone: "Europe/Madrid",
  year: "numeric",
  month: "2-digit",
});

function milisegundos(v: unknown): number {
  const t = v as { toMillis?: () => number } | null | undefined;
  return typeof t?.toMillis === "function" ? t.toMillis() : 0;
}

/** Si se pasa `agenteUid`, solo cuenta los leads asignados a esa persona. */
export async function calcularKpis(
  db: Firestore,
  agenteUid?: string,
): Promise<KpisPanel> {
  let consultaLeads: Query = db.collection("leads");
  if (agenteUid) {
    consultaLeads = consultaLeads.where("agenteAsignado", "==", agenteUid);
  }
  const [leads, inmuebles] = await Promise.all([
    consultaLeads.select("estado", "fechaCreacion", "fechaContactado").get(),
    db
      .collection("inmuebles")
      .select("estado", "operacion", "fechaVenta", "fechaActualizacion")
      .get(),
  ]);

  const mesActual = formatoMes.format(new Date());
  const anoActual = mesActual.slice(0, 4);

  let leadsMes = 0;
  let leadsNuevos = 0;
  const respuestas: number[] = [];
  for (const d of leads.docs) {
    const data = d.data();
    const creado = milisegundos(data.fechaCreacion);
    const contactado = milisegundos(data.fechaContactado);
    if (creado && formatoMes.format(creado) === mesActual) leadsMes++;
    if ((data.estado ?? "nuevo") === "nuevo") leadsNuevos++;
    if (creado && contactado > creado) respuestas.push(contactado - creado);
  }

  let activos = 0;
  let ventasAno = 0;
  for (const d of inmuebles.docs) {
    const data = d.data();
    if (data.estado === "activo") activos++;
    if (data.operacion === "alquiler") continue;
    // Los vendidos antes de guardar fechaVenta usan su última modificación.
    const venta =
      milisegundos(data.fechaVenta) ||
      (data.estado === "vendido" ? milisegundos(data.fechaActualizacion) : 0);
    if (venta && formatoMes.format(venta).startsWith(anoActual)) ventasAno++;
  }

  return {
    activos,
    leadsMes,
    leadsNuevos,
    tiempoRespuestaMedioMs: respuestas.length
      ? respuestas.reduce((a, b) => a + b, 0) / respuestas.length
      : null,
    ventasAno,
  };
}
