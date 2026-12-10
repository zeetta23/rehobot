import type { MunicipioSEO } from "./tipos";
import { poblacionINE } from "./comun";

/**
 * Fuentes verificadas el 2026-11-26:
 * - Sin estadística MIVAU (< 25.000 hab.): no se publica precio.
 * - Plusvalía: NO SE PUBLICA. El único texto localizado es el BOCM de
 *   14-12-2020 (https://bocm.es/boletin/CM_Orden_BOCM/2020/12/14/BOCM-20201214-43.PDF),
 *   anterior al RDL 26/2021; casi seguro está desfasado. No publicar cifras
 *   hasta encontrar la ordenanza vigente (sede: loeches.sedelectronica.es).
 * - Población INE 1-1-2025: 9.261.
 * - Contexto: buses 284 (Madrid Av. América-Velilla-Loeches), 280 (Coslada),
 *   261, 320 (Alcalá-Arganda); carreteras M-217, M-206, M-300, R-3;
 *   Monasterio de la Inmaculada Concepción y panteón de la Casa de Alba.
 */
export const loeches: MunicipioSEO = {
  slug: "loeches",
  nombre: "Loeches",
  provincia: "Madrid",
  objetoVenta: "casa",
  publicado: true,
  revisado: "2026-11-26",

  seoTitulo: "Vender casa en Loeches: cómo fijar el precio | Rehobot",
  seoDescripcion:
    "Cómo vender tu casa o piso en Loeches: conexiones con Madrid, Alcalá y Torrejón, a quién le interesa comprar aquí y cómo fijar un precio realista con ventas comparables.",

  respuestaDirecta:
    "Loeches es un municipio de unos 9.300 habitantes entre Torrejón de Ardoz, Alcalá de Henares y Arganda, conectado por autobús con Madrid y Coslada. Al no llegar a 25.000 habitantes no hay estadística oficial de precios propia, así que el valor de tu vivienda se fija con ventas comparables reales del pueblo y de alrededor. Te ayudamos a calcularlo gratis.",

  poblacion: poblacionINE(9261, "Madrid"),

  contexto: [
    {
      titulo: "Bien situado por carretera",
      texto:
        "Loeches enlaza por la M-206 con Torrejón de Ardoz, por la M-300 con Alcalá y Arganda, y por la M-217 con Velilla y la R-3. Para quien se mueve en coche por el Corredor, está en el centro de todo.",
    },
    {
      titulo: "Autobuses a Madrid y Coslada",
      texto:
        "No tiene tren. La línea 284 va a Madrid (Avenida de América) por Velilla, la 280 a Coslada y su hospital, y la 320 une Alcalá con Arganda.",
    },
    {
      titulo: "Patrimonio propio",
      texto:
        "El Monasterio de la Inmaculada Concepción, fundado por el Conde-Duque de Olivares, y el panteón de la Casa de Alba dan al casco histórico un carácter propio que valoran muchos compradores.",
    },
  ],

  /*
   * Vivienda — Dirección General del Catastro, estadística trimestral urbana
   * 3T 2026 (fichero Urbana_T03_2026, municipio INE 28075; metodología en
   * catastro.hacienda.gob.es/documentos/estadisticas/metodologia_trimestrales.pdf).
   * Verificado el 2026-12-10. "Uso residencial" = columna RESIDENCIAL. Los % de
   * antigüedad son sobre todos los inmuebles urbanos con año de construcción
   * (incluye también garajes, trasteros, locales y naves), sin solares ni
   * registros sin dato.
   */
  vivienda: {
    datos: [
      { etiqueta: "Inmuebles de uso residencial", valor: "3.456" },
      { etiqueta: "Inmuebles urbanos construidos desde 2000", valor: "71 %" },
      { etiqueta: "Inmuebles urbanos anteriores a 1980", valor: "10 %" },
    ],
    texto:
      "Siete de cada diez inmuebles de Loeches se han construido desde el año 2000. Con tanta vivienda reciente, una casa antigua tiene que destacar lo que la nueva no ofrece, como la cercanía a los servicios del pueblo.",
    fuente: "Dirección General del Catastro",
    periodo: "3T 2026",
    url: "https://www.catastro.hacienda.gob.es/documentos/estadisticas/trimestralesurbana/Urbana_T03_2026.xls",
  },

  /*
   * Zonas — verificado el 2026-12-10:
   * - Entidades (El Monte, Cantos Azules, La Fontadela, Valdecastellanos…):
   *   Nomenclátor de la Comunidad de Madrid 2025 (https://gestiona3.madrid.org/iestadis/fijas/estructu/general/territorio/descarga/nomenme25.pdf).
   * - Casco: Plaza de la Villa, 1 (comunidad.madrid/node/4859); monasterio de
   *   la Inmaculada Concepción y panteón de la Casa de Alba (Wikipedia,
   *   contrastado con el contexto ya verificado de este archivo).
   */
  zonas: [
    {
      titulo: "Casco histórico",
      texto:
        "El centro del pueblo, en torno a la Plaza de la Villa, con el monasterio de la Inmaculada Concepción y el panteón de la Casa de Alba. Aquí están las casas tradicionales y los servicios del día a día.",
    },
    {
      titulo: "El Monte, Cantos Azules y La Fontadela",
      texto:
        "Zonas fuera del pueblo, con viviendas dispersas, que el nomenclátor oficial recoge como entidades propias. El comprador se fijará en los accesos y en la distancia a colegios, comercio y autobús.",
    },
  ],

  compradores: [
    "Familias de Torrejón, Coslada y el este de Madrid que buscan casa o adosado con más metros.",
    "Compradores que trabajan en el Corredor y se mueven en coche por la M-206, la M-300 o la R-3.",
  ],

  consejos: [
    "En un pueblo con pocas ventas al año, el precio de salida tiene que estar respaldado por ventas reales cercanas: si no, el anuncio se queda parado.",
    "Si es una casa, ten preparados planos, licencias y cualquier ampliación legalizada: el banco del comprador lo revisará.",
    "Indica en el anuncio los tiempos en coche a Torrejón, Alcalá y Madrid: es la primera pregunta de quien viene de fuera.",
  ],

  faqs: [
    {
      pregunta: "¿Cuánto vale una casa en Loeches?",
      respuesta:
        "No hay estadística oficial de precios para municipios de este tamaño. El valor se estima comparando con ventas reales recientes en Loeches y en los pueblos cercanos, ajustando por metros, parcela, estado y extras. Te hacemos la valoración gratis.",
    },
    {
      pregunta: "¿Cómo se llega de Loeches a Madrid en transporte público?",
      respuesta:
        "Con la línea de autobús 284, que va a Avenida de América pasando por Velilla de San Antonio. La 280 conecta con Coslada, donde hay Metro y Cercanías.",
    },
  ],

  vecinos: ["velilla-de-san-antonio", "torres-de-la-alameda", "torrejon-de-ardoz", "mejorada-del-campo"],

  pendiente: [
    "Plusvalía: localizar la ordenanza vigente (la de 2020 es anterior al RDL 26/2021) y añadir el bloque",
    "Revisar con Anderson «Quién compra» y los consejos",
  ],
};
