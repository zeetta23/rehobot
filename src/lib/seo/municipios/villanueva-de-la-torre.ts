import type { MunicipioSEO } from "./tipos";
import {
  COEFICIENTES_ESTATALES_AUTOMATICOS,
  CONTEXTO_ITP_GUADALAJARA,
  poblacionINE,
} from "./comun";

const ORDENANZA = "https://boletin.dguadalajara.es/boletin/pdf/pdf2022_1163.pdf";

/**
 * Fuentes verificadas el 2026-11-26:
 * - Sin estadística MIVAU: no se publica precio.
 * - Plusvalía: Ordenanza (BOP nº 77, 22-04-2022): tipo 25 % (art. 11);
 *   coeficientes estatales automáticos (art. 10); bonificación 60 % herencias
 *   a familia directa sin condiciones (art. 12); autoliquidación 30 días
 *   hábiles / 6 meses.
 * - Población INE 1-1-2025: 6.666.
 * - Contexto (web municipal): crece "sobre la base de urbanizaciones
 *   residenciales"; CEIP Gloria Fuertes y Paco Rabal; consultorio, urgencias
 *   en Azuqueca; autobús con parada en estación Renfe.
 */
export const villanuevaDeLaTorre: MunicipioSEO = {
  slug: "villanueva-de-la-torre",
  nombre: "Villanueva de la Torre",
  provincia: "Guadalajara",
  objetoVenta: "casa",
  publicado: false,
  revisado: "2026-11-26",

  seoTitulo: "Vender casa en Villanueva de la Torre | Rehobot",
  seoDescripcion:
    "Cómo vender tu casa o piso en Villanueva de la Torre: plusvalía al 25 %, bonificación del 60 % en herencias sin condiciones y cómo fijar un precio realista.",

  respuestaDirecta:
    "Villanueva de la Torre es un municipio de unos 6.700 habitantes junto a Azuqueca de Henares, que ha crecido sobre todo con urbanizaciones residenciales. No hay estadística oficial de precios propia, así que el valor de tu vivienda se fija con ventas comparables reales de tu misma zona. La plusvalía municipal tiene un tipo del 25 % y en herencias se bonifica un 60 % sin más condiciones.",

  poblacion: poblacionINE(6666, "Guadalajara"),

  contexto: [
    {
      titulo: "Un municipio de urbanizaciones",
      texto:
        "Según el propio ayuntamiento, Villanueva crece de forma ordenada sobre la base de urbanizaciones residenciales. Abundan los chalets y adosados, y el comprador suele buscar espacio y jardín.",
    },
    {
      titulo: "Junto a Azuqueca",
      texto:
        "Las urgencias y los especialistas están en Azuqueca de Henares, a pocos minutos, y el autobús municipal tiene parada en la estación de Renfe. Tiene dos colegios públicos propios, Gloria Fuertes y Paco Rabal.",
    },
    CONTEXTO_ITP_GUADALAJARA,
  ],

  compradores: [
    "Familias de Azuqueca, Alcalá o Guadalajara que buscan chalet o adosado con jardín.",
    "Personas que trabajan en la logística del Corredor y prefieren vivir en una urbanización tranquila.",
  ],

  consejos: [
    "Compara solo con casas de tu misma urbanización y tipología: un adosado y un chalet independiente no valen lo mismo.",
    "Ten a mano planos, licencias y cualquier ampliación legalizada: el banco del comprador lo revisará.",
    "Tu comprador pagará un 9 % de ITP (o un tipo reducido si cumple requisitos): tenlo en cuenta al fijar el precio.",
  ],

  plusvalia: {
    tipoGravamen: {
      valor: 25,
      periodo: "vigente desde abril de 2022",
      fuente: "Ayuntamiento de Villanueva de la Torre (BOP Guadalajara)",
      url: ORDENANZA,
    },
    coeficientes: `${COEFICIENTES_ESTATALES_AUTOMATICOS} En Villanueva se paga por autoliquidación en los 30 días hábiles siguientes a la venta.`,
    bonificacionHerencias:
      "En herencias a hijos, cónyuge o padres hay una bonificación del 60 % de la cuota, sin exigir que sea la vivienda habitual ni mantenerla: solo hay que aportar la documentación de la herencia. El plazo es de seis meses, ampliable a un año.",
    ordenanzaUrl: ORDENANZA,
  },

  faqs: [
    {
      pregunta: "¿Cuánto es la plusvalía municipal en Villanueva de la Torre?",
      respuesta:
        "El tipo de gravamen es del 25 %, con los coeficientes máximos que fija el Estado. Se paga por autoliquidación en 30 días hábiles.",
    },
    {
      pregunta: "¿Hay bonificación de la plusvalía en herencias en Villanueva de la Torre?",
      respuesta:
        "Sí, del 60 % para hijos, cónyuge y padres, sin condiciones de vivienda habitual ni de permanencia, así que puedes vender la vivienda heredada sin perderla.",
    },
  ],

  vecinos: ["azuqueca-de-henares", "quer", "alovera", "meco"],

  pendiente: ["Revisar con Anderson las urbanizaciones y tipologías que trabaja"],
};
