import { maximosEstatales } from "./coeficientes";
import type { ConfigPlusvalia, TipoGravamen } from "./municipios";

export interface DatosPlusvalia {
  fechaCompra: Date;
  fechaVenta: Date;
  precioCompra: number;
  precioVenta: number;
  /** Valor catastral total (recibo del IBI). */
  valorCatastralTotal: number;
  /** Valor catastral del suelo (recibo del IBI). */
  valorCatastralSuelo: number;
}

export type ResultadoPlusvalia =
  | { sujeto: false; motivo: string }
  | {
      sujeto: true;
      anios: number;
      meses: number;
      coeficiente: number;
      normaCoeficientes: string;
      tipo: number;
      objetivo: { base: number; cuota: number };
      real: { ganancia: number; base: number; cuota: number };
      metodo: "objetivo" | "real";
      cuota: number;
      cuotaMinimaAplicada: boolean;
    };

/** Años y meses completos entre dos fechas. */
export function periodo(desde: Date, hasta: Date): { anios: number; meses: number } {
  let meses =
    (hasta.getFullYear() - desde.getFullYear()) * 12 +
    (hasta.getMonth() - desde.getMonth());
  if (hasta.getDate() < desde.getDate()) meses -= 1;
  meses = Math.max(0, meses);
  return { anios: Math.floor(meses / 12), meses };
}

function tipoParaAnios(tipo: TipoGravamen, anios: number): number {
  if (typeof tipo === "number") return tipo;
  return (tipo.find((t) => anios <= t.hastaAnios) ?? tipo[tipo.length - 1]).tipo;
}

function redondear(n: number): number {
  return Math.round(n * 100) / 100;
}

/**
 * Cálculo orientativo del IIVTNU (art. 104-107 TRLRHL):
 * - No sujeto si no hay incremento (venta ≤ compra).
 * - Objetivo: valor suelo × coeficiente(años) × tipo. Con menos de un año,
 *   el coeficiente se prorratea por meses completos.
 * - Real: (venta − compra) × (valor suelo / valor total) × tipo.
 * - Se paga el menor de los dos.
 * No incluye gastos deducibles, reducciones por valoración colectiva ni
 * bonificaciones.
 */
export function calcularPlusvalia(
  config: ConfigPlusvalia,
  d: DatosPlusvalia,
): ResultadoPlusvalia {
  const ganancia = d.precioVenta - d.precioCompra;
  if (ganancia <= 0) {
    return {
      sujeto: false,
      motivo:
        "Vendes por un precio igual o inferior al de compra, así que no hay incremento de valor y no se paga plusvalía municipal (tendrás que acreditarlo con las escrituras).",
    };
  }

  const { anios, meses } = periodo(d.fechaCompra, d.fechaVenta);
  const indice = Math.min(anios, 20);
  const estatal = maximosEstatales(d.fechaVenta);
  const maxEstatal = estatal.tabla[indice];

  let coeficiente = maxEstatal;
  if (config.coeficientes !== "estatales") {
    const propio = config.coeficientes[indice];
    coeficiente = propio == null ? maxEstatal : Math.min(propio, maxEstatal);
  }
  if (anios === 0) coeficiente = coeficiente * (meses / 12);

  const tipo = tipoParaAnios(config.tipo, anios) / 100;
  const sueloComputable = d.valorCatastralSuelo * (1 - (config.reduccionSuelo ?? 0));

  const baseObjetiva = sueloComputable * coeficiente;
  const proporcionSuelo =
    d.valorCatastralTotal > 0 ? d.valorCatastralSuelo / d.valorCatastralTotal : 0;
  const baseReal = ganancia * proporcionSuelo;

  const cuotaObjetiva = baseObjetiva * tipo;
  const cuotaReal = baseReal * tipo;
  const metodo = cuotaReal < cuotaObjetiva ? "real" : "objetivo";
  let cuota = Math.min(cuotaObjetiva, cuotaReal);

  let cuotaMinimaAplicada = false;
  if (config.cuotaMinima && cuota < config.cuotaMinima) {
    cuota = config.cuotaMinima;
    cuotaMinimaAplicada = true;
  }

  return {
    sujeto: true,
    anios,
    meses,
    coeficiente: Math.round(coeficiente * 10000) / 10000,
    normaCoeficientes:
      config.coeficientes === "estatales"
        ? estatal.norma
        : `tabla del ayuntamiento, con tope en el ${estatal.norma}`,
    tipo: tipo * 100,
    objetivo: { base: redondear(baseObjetiva), cuota: redondear(cuotaObjetiva) },
    real: { ganancia, base: redondear(baseReal), cuota: redondear(cuotaReal) },
    metodo,
    cuota: redondear(cuota),
    cuotaMinimaAplicada,
  };
}
