/**
 * Municipios del Corredor del Henares en los que trabaja Rehobot.
 *
 * Es la fuente única para todo lo público y de SEO: el desplegable de zonas,
 * el pie de página y el `areaServed` de los datos estructurados.
 *
 * Ojo: NO limita qué inmuebles se publican. Los inmuebles fuera de esta lista
 * (Madrid capital, San Martín de la Vega…) siguen apareciendo en el listado y en su ficha; solo
 * no se ofrecen como zona en el buscador público.
 */
/**
 * Zonas de trabajo, para mostrar los municipios agrupados (p. ej. en /vender).
 * En /vender se muestran en orden alfabético dentro de cada zona.
 */
export const ZONAS_TRABAJO = [
  {
    zona: "Corredor del Henares",
    provincia: "Madrid",
    municipios: [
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
    ],
  },
  {
    zona: "Corredor de Guadalajara",
    provincia: "Guadalajara",
    municipios: [
      "Guadalajara",
      "Azuqueca de Henares",
      "Alovera",
      "Cabanillas del Campo",
      "Marchamalo",
      "Villanueva de la Torre",
      "Yebes",
      "Chiloeches",
      "Pioz",
      "Pozo de Guadalajara",
      "Quer",
      "Torrejón del Rey",
      "Galápagos",
      "Valdeaveruelo",
    ],
  },
  {
    zona: "Norte y Jarama",
    provincia: "Madrid",
    municipios: [
      "Paracuellos de Jarama",
      "Daganzo",
      "Ajalvir",
      "Cobeña",
      "Fresno de Torote",
      "Valdeavero",
    ],
  },
  {
    zona: "Campiña al este de Alcalá",
    provincia: "Madrid",
    municipios: [
      "Nuevo Baztán",
      "Anchuelo",
      "Santorcaz",
      "Corpa",
      "Valverde de Alcalá",
      "Pezuela de las Torres",
      "Olmeda de las Fuentes",
      "Pozuelo del Rey",
    ],
  },
  {
    zona: "Alcarria",
    provincia: "Guadalajara",
    municipios: [
      "Yunquera de Henares",
      "Tórtola de Henares",
      "Torija",
      "Trijueque",
      "Brihuega",
    ],
  },
] as const;

export const MUNICIPIOS_CORREDOR_SEO: readonly string[] = ZONAS_TRABAJO.flatMap(
  (z) => z.municipios,
);

/** Municipios de la lista que pertenecen a la provincia de Guadalajara. */
const MUNICIPIOS_GUADALAJARA = new Set<string>(
  ZONAS_TRABAJO.filter((z) => z.provincia === "Guadalajara")
    .flatMap((z) => z.municipios)
    .map((m) => normalizar(m)),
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

/** "Alcalá de Henares" → "alcala-de-henares" (para URLs). */
export function slugMunicipio(nombre: string): string {
  return normalizar(nombre).replace(/\s+/g, "-");
}
