/**
 * Datos y textos compartidos entre fichas de municipios. Verificados el
 * 2026-11-26 en fuentes oficiales.
 */

import {
  MIVAU_FUENTE,
  MIVAU_PERIODO,
  MIVAU_URL,
  PRECIOS_CORREDOR,
  variacionAnual,
} from "../precios-mivau";
import { PRECIOS_PORTALES } from "../precios-portales";
import type { DatoConFuente, MunicipioSEO } from "./tipos";

/** INE, cifras oficiales de población a 1-1-2025. */
export const INE_MADRID_URL = "https://www.ine.es/jaxiT3/Tabla.htm?t=2881";
export const INE_GUADALAJARA_URL = "https://www.ine.es/jaxiT3/Tabla.htm?t=2872";

export function poblacionINE(
  valor: number,
  provincia: "Madrid" | "Guadalajara",
): DatoConFuente {
  return {
    valor,
    periodo: "1 de enero de 2025",
    fuente: "INE",
    url: provincia === "Madrid" ? INE_MADRID_URL : INE_GUADALAJARA_URL,
  };
}

/**
 * Bloque de precio a partir de la tabla MIVAU (solo municipios > 25.000 hab.).
 * Devuelve undefined si el municipio no está en la estadística.
 */
export function precioMIVAU(slug: string): MunicipioSEO["precio"] {
  const p = PRECIOS_CORREDOR.find((x) => x.slug === slug);
  if (!p) return undefined;
  return {
    etiqueta: "Valor tasado medio (vivienda libre)",
    m2: { valor: p.m2, periodo: MIVAU_PERIODO, fuente: MIVAU_FUENTE, url: MIVAU_URL },
    variacionAnualPct: {
      valor: variacionAnual(p),
      periodo: "2T 2026 frente a 2T 2025",
      fuente: MIVAU_FUENTE,
      url: MIVAU_URL,
    },
    nota: `Valor medio que dieron las sociedades de tasación (las que trabajan para los bancos) en ${p.tasaciones} tasaciones de vivienda libre durante el trimestre. No es el precio de los anuncios, sino una referencia de lo que un banco considera que vale la vivienda.`,
  };
}

/** Texto común sobre los coeficientes estatales del método objetivo. */
export const COEFICIENTES_ESTATALES_AUTOMATICOS =
  "El ayuntamiento aplica automáticamente los coeficientes máximos que fija el Estado para el método objetivo. Esos coeficientes cambian por ley: para las ventas desde el 1 de diciembre de 2026 rigen los del Real Decreto-ley 29/2026.";

/**
 * ITP (lo paga el comprador). Castilla-La Mancha: 9 % general (Ley 8/2013,
 * art. 19.1, texto consolidado BOE). Madrid: 6 % (DLeg 1/2010, art. 28).
 */
export const ITP_CLM_URL = "https://www.boe.es/buscar/act.php?id=BOE-A-2014-1368";
export const ITP_MADRID_URL = "https://www.boe.es/buscar/act.php?id=BOCM-m-2010-90068";

export const CONTEXTO_ITP_GUADALAJARA = {
  titulo: "El comprador paga más impuestos que en Madrid",
  texto:
    "Al estar en Castilla-La Mancha, quien compra vivienda usada paga un 9 % de Impuesto de Transmisiones Patrimoniales, frente al 6 % de la Comunidad de Madrid. Hay tipos reducidos para la primera vivienda habitual de hasta 240.000 € financiada en más de la mitad con hipoteca, entre otros requisitos (6 %, o 3 % si el comprador tiene menos de 36 años). Conocer qué impuesto va a pagar tu comprador ayuda a fijar un precio que pueda asumir.",
};

/**
 * Bloque de precio a partir de portales (Fotocasa o RealAdvisor) para los
 * municipios sin estadística oficial. Deja claro qué mide cada cifra.
 */
export function precioPortal(slug: string): MunicipioSEO["precio"] {
  const p = PRECIOS_PORTALES.find((x) => x.slug === slug);
  if (!p) return undefined;
  const esFotocasa = p.fuente === "fotocasa";
  const fuente = esFotocasa ? "Fotocasa (precio de anuncios)" : "RealAdvisor (estimación)";
  return {
    etiqueta: esFotocasa ? "Precio medio de los anuncios" : "Precio medio estimado",
    m2: { valor: p.m2, periodo: p.periodo, fuente, url: p.url },
    variacionAnualPct:
      p.anualPct !== undefined
        ? { valor: p.anualPct, periodo: `${p.periodo}, frente al año anterior`, fuente, url: p.url }
        : undefined,
    nota: esFotocasa
      ? "Es el precio medio que piden los vendedores en los anuncios de Fotocasa, no el precio final de venta, que suele ser algo menor. El Ministerio de Vivienda solo publica valores de tasación para municipios de más de 25.000 habitantes."
      : "Es una estimación de RealAdvisor elaborada con anuncios, ventas históricas y tasaciones. En municipios pequeños hay pocas operaciones al año, así que tómala como orientación: el valor real de tu vivienda depende mucho de sus características.",
  };
}
