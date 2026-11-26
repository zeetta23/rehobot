import { calcularPlusvalia } from "@/lib/plusvalia/calcular";
import type { ConfigPlusvalia } from "@/lib/plusvalia/municipios";

/**
 * Escala de la base liquidable del ahorro (estatal + autonómica), arts. 66.1
 * y 76 LIRPF tras la Ley 7/2024. Fuente: AEAT, Manual práctico Renta 2025
 * (verificado 2026-11-26; sin cambios localizados para 2026).
 */
const ESCALA_AHORRO: { hasta: number; tipo: number }[] = [
  { hasta: 6000, tipo: 0.19 },
  { hasta: 50000, tipo: 0.21 },
  { hasta: 200000, tipo: 0.23 },
  { hasta: 300000, tipo: 0.27 },
  { hasta: Infinity, tipo: 0.3 },
];

export function irpfAhorro(base: number): number {
  let cuota = 0;
  let desde = 0;
  for (const tramo of ESCALA_AHORRO) {
    if (base <= desde) break;
    cuota += (Math.min(base, tramo.hasta) - desde) * tramo.tipo;
    desde = tramo.hasta;
  }
  return cuota;
}

export type SituacionIRPF = "general" | "mayor65" | "reinversion";

export interface DatosNetoVenta {
  precioVenta: number;
  precioCompra: number;
  /** Notaría, registro e impuestos que pagaste al comprar. */
  gastosCompra: number;
  fechaCompra: Date;
  fechaVenta: Date;
  valorCatastralTotal: number;
  valorCatastralSuelo: number;
  hipotecaPendiente: number;
  /** % de comisión por cancelación anticipada (0,5 = 0,5 %). */
  comisionCancelacionPct: number;
  /** % de honorarios de la inmobiliaria sobre el precio, sin IVA. */
  honorariosPct: number;
  otrosGastos: number;
  situacion: SituacionIRPF;
  /** Solo para "reinversion": importe que se reinvertirá en la nueva vivienda. */
  importeReinversion: number;
}

export interface ResultadoNetoVenta {
  plusvalia: number | null;
  honorarios: number;
  cancelacionHipoteca: number;
  comision: number;
  otrosGastos: number;
  ganancia: number;
  irpf: number;
  exencionPct: number;
  /** Lo que recibes el día de la firma (antes del IRPF). */
  enMano: number;
  /** Lo que te queda después de pagar también el IRPF. */
  netoFinal: number;
}

const IVA = 0.21;

/**
 * Estimación del dinero neto de una venta. Simplificaciones (se avisan en la
 * página): no considera otras rentas del ahorro del año, amortizaciones de
 * pisos alquilados, bonificaciones de plusvalía ni coeficientes de
 * actualización.
 */
export function calcularNetoVenta(
  config: ConfigPlusvalia | undefined,
  d: DatosNetoVenta,
): ResultadoNetoVenta {
  let plusvalia: number | null = null;
  if (config) {
    const r = calcularPlusvalia(config, {
      fechaCompra: d.fechaCompra,
      fechaVenta: d.fechaVenta,
      precioCompra: d.precioCompra,
      precioVenta: d.precioVenta,
      valorCatastralTotal: d.valorCatastralTotal,
      valorCatastralSuelo: d.valorCatastralSuelo,
    });
    plusvalia = r.sujeto ? r.cuota : 0;
  }

  const honorarios = d.precioVenta * (d.honorariosPct / 100) * (1 + IVA);
  const comision = d.hipotecaPendiente * (d.comisionCancelacionPct / 100);
  const gastosVenta = honorarios + (plusvalia ?? 0) + d.otrosGastos + comision;

  // IRPF: ganancia = (venta − gastos de venta) − (compra + gastos de compra).
  const ganancia = Math.max(
    0,
    d.precioVenta - gastosVenta - (d.precioCompra + d.gastosCompra),
  );

  let exencionPct = 0;
  if (d.situacion === "mayor65") exencionPct = 1;
  if (d.situacion === "reinversion") {
    // Importe obtenido = precio de venta menos el préstamo pendiente que se
    // cancela (art. 41.1 RIRPF).
    const obtenido = Math.max(1, d.precioVenta - d.hipotecaPendiente);
    exencionPct = Math.min(1, Math.max(0, d.importeReinversion / obtenido));
  }
  const irpf = irpfAhorro(ganancia * (1 - exencionPct));

  const enMano =
    d.precioVenta - d.hipotecaPendiente - comision - honorarios - (plusvalia ?? 0) - d.otrosGastos;

  const r2 = (n: number) => Math.round(n * 100) / 100;
  return {
    plusvalia: plusvalia === null ? null : r2(plusvalia),
    honorarios: r2(honorarios),
    cancelacionHipoteca: r2(d.hipotecaPendiente),
    comision: r2(comision),
    otrosGastos: r2(d.otrosGastos),
    ganancia: r2(ganancia),
    irpf: r2(irpf),
    exencionPct,
    enMano: r2(enMano),
    netoFinal: r2(enMano - irpf),
  };
}
