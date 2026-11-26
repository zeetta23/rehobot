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
  publicado: false,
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
