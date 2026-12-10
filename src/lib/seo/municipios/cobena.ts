import type { MunicipioSEO } from "./tipos";
import { COEFICIENTES_ESTATALES_AUTOMATICOS, poblacionINE } from "./comun";

const ORDENANZA = "https://www.bocm.es/boletin/CM_Orden_BOCM/2022/04/04/BOCM-20220404-78.PDF";

/**
 * Fuentes verificadas el 2026-11-26:
 * - Sin estadística MIVAU: no se publica precio.
 * - Plusvalía: Ordenanza (BOCM nº 80, 04-04-2022): tipo 29 %; coeficientes
 *   estatales automáticos (art. 5.3); bonificación 95 % de oficio en
 *   herencias a familia de primer grado, sin condiciones salvo presentar en
 *   plazo y voluntariamente (art. 9); autoliquidación 30 días / 6 meses.
 * - Población INE 1-1-2025: 7.670.
 * - Contexto: bus 183 a Madrid (Plaza de Castilla, ~50 min), 254 a Alcalá;
 *   M-103; colegio Villa de Cobeña; consultorio (C. S. Algete).
 */
export const cobena: MunicipioSEO = {
  slug: "cobena",
  nombre: "Cobeña",
  provincia: "Madrid",
  publicado: true,
  revisado: "2026-11-26",

  seoTitulo: "Vender piso o casa en Cobeña: plusvalía y precio | Rehobot",
  seoDescripcion:
    "Cómo vender tu vivienda en Cobeña: plusvalía municipal al 29 %, bonificación automática del 95 % en herencias y cómo fijar un precio con ventas reales.",

  respuestaDirecta:
    "Cobeña es un municipio de unos 7.700 habitantes al norte de Paracuellos y Ajalvir, con autobús directo a Plaza de Castilla. No hay estadística oficial de precios para un municipio de este tamaño, así que el valor de tu vivienda se fija con ventas comparables reales. La plusvalía municipal tiene un tipo del 29 %, pero en herencias a padres, hijos o cónyuge se bonifica un 95 % de forma automática.",

  poblacion: poblacionINE(7670, "Madrid"),

  contexto: [
    {
      titulo: "Autobús directo a Plaza de Castilla",
      texto:
        "La línea 183 une Cobeña con Madrid (Plaza de Castilla) pasando por Algete, Alcobendas y San Sebastián de los Reyes, en unos 50 minutos. La 254 la conecta con Daganzo, Ajalvir y Alcalá los días laborables.",
    },
    {
      titulo: "Más cerca del norte de Madrid",
      texto:
        "A diferencia de la mayoría de pueblos del Corredor, Cobeña mira también hacia Algete, Alcobendas y San Sebastián de los Reyes. Eso trae compradores que trabajan en el norte de Madrid.",
    },
    {
      titulo: "Servicios del pueblo",
      texto:
        "Tiene colegio público (Villa de Cobeña) y consultorio médico, que depende del centro de salud de Algete.",
    },
  ],

  /*
   * Vivienda — Dirección General del Catastro, estadística trimestral urbana
   * 3T 2026 (fichero Urbana_T03_2026, municipio INE 28041; metodología en
   * catastro.hacienda.gob.es/documentos/estadisticas/metodologia_trimestrales.pdf).
   * Verificado el 2026-12-10. "Uso residencial" = columna RESIDENCIAL. Los % de
   * antigüedad son sobre todos los inmuebles urbanos con año de construcción
   * (incluye también garajes, trasteros, locales y naves), sin solares ni
   * registros sin dato.
   */
  vivienda: {
    datos: [
      { etiqueta: "Inmuebles de uso residencial", valor: "2.791" },
      { etiqueta: "Inmuebles urbanos construidos desde 2000", valor: "59 %" },
      { etiqueta: "Inmuebles urbanos anteriores a 1980", valor: "6 %" },
    ],
    texto:
      "Cobeña es un municipio de vivienda reciente: casi seis de cada diez inmuebles son de 2000 en adelante y solo un 6 % es anterior a 1980. El comprador suele comparar entre promociones parecidas, así que conviene destacar lo que hace distinta la tuya.",
    fuente: "Dirección General del Catastro",
    periodo: "3T 2026",
    url: "https://www.catastro.hacienda.gob.es/documentos/estadisticas/trimestralesurbana/Urbana_T03_2026.xls",
  },

  /*
   * Zonas — verificado el 2026-12-10:
   * - Modificación Puntual NNSS UE-4/12, Ayuntamiento de Cobeña (mayo 2026):
   *   el casco tradicional «apenas ha modificado sus edificaciones y tipologías
   *   en los últimos veinte años, puesto que el crecimiento del municipio se ha
   *   producido en los sectores urbanizables exteriores»; tipología unifamiliar
   *   al oeste, en el SAU-4 (comunidad.madrid/transparencia/sites/default/files/
   *   regulation/documents/m_puntual_mayo_2026.pdf).
   * - Sectores SAU 4 y SAU 7: Nomenclátor de la Comunidad de Madrid 2025 (https://gestiona3.madrid.org/iestadis/fijas/estructu/general/territorio/descarga/nomenme25.pdf).
   */
  zonas: [
    {
      titulo: "Casco tradicional",
      texto:
        "El centro de siempre, compacto y fácil de recorrer a pie. Según el Ayuntamiento, apenas ha cambiado en los últimos veinte años, porque el pueblo ha crecido hacia fuera.",
    },
    {
      titulo: "Sectores nuevos (SAU)",
      texto:
        "Los desarrollos de las últimas décadas alrededor del casco, como los sectores SAU-4 y SAU-7, con mucha vivienda unifamiliar. Aquí está la mayor parte de la vivienda construida desde el año 2000.",
    },
  ],

  compradores: [
    "Familias que trabajan en Alcobendas, San Sebastián de los Reyes o el norte de Madrid y buscan más espacio.",
    "Compradores de Paracuellos, Ajalvir o Algete que buscan un pueblo más tranquilo.",
  ],

  consejos: [
    "Apoya el precio en ventas reales de Cobeña y de los pueblos de alrededor, no en precios de Paracuellos o Alcobendas.",
    "Indica en el anuncio la parada del 183 y los minutos en coche a la M-50 y la A-1.",
    "Si has heredado, la bonificación del 95 % no obliga a mantener la vivienda, pero exige presentar la autoliquidación en plazo.",
    "Prepara el certificado energético, la nota simple y el último IBI antes de anunciar.",
  ],

  plusvalia: {
    tipoGravamen: {
      valor: 29,
      periodo: "vigente desde abril de 2022",
      fuente: "Ayuntamiento de Cobeña (BOCM)",
      url: ORDENANZA,
    },
    coeficientes: `${COEFICIENTES_ESTATALES_AUTOMATICOS} En Cobeña se paga por autoliquidación en los 30 días hábiles siguientes a la venta.`,
    bonificacionHerencias:
      "En herencias a hijos, padres o cónyuge (o pareja inscrita) hay una bonificación del 95 % que el ayuntamiento aplica de oficio, sin exigir que sea la vivienda habitual ni mantenerla. La única condición es presentar la autoliquidación por iniciativa propia y dentro de plazo: seis meses desde el fallecimiento, ampliables a un año.",
    ordenanzaUrl: ORDENANZA,
  },

  faqs: [
    {
      pregunta: "¿Cuánto es la plusvalía municipal en Cobeña?",
      respuesta:
        "El tipo de gravamen es del 29 %, con los coeficientes máximos que fija el Estado. Se paga por autoliquidación en 30 días hábiles, y si vendes con pérdidas no se paga.",
    },
    {
      pregunta: "¿Hay bonificación de la plusvalía en herencias en Cobeña?",
      respuesta:
        "Sí, del 95 % para hijos, padres y cónyuge, aplicada de oficio y sin obligación de mantener la vivienda. Es imprescindible presentar la autoliquidación dentro de plazo y sin esperar a un requerimiento.",
    },
  ],

  vecinos: ["paracuellos-de-jarama", "ajalvir", "daganzo"],

  pendiente: ["Revisar con Anderson tipo de vivienda y compradores"],
};
