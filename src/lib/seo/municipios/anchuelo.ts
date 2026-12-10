import type { MunicipioSEO } from "./tipos";
import { poblacionINE } from "./comun";

/**
 * Fuentes verificadas el 2026-11-26:
 * - Sin estadística MIVAU: no se publica precio.
 * - Plusvalía: NO SE PUBLICA. No se ha localizado la ordenanza del IIVTNU ni
 *   en BOCM ni en la web municipal (lista de ordenanzas vacía; sede
 *   anchuelo.sedelectronica.es no accesible).
 * - Población INE 1-1-2025: 1.414.
 * - Contexto (web municipal y CRTM): 10 km de Alcalá, 45 km de Madrid, 771 m;
 *   bus 275 a Alcalá (~25 min); iglesia de Santa María Magdalena (s. XVI);
 *   CRA Amigos de la Paz y Casa de Niños Isla de las Arreñas.
 */
export const anchuelo: MunicipioSEO = {
  slug: "anchuelo",
  nombre: "Anchuelo",
  provincia: "Madrid",
  objetoVenta: "casa",
  publicado: true,
  revisado: "2026-11-26",

  seoTitulo: "Vender casa en Anchuelo: cómo fijar el precio | Rehobot",
  seoDescripcion:
    "Cómo vender tu casa en Anchuelo, a 10 km de Alcalá de Henares: a quién le interesa comprar aquí y cómo fijar un precio realista con ventas comparables.",

  respuestaDirecta:
    "Anchuelo es un pueblo de unos 1.400 habitantes en la campiña del Henares, a 10 km de Alcalá de Henares y unos 45 km de Madrid. En un mercado tan pequeño no hay estadística oficial de precios y se venden pocas casas al año, así que el valor de la tuya se fija con ventas comparables reales de Anchuelo y pueblos parecidos. Te lo calculamos gratis.",

  poblacion: poblacionINE(1414, "Madrid"),

  contexto: [
    {
      titulo: "Campiña a 10 km de Alcalá",
      texto:
        "Según el ayuntamiento, Anchuelo está a 10 km de Alcalá de Henares y a 45 de Madrid, a 771 metros de altitud. La línea de autobús 275 lo une con Alcalá en unos 25 minutos.",
    },
    {
      titulo: "Pueblo con colegio y escuela infantil",
      texto:
        "Tiene colegio (CRA Amigos de la Paz) y casa de niños para los más pequeños, y conserva la iglesia de Santa María Magdalena, del siglo XVI.",
    },
  ],

  /*
   * Vivienda — Dirección General del Catastro, estadística trimestral urbana
   * 3T 2026 (fichero Urbana_T03_2026, municipio INE 28012; metodología en
   * catastro.hacienda.gob.es/documentos/estadisticas/metodologia_trimestrales.pdf).
   * Verificado el 2026-12-10. "Uso residencial" = columna RESIDENCIAL. Los % de
   * antigüedad son sobre todos los inmuebles urbanos con año de construcción
   * (incluye también garajes, trasteros, locales y naves), sin solares ni
   * registros sin dato.
   */
  vivienda: {
    datos: [
      { etiqueta: "Inmuebles de uso residencial", valor: "633" },
      { etiqueta: "Inmuebles urbanos construidos desde 2000", valor: "56 %" },
      { etiqueta: "Inmuebles urbanos anteriores a 1980", valor: "24 %" },
    ],
    texto:
      "Con algo más de 600 inmuebles residenciales, Anchuelo es un mercado muy pequeño. Conviven el casco antiguo (uno de cada cuatro inmuebles es anterior a 1980) con vivienda construida desde el año 2000 al norte del pueblo.",
    fuente: "Dirección General del Catastro",
    periodo: "3T 2026",
    url: "https://www.catastro.hacienda.gob.es/documentos/estadisticas/trimestralesurbana/Urbana_T03_2026.xls",
  },

  /*
   * Zonas — verificado el 2026-12-10:
   * - Plan General de Anchuelo, Avance, Memoria de Información (abril 2019),
   *   áreas homogéneas AH-1 Casco Antiguo, AH-2 Ensanche, AH-3 Residencial
   *   Unifamiliar (s. XXI, al norte de la M-213) y AH-4 Residencial
   *   Multifamiliar (la única del municipio)
   *   (comunidad.madrid/transparencia/sites/default/files/regulation/documents/
   *   bi-01_memoria_informativa.pdf).
   */
  zonas: [
    {
      titulo: "Casco antiguo",
      texto:
        "El núcleo medieval, con calles estrechas alrededor de la iglesia de Santa María Magdalena. Predominan las casas tradicionales de dos plantas pegadas a la calle, muchas sin garaje.",
    },
    {
      titulo: "Ensanche sur",
      texto:
        "El crecimiento alrededor del casco hacia el sur, con parcelas más grandes y casas aisladas, y calles todavía irregulares.",
    },
    {
      titulo: "Zona norte",
      texto:
        "Barrio construido en este siglo al norte de la M-213, con calles anchas y trazado regular. Es sobre todo de chalets, y aquí está el único conjunto de pisos del pueblo.",
    },
  ],

  compradores: [
    "Familias de Alcalá que buscan casa con espacio y vida de pueblo a un cuarto de hora de la ciudad.",
    "Personas que teletrabajan o se mueven en coche.",
  ],

  consejos: [
    "Con muy pocas ventas al año, el precio tiene que justificarse con ventas reales del pueblo y de los cercanos, no con medias de portales.",
    "Ten a mano planos, licencias y cualquier ampliación legalizada: el banco del comprador lo revisará.",
    "Indica en el anuncio los minutos en coche a Alcalá y la parada del autobús 275.",
  ],

  faqs: [
    {
      pregunta: "¿Cuánto vale una casa en Anchuelo?",
      respuesta:
        "No hay estadística oficial de precios para municipios de este tamaño. El valor se calcula comparando con ventas reales recientes de Anchuelo y pueblos cercanos, según metros, parcela y estado. Te hacemos la valoración sin compromiso.",
    },
    {
      pregunta: "¿Cómo se va de Anchuelo a Alcalá de Henares?",
      respuesta:
        "En coche, unos 10 km, o en la línea de autobús 275, que tarda unos 25 minutos hasta Alcalá.",
    },
  ],

  vecinos: ["santorcaz", "corpa", "villalbilla", "los-santos-de-la-humosa"],

  pendiente: [
    "Plusvalía: localizar la ordenanza del IIVTNU (pedirla al ayuntamiento) y añadir el bloque",
    "Revisar con Anderson",
  ],
};
