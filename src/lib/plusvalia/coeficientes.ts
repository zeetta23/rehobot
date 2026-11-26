/**
 * Coeficientes del método objetivo de la plusvalía municipal (IIVTNU),
 * art. 107.4 TRLRHL. Índice 0 = "inferior a 1 año", 1..19 = años, 20 = "20 años
 * o más".
 *
 * Fuentes (verificadas 2026-11-26):
 * - RDL 26/2021 (tabla 2022-2023): la que copian varias ordenanzas.
 * - RDL 8/2023 (tabla 2024), vigente de nuevo desde el 28-01-2026 tras la
 *   derogación del RDL 16/2025 (BOE-A-2026-2024).
 * - RDL 16/2025: vigente solo del 1 al 27-01-2026.
 * - RDL 29/2026, art. 10 (BOE-A-2026-20823), con efectos desde el 1-12-2026;
 *   convalidado el 12-11-2026 (BOE-A-2026-23755).
 */

export type TablaCoeficientes = readonly number[]; // 21 valores

function tabla(valores: number[]): TablaCoeficientes {
  if (valores.length !== 21) throw new Error("La tabla debe tener 21 valores");
  return Object.freeze(valores);
}

// prettier-ignore
export const RDL_26_2021 = tabla([0.14, 0.13, 0.15, 0.16, 0.17, 0.17, 0.16, 0.12, 0.10, 0.09, 0.08, 0.08, 0.08, 0.08, 0.10, 0.12, 0.16, 0.20, 0.26, 0.36, 0.45]);
// prettier-ignore
export const RDL_8_2023 = tabla([0.15, 0.15, 0.14, 0.14, 0.16, 0.18, 0.19, 0.20, 0.19, 0.15, 0.12, 0.10, 0.09, 0.09, 0.09, 0.09, 0.10, 0.13, 0.17, 0.23, 0.40]);
// prettier-ignore
export const RDL_16_2025 = tabla([0.16, 0.15, 0.15, 0.15, 0.16, 0.18, 0.20, 0.22, 0.23, 0.21, 0.16, 0.13, 0.11, 0.10, 0.10, 0.10, 0.10, 0.12, 0.16, 0.22, 0.35]);
// prettier-ignore
export const RDL_29_2026 = tabla([0.17, 0.16, 0.16, 0.17, 0.17, 0.19, 0.21, 0.23, 0.24, 0.25, 0.22, 0.18, 0.14, 0.12, 0.11, 0.11, 0.11, 0.11, 0.13, 0.20, 0.30]);

export interface TablaEstatal {
  tabla: TablaCoeficientes;
  norma: string;
}

/**
 * Máximos estatales aplicables según la fecha de la venta (devengo).
 * Solo se cubre desde 2026: la calculadora es para ventas actuales o futuras.
 */
export function maximosEstatales(fechaVenta: Date): TablaEstatal {
  const t = fechaVenta.getTime();
  if (t >= Date.UTC(2026, 11, 1)) {
    return { tabla: RDL_29_2026, norma: "Real Decreto-ley 29/2026" };
  }
  if (t >= Date.UTC(2026, 0, 28)) {
    return { tabla: RDL_8_2023, norma: "Real Decreto-ley 8/2023 (vigente desde el 28-01-2026)" };
  }
  return { tabla: RDL_16_2025, norma: "Real Decreto-ley 16/2025" };
}

// ---- Tablas propias de algunos ayuntamientos (con tope en el máximo legal) ----

// Coslada (BOCM 18-12-2023) y Guadalajara (ordenanza 2024): misma tabla.
// prettier-ignore
export const TABLA_COSLADA_GUADALAJARA = tabla([0.14, 0.13, 0.14, 0.15, 0.17, 0.17, 0.16, 0.12, 0.10, 0.09, 0.08, 0.08, 0.08, 0.08, 0.09, 0.10, 0.13, 0.17, 0.23, 0.29, 0.45]);

// Torres de la Alameda (BOCM 11-04-2022, art. 7.4).
// prettier-ignore
export const TABLA_TORRES = tabla([0.10, 0.10, 0.10, 0.10, 0.10, 0.10, 0.10, 0.10, 0.10, 0.09, 0.08, 0.08, 0.08, 0.08, 0.10, 0.12, 0.16, 0.20, 0.20, 0.20, 0.25]);

// Galápagos (BOP Guadalajara 28-04-2022, art. 6.4).
// prettier-ignore
export const TABLA_GALAPAGOS = tabla([0.11, 0.11, 0.11, 0.11, 0.11, 0.11, 0.16, 0.12, 0.10, 0.09, 0.08, 0.08, 0.08, 0.08, 0.10, 0.12, 0.16, 0.20, 0.26, 0.36, 0.45]);

/**
 * Meco (ordenanza vigente desde 17-06-2022, art. 9.3): coeficientes propios
 * salvo de 8 a 17 años, que son los máximos estatales. `null` = usar el
 * máximo estatal en ese tramo.
 */
// prettier-ignore
export const TABLA_MECO: readonly (number | null)[] = Object.freeze([0.02, 0.02, 0.03, 0.04, 0.06, 0.07, 0.08, 0.10, null, null, null, null, null, null, null, null, null, null, 0.22, 0.24, 0.25]);
