/**
 * Precio real de escritura (Portal Estadístico del Notariado, penotariado.com).
 *
 * Se copia A MANO desde el portal: tiene captcha y no se descarga en bloque,
 * así que no se automatiza ni se intenta saltar. Basta con los municipios
 * grandes; los que no estén aquí simplemente no muestran el bloque.
 *
 * Cómo rellenar un municipio (5-10 minutos):
 * 1. Entra en https://penotariado.com y busca el municipio.
 * 2. Apunta el precio medio en €/m² de vivienda y el periodo que indica.
 * 3. Si lo da, apunta el número de compraventas de ese periodo.
 * 4. Busca cada código postal del municipio y apunta su €/m².
 * 5. Pon la fecha de hoy en `consultado`.
 *
 * Ejemplo (valores inventados, NO usar):
 *   "alcala-de-henares": {
 *     m2: 2500,
 *     periodo: "2T 2026",
 *     compraventas: 2200,
 *     consultado: "2026-12-17",
 *     codigosPostales: [
 *       { cp: "28801", m2: 2900, zona: "Centro" },
 *       { cp: "28802", m2: 2100 },
 *     ],
 *   },
 */

export interface PrecioCodigoPostal {
  cp: string;
  /** €/m² de escritura en ese código postal. */
  m2: number;
  /** Barrio o zona reconocible, si se sabe (opcional). */
  zona?: string;
}

export interface PreciosNotariado {
  /** €/m² medio de escritura del municipio. */
  m2: number;
  /** Periodo tal como lo muestra el portal: "2T 2026", "2025"… */
  periodo: string;
  /** Número de compraventas de vivienda en ese periodo, si aparece. */
  compraventas?: number;
  /** Fecha (YYYY-MM-DD) en que se copiaron los datos. */
  consultado: string;
  codigosPostales?: PrecioCodigoPostal[];
}

export const URL_NOTARIADO = "https://penotariado.com";

/**
 * Datos copiados el 16/12/2026. Periodo: últimos 12 meses disponibles.
 * Filtros del portal: tipo de construcción "Todos", tipo de finca "Todos".
 * Torrejón y San Fernando tienen un solo código postal (mismo dato que el
 * municipio), así que no se repite la tabla.
 */
const NOTARIADO: Record<string, PreciosNotariado> = {
  "alcala-de-henares": {
    m2: 2563,
    periodo: "últimos 12 meses",
    compraventas: 2317,
    consultado: "2026-12-16",
    codigosPostales: [
      { cp: "28801", m2: 2883 },
      { cp: "28802", m2: 2094 },
      { cp: "28803", m2: 2448 },
      { cp: "28804", m2: 2260 },
      { cp: "28805", m2: 2778 },
      { cp: "28806", m2: 2706 },
      { cp: "28807", m2: 2760 },
    ],
  },
  "torrejon-de-ardoz": {
    m2: 2823,
    periodo: "últimos 12 meses",
    compraventas: 1337,
    consultado: "2026-12-16",
  },
  coslada: {
    m2: 2855,
    periodo: "últimos 12 meses",
    compraventas: 738,
    consultado: "2026-12-16",
    codigosPostales: [
      { cp: "28821", m2: 3059 },
      { cp: "28822", m2: 3011 },
      { cp: "28823", m2: 2594 },
    ],
  },
  "san-fernando-de-henares": {
    m2: 2889,
    periodo: "últimos 12 meses",
    compraventas: 321,
    consultado: "2026-12-16",
  },
  guadalajara: {
    m2: 1829,
    periodo: "últimos 12 meses",
    compraventas: 1099,
    consultado: "2026-12-16",
    codigosPostales: [
      { cp: "19001", m2: 1551 },
      { cp: "19002", m2: 1929 },
      { cp: "19003", m2: 1905 },
      { cp: "19004", m2: 1619 },
      { cp: "19005", m2: 1980 },
    ],
  },
};

export function preciosNotariado(slug: string): PreciosNotariado | undefined {
  return NOTARIADO[slug];
}
