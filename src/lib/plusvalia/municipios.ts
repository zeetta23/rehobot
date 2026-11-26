import {
  RDL_26_2021,
  TABLA_COSLADA_GUADALAJARA,
  TABLA_GALAPAGOS,
  TABLA_MECO,
  TABLA_TORRES,
  type TablaCoeficientes,
} from "./coeficientes";

/**
 * Parámetros de cálculo de la plusvalía por municipio. Los datos y sus
 * fuentes están documentados en `src/lib/seo/municipios/<slug>.ts`.
 *
 * Municipios SIN ordenanza confirmada (no aparecen en la calculadora):
 * Loeches, Anchuelo, Fresno de Torote, Torija y Pioz.
 */

/** Tipo único, o por tramos de años de tenencia (hasta = años incluidos). */
export type TipoGravamen = number | { hastaAnios: number; tipo: number }[];

export interface ConfigPlusvalia {
  tipo: TipoGravamen;
  /**
   * "estatales": máximos estatales vigentes en la fecha de venta.
   * Tabla propia: se aplica el menor entre el propio y el máximo estatal
   * (todas estas ordenanzas tienen cláusula de tope). `null` en un tramo =
   * máximo estatal.
   */
  coeficientes: "estatales" | TablaCoeficientes | readonly (number | null)[];
  /** Reducción sobre el valor catastral del suelo (0,15 = 15 %). */
  reduccionSuelo?: number;
  /** Cuota mínima en euros, si la ordenanza la fija. */
  cuotaMinima?: number;
}

const E = "estatales" as const;

export const PLUSVALIA_MUNICIPIOS: Record<string, ConfigPlusvalia> = {
  // Madrid — Corredor del Henares
  "alcala-de-henares": { tipo: 24, coeficientes: E },
  "torrejon-de-ardoz": { tipo: 30, coeficientes: E },
  coslada: { tipo: 13.35, coeficientes: TABLA_COSLADA_GUADALAJARA },
  "san-fernando-de-henares": { tipo: 30, coeficientes: E, cuotaMinima: 50 },
  "mejorada-del-campo": { tipo: 27, coeficientes: E },
  "velilla-de-san-antonio": { tipo: 25, coeficientes: E },
  "torres-de-la-alameda": { tipo: 25, coeficientes: TABLA_TORRES },
  meco: { tipo: 30, coeficientes: TABLA_MECO },
  villalbilla: { tipo: 30, coeficientes: E },
  "los-santos-de-la-humosa": { tipo: 26, coeficientes: RDL_26_2021 },
  "camarma-de-esteruelas": { tipo: 19, coeficientes: E },
  // Madrid — Norte y Jarama
  daganzo: { tipo: 30, coeficientes: E },
  ajalvir: { tipo: 30, coeficientes: E, reduccionSuelo: 0.01 },
  "paracuellos-de-jarama": { tipo: 20, coeficientes: E },
  cobena: { tipo: 29, coeficientes: E },
  valdeavero: { tipo: 16, coeficientes: E },
  // Madrid — Campiña al este de Alcalá
  santorcaz: { tipo: 20, coeficientes: RDL_26_2021 },
  corpa: { tipo: 16, coeficientes: E },
  "valverde-de-alcala": { tipo: 20, coeficientes: RDL_26_2021, reduccionSuelo: 0.15 },
  "pezuela-de-las-torres": { tipo: 26, coeficientes: RDL_26_2021 },
  "nuevo-baztan": { tipo: 29, coeficientes: E },
  "olmeda-de-las-fuentes": { tipo: 30, coeficientes: RDL_26_2021 },
  "pozuelo-del-rey": { tipo: 18, coeficientes: E },
  // Guadalajara — Corredor
  guadalajara: {
    tipo: [
      { hastaAnios: 18, tipo: 30 },
      { hastaAnios: 19, tipo: 25 },
      { hastaAnios: Infinity, tipo: 18 },
    ],
    coeficientes: TABLA_COSLADA_GUADALAJARA,
  },
  "azuqueca-de-henares": { tipo: 25.9, coeficientes: E },
  alovera: { tipo: 20, coeficientes: E },
  "cabanillas-del-campo": { tipo: 30, coeficientes: E },
  marchamalo: { tipo: 24.9347, coeficientes: E },
  "villanueva-de-la-torre": { tipo: 25, coeficientes: E },
  quer: { tipo: 28, coeficientes: E },
  chiloeches: { tipo: 25, coeficientes: E },
  "pozo-de-guadalajara": {
    tipo: [
      { hastaAnios: 18, tipo: 30 },
      { hastaAnios: 19, tipo: 25 },
      { hastaAnios: Infinity, tipo: 18 },
    ],
    coeficientes: RDL_26_2021,
  },
  yebes: {
    tipo: [
      { hastaAnios: 19, tipo: 30 },
      { hastaAnios: Infinity, tipo: 22 },
    ],
    coeficientes: E,
  },
  "torrejon-del-rey": { tipo: 30, coeficientes: E },
  galapagos: { tipo: 30, coeficientes: TABLA_GALAPAGOS },
  valdeaveruelo: { tipo: 30, coeficientes: E },
  // Guadalajara — Alcarria
  "yunquera-de-henares": { tipo: 20, coeficientes: E },
  "tortola-de-henares": { tipo: 25, coeficientes: E },
  trijueque: { tipo: 30, coeficientes: E },
  brihuega: { tipo: 26, coeficientes: E },
};
