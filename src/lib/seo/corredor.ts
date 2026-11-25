/**
 * Municipios del Corredor del Henares en los que trabaja Rehobot.
 *
 * Es la fuente única para todo lo público y de SEO: el desplegable de zonas,
 * el pie de página y el `areaServed` de los datos estructurados.
 *
 * Ojo: NO limita qué inmuebles se publican. Los inmuebles fuera de esta lista
 * (Madrid capital, Pioz…) siguen apareciendo en el listado y en su ficha; solo
 * no se ofrecen como zona en el buscador público.
 */
export const MUNICIPIOS_CORREDOR_SEO = [
  "Alcalá de Henares",
  "Torrejón de Ardoz",
  "Coslada",
  "San Fernando de Henares",
  "Mejorada del Campo",
  "Velilla de San Antonio",
  "Loeches",
  "Torres de la Alameda",
  "Meco",
  "Villalbilla",
  "Los Santos de la Humosa",
  "Camarma de Esteruelas",
  "Daganzo",
  "Ajalvir",
  "Azuqueca de Henares",
  "Guadalajara",
  "Yunquera de Henares",
] as const;

/** Municipios de la lista que pertenecen a la provincia de Guadalajara. */
const MUNICIPIOS_GUADALAJARA = new Set(
  [
    "Azuqueca de Henares",
    "Guadalajara",
    "Yunquera de Henares",
    "Pioz",
    "Alovera",
    "Cabanillas del Campo",
  ].map(normalizar),
);

function normalizar(s: string): string {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
}

const CORREDOR_NORMALIZADO = new Set(
  [...MUNICIPIOS_CORREDOR_SEO].map(normalizar),
);

/** ¿Es una zona del Corredor? Ignora tildes y mayúsculas. */
export function esZonaCorredor(zona: string): boolean {
  return CORREDOR_NORMALIZADO.has(normalizar(zona));
}

/**
 * Filtra la lista de zonas configurada en el panel para mostrar en la web
 * pública solo las del Corredor, manteniendo el orden y el texto exacto
 * (el filtro de /inmuebles compara por texto exacto).
 */
export function zonasPublicas(zonas: string[]): string[] {
  return zonas.filter(esZonaCorredor);
}

/** Provincia para los datos estructurados (schema.org addressRegion). */
export function provinciaDe(municipio: string | undefined): string {
  if (municipio && MUNICIPIOS_GUADALAJARA.has(normalizar(municipio))) {
    return "Guadalajara";
  }
  return "Madrid";
}
