import type { MunicipioSEO } from "./tipos";
import { poblacionINE } from "./comun";

const ORDENANZA =
  "https://www.bocm.es/boletin/CM_Orden_BOCM/2022/04/11/BOCM-20220411-69.PDF";

/**
 * Fuentes verificadas el 2026-11-26:
 * - Sin estadística MIVAU (< 25.000 hab.): no se publica precio.
 * - Plusvalía: Ordenanza Fiscal nº 5 (BOCM nº 86, 11-04-2022, vigente desde
 *   12-04-2022): tipo 25 %; tabla propia de coeficientes (0,10 hasta 8 años,
 *   0,08-0,09 de 9 a 13, sube hasta 0,25 a 20+), tope máximo legal (art. 7.4);
 *   bonificación herencias vivienda habitual 90/70/50 % según valor catastral
 *   del suelo (≤60k/≤90k/≤120k), sin requisito de permanencia para la
 *   vivienda (art. 9); declaración 30 días hábiles / 6 meses (art. 12).
 * - Población INE 1-1-2025: 7.824.
 * - Contexto: buses 232 y 231 a Alcalá, 261 a Madrid, 320 Alcalá-Arganda.
 */
export const torresDeLaAlameda: MunicipioSEO = {
  slug: "torres-de-la-alameda",
  nombre: "Torres de la Alameda",
  provincia: "Madrid",
  objetoVenta: "casa",
  publicado: true,
  revisado: "2026-11-26",

  seoTitulo: "Vender casa en Torres de la Alameda | Rehobot",
  seoDescripcion:
    "Cómo vender tu casa o piso en Torres de la Alameda: plusvalía municipal al 25 % con coeficientes propios, bonificación en herencias y cómo fijar un precio realista.",

  respuestaDirecta:
    "Torres de la Alameda es un municipio de unos 7.800 habitantes al sur de Alcalá de Henares, conectado con Alcalá y Madrid por autobús interurbano. No hay estadística oficial de precios para pueblos de este tamaño, así que el valor de tu vivienda se fija con ventas comparables reales. La plusvalía municipal tiene un tipo del 25 %, con coeficientes propios más bajos que los máximos estatales en la mayoría de tramos.",

  poblacion: poblacionINE(7824, "Madrid"),

  contexto: [
    {
      titulo: "Conectado con Alcalá por autobús",
      texto:
        "No tiene estación de tren. Las líneas 232 y 231 lo unen con Alcalá de Henares, la 320 con Alcalá y Arganda, y la 261 con Madrid (Avenida de América). Para muchos compradores, la distancia a la parada y la frecuencia del autobús son decisivas.",
    },
    {
      titulo: "Pueblo con casco histórico y polígono",
      texto:
        "Conserva la iglesia de la Asunción, del siglo XVI, y tiene suelo industrial propio en la zona de la calle Ámsterdam. Es un mercado de vivienda tranquilo, con más casas y adosados que en las ciudades del Corredor.",
    },
    {
      titulo: "Sin estadística oficial de precios",
      texto:
        "El Ministerio solo publica valores de tasación de municipios de más de 25.000 habitantes. En Torres el precio hay que apoyarlo en ventas reales del pueblo y de los cercanos como Loeches o Villalbilla.",
    },
  ],

  /*
   * Vivienda — Dirección General del Catastro, estadística trimestral urbana
   * 3T 2026 (fichero Urbana_T03_2026, municipio INE 28154; metodología en
   * catastro.hacienda.gob.es/documentos/estadisticas/metodologia_trimestrales.pdf).
   * Verificado el 2026-12-10. "Uso residencial" = columna RESIDENCIAL. Los % de
   * antigüedad son sobre todos los inmuebles urbanos con año de construcción
   * (incluye también garajes, trasteros, locales y naves), sin solares ni
   * registros sin dato.
   */
  vivienda: {
    datos: [
      { etiqueta: "Inmuebles de uso residencial", valor: "2.930" },
      { etiqueta: "Inmuebles urbanos construidos desde 2000", valor: "53 %" },
      { etiqueta: "Inmuebles urbanos anteriores a 1980", valor: "19 %" },
    ],
    texto:
      "Torres combina un casco tradicional (casi uno de cada cinco inmuebles es anterior a 1980) con una mayoría de viviendas construidas desde el año 2000. El comprador valora de forma muy distinta una casa antigua del casco y una vivienda reciente.",
    fuente: "Dirección General del Catastro",
    periodo: "3T 2026",
    url: "https://www.catastro.hacienda.gob.es/documentos/estadisticas/trimestralesurbana/Urbana_T03_2026.xls",
  },

  /*
   * Zonas — verificado el 2026-12-10:
   * - Documento Ambiental Estratégico de la Modificación Puntual de las NNSS
   *   (sept. 2020): crecimiento del casco en los 80-90 y a principios del
   *   s. XXI; «la tipología predominante en el municipio, de viviendas
   *   unifamiliares, permite tener pequeños huertos familiares dentro de las
   *   parcelas» (comunidad.madrid/transparencia/sites/default/files/regulation/
   *   documents/21-258_211102e_2_documento_amb_estrategico.pdf).
   */
  zonas: [
    {
      titulo: "Casco antiguo",
      texto:
        "El núcleo tradicional de Torres, con las casas más antiguas y los servicios del pueblo. A su alrededor el pueblo fue creciendo en los años 80 y 90.",
    },
    {
      titulo: "Zonas de vivienda unifamiliar",
      texto:
        "La mayoría de las viviendas de Torres son unifamiliares (chalets, pareados y adosados), muchas con jardín o un pequeño huerto en la parcela. Buena parte se construyó a partir de los años 2000 en los bordes del casco.",
    },
  ],

  compradores: [
    "Familias que buscan casa o adosado con más metros que en Alcalá, a un precio menor.",
    "Personas que trabajan en Alcalá o Arganda y prefieren vivir en un pueblo tranquilo.",
  ],

  consejos: [
    "En pueblos con pocas ventas al año, un precio alto deja la casa meses en el portal: justifícalo con ventas reales cercanas.",
    "Ten en cuenta que muchos compradores necesitarán coche o autobús: destaca accesos, aparcamiento y cercanía a las paradas.",
    "Si es una casa, ten a mano planos, licencias y cualquier ampliación legalizada: es lo primero que pregunta el banco del comprador.",
    "Prepara el certificado energético, la nota simple y el último recibo del IBI antes de anunciar.",
  ],

  plusvalia: {
    tipoGravamen: {
      valor: 25,
      periodo: "vigente desde el 12-4-2022",
      fuente: "Ayuntamiento de Torres de la Alameda (BOCM)",
      url: ORDENANZA,
    },
    coeficientes:
      "Torres de la Alameda tiene su propia tabla de coeficientes para el método objetivo: 0,10 hasta los 8 años de tenencia, 0,08-0,09 entre los 9 y los 13 años, y sube progresivamente hasta 0,25 a partir de 20 años. Si algún coeficiente propio superase el máximo legal vigente, se aplica el máximo. Se presenta declaración en los 30 días hábiles siguientes a la venta y el ayuntamiento emite la liquidación.",
    bonificacionHerencias:
      "En herencias de la vivienda habitual del fallecido a hijos, padres o cónyuge (o pareja inscrita) hay una bonificación según el valor catastral del suelo: 90 % si no supera 60.000 €, 70 % hasta 90.000 € y 50 % hasta 120.000 €. Para la vivienda no se exige mantenerla un número de años, así que no se pierde si la vendes. El plazo en herencias es de seis meses, ampliable a un año.",
    ordenanzaUrl: ORDENANZA,
  },

  faqs: [
    {
      pregunta: "¿Cuánto es la plusvalía municipal en Torres de la Alameda?",
      respuesta:
        "El tipo de gravamen es del 25 %, aplicado con coeficientes propios del ayuntamiento. Si vendes por menos de lo que compraste, no se paga. Se presenta declaración en 30 días hábiles y el ayuntamiento emite la liquidación.",
    },
    {
      pregunta: "Si heredo la casa de mis padres en Torres de la Alameda y la vendo, ¿pierdo la bonificación?",
      respuesta:
        "No. La bonificación por herencia de la vivienda habitual (del 90 %, 70 % o 50 % según el valor catastral del suelo) no exige mantener la vivienda un número de años. Solo los locales afectos a una actividad tienen requisito de permanencia.",
    },
    {
      pregunta: "¿Cómo se fija el precio de una casa en Torres de la Alameda?",
      respuesta:
        "Como no hay estadística oficial de precios para el municipio, comparamos con ventas reales recientes de Torres y de los pueblos cercanos, ajustando por metros, parcela, estado y extras. La valoración es gratuita.",
    },
  ],

  vecinos: ["loeches", "villalbilla", "alcala-de-henares", "los-santos-de-la-humosa"],

  pendiente: [
    "Revisar con Anderson: tipo de vivienda predominante (casa vs piso) y compradores",
  ],
};
