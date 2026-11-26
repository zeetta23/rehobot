/**
 * Valor tasado medio de vivienda libre (€/m²) — Ministerio de Vivienda y
 * Agenda Urbana (MIVAU), Tabla 4 "municipios mayores de 25.000 habitantes".
 *
 * Verificado contra el Excel original el 2026-11-26 (hojas T2A2026 y
 * T2A2025). Solo hay datos para municipios de más de 25.000 habitantes:
 * los pequeños (Meco, Villalbilla…) no aparecen y NO se deben estimar.
 *
 * Actualizar cada trimestre cuando MIVAU publique (el 3T 2026 está aplazado
 * "por motivos técnicos" a fecha de la verificación).
 */

export const MIVAU_FUENTE = "Ministerio de Vivienda (valor tasado)";
export const MIVAU_URL =
  "https://cdn.transportes.gob.es/estadistica/BoletinOnline2/35103500.xls";
export const MIVAU_PERIODO = "2.º trimestre 2026";
export const MIVAU_PERIODO_ANTERIOR = "2.º trimestre 2025";

export interface PrecioMunicipio {
  slug: string;
  nombre: string;
  /** €/m², total vivienda libre, periodo actual. */
  m2: number;
  /** €/m², mismo trimestre del año anterior. */
  m2AnioAnterior: number;
  /** Nº de tasaciones del periodo actual. */
  tasaciones: number;
}

export const PRECIOS_CORREDOR: PrecioMunicipio[] = [
  { slug: "alcala-de-henares", nombre: "Alcalá de Henares", m2: 2942.2, m2AnioAnterior: 2445.2, tasaciones: 587 },
  { slug: "torrejon-de-ardoz", nombre: "Torrejón de Ardoz", m2: 3042.7, m2AnioAnterior: 2619.4, tasaciones: 428 },
  { slug: "coslada", nombre: "Coslada", m2: 3299.3, m2AnioAnterior: 2831.0, tasaciones: 229 },
  { slug: "san-fernando-de-henares", nombre: "San Fernando de Henares", m2: 2928.6, m2AnioAnterior: 2510.8, tasaciones: 102 },
  { slug: "guadalajara", nombre: "Guadalajara", m2: 2136.2, m2AnioAnterior: 1870.5, tasaciones: 222 },
  { slug: "azuqueca-de-henares", nombre: "Azuqueca de Henares", m2: 2116.7, m2AnioAnterior: 1805.1, tasaciones: 130 },
];

/** Variación interanual en %, redondeada a 1 decimal. */
export function variacionAnual(p: PrecioMunicipio): number {
  return Math.round((p.m2 / p.m2AnioAnterior - 1) * 1000) / 10;
}
