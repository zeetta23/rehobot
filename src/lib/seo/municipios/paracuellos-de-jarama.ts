import type { MunicipioSEO } from "./tipos";
import { COEFICIENTES_ESTATALES_AUTOMATICOS, poblacionINE } from "./comun";

const ORDENANZA = "https://www.bocm.es/boletin/CM_Orden_BOCM/2022/09/29/BOCM-20220929-57.PDF";

/**
 * Fuentes verificadas el 2026-11-26:
 * - No aparece en la tabla MIVAU (aunque INE 2025 = 27.650): sin precio.
 * - Plusvalía: Ordenanza (BOCM nº 232, 29-09-2022): tipo 20 %; coeficientes
 *   del art. 107.4 y sus actualizaciones legales (art. 8.4); bonificación
 *   herencias vivienda habitual 78/30/18 % según valor catastral del suelo
 *   (≤60.000 / ≤120.000 / >120.000 €), convivencia 2 años, no transmitir en
 *   4 años (art. 6); declaración y liquidación municipal (art. 13).
 * - Población INE 1-1-2025: 27.650.
 * - Contexto: buses 211/212/213 a Canillejas por Barajas, 215 a Torrejón,
 *   N204; urbanizaciones Altos del Jarama-Miramadrid y Picón de Cura-Los
 *   Berrocales (CRTM); M-111 (Barajas-Fuente el Saz), M-113 a Daganzo;
 *   centro de salud y uno nuevo anunciado (2024).
 */
export const paracuellosDeJarama: MunicipioSEO = {
  slug: "paracuellos-de-jarama",
  nombre: "Paracuellos de Jarama",
  provincia: "Madrid",
  publicado: false,
  revisado: "2026-11-26",

  seoTitulo: "Vender piso en Paracuellos de Jarama | Rehobot",
  seoDescripcion:
    "Cómo vender tu piso o chalet en Paracuellos de Jarama (Miramadrid, Altos del Jarama…): plusvalía municipal al 20 %, bonificación en herencias y cómo fijar el precio.",

  respuestaDirecta:
    "Paracuellos de Jarama tiene unos 27.700 habitantes y ha crecido mucho con urbanizaciones como Miramadrid y Altos del Jarama, a un paso de Barajas. El Ministerio no publica un valor tasado propio para el municipio, así que el precio de tu vivienda se fija con ventas comparables reales de tu misma zona. La plusvalía municipal tiene un tipo del 20 %, de los más bajos del entorno.",

  poblacion: poblacionINE(27650, "Madrid"),

  contexto: [
    {
      titulo: "Pegado a Madrid por Barajas",
      texto:
        "La M-111 une Paracuellos con el distrito de Barajas como prolongación de la Avenida de Logroño. En autobús, las líneas 211, 212 y 213 van a Canillejas pasando por Barajas, la 215 conecta con Torrejón y Ajalvir, y hay nocturno, el N204.",
    },
    {
      titulo: "Barrios muy distintos",
      texto:
        "Junto al casco antiguo están grandes zonas residenciales como Altos del Jarama-Miramadrid y Picón de Cura-Los Berrocales, con mucha vivienda nueva. Un piso en el casco y un chalet en Miramadrid tienen compradores y precios muy diferentes.",
    },
    {
      titulo: "Un municipio que sigue creciendo",
      texto:
        "Con casi 28.000 habitantes (INE, 2025), la Comunidad de Madrid anunció en 2024 un nuevo centro de salud y mejoras en el transporte, como la ampliación de la línea 211. Para muchas familias jóvenes es una alternativa a Madrid capital.",
    },
  ],

  compradores: [
    "Familias jóvenes de Madrid que buscan vivienda nueva o chalet con buena conexión por la M-111 y la M-50.",
    "Personas que trabajan en el aeropuerto de Barajas o en el este de Madrid.",
    "Vecinos de Paracuellos que cambian de vivienda dentro del municipio.",
  ],

  consejos: [
    "Compara solo con ventas de tu misma zona (casco, Miramadrid, Los Berrocales…): mezclarlas lleva a precios equivocados.",
    "Si compites con promociones de obra nueva, destaca lo que ellas no tienen: entrega inmediata, comunidad consolidada, jardín maduro…",
    "Si has heredado, ojo: la bonificación de la plusvalía se pierde si vendes en los cuatro años siguientes al fallecimiento.",
    "Prepara el certificado energético, la nota simple, el IBI y el certificado de la comunidad antes de anunciar.",
  ],

  plusvalia: {
    tipoGravamen: {
      valor: 20,
      periodo: "vigente desde octubre de 2022",
      fuente: "Ayuntamiento de Paracuellos de Jarama (BOCM)",
      url: ORDENANZA,
    },
    coeficientes: `${COEFICIENTES_ESTATALES_AUTOMATICOS} En Paracuellos se presenta declaración en los 30 días hábiles siguientes a la venta y el ayuntamiento emite la liquidación.`,
    bonificacionHerencias:
      "En herencias de la vivienda habitual a hijos, cónyuge o pareja registrada y padres hay una bonificación según el valor catastral del suelo: 78 % si no supera 60.000 €, 30 % hasta 120.000 € y 18 % por encima. Exige haber convivido con el fallecido los dos años anteriores y no vender la vivienda en los cuatro años siguientes. El plazo en herencias es de seis meses, ampliable a un año.",
    ordenanzaUrl: ORDENANZA,
  },

  faqs: [
    {
      pregunta: "¿Cuánto es la plusvalía municipal en Paracuellos de Jarama?",
      respuesta:
        "El tipo de gravamen es del 20 %, con los coeficientes máximos que fija el Estado. Se presenta declaración en 30 días hábiles y el ayuntamiento emite la liquidación. Si vendes con pérdidas, no se paga.",
    },
    {
      pregunta: "He heredado un piso en Paracuellos, ¿puedo venderlo sin perder la bonificación?",
      respuesta:
        "La bonificación por herencia de la vivienda habitual exige no venderla en los cuatro años siguientes al fallecimiento, además de haber convivido con el fallecido dos años. Si vendes antes, la pierdes.",
    },
    {
      pregunta: "¿Cómo se va de Paracuellos a Madrid en transporte público?",
      respuesta:
        "En autobús interurbano: las líneas 211, 212 y 213 llegan a Canillejas, donde está el Metro, pasando por Barajas. Por carretera, la M-111 lleva directamente a Barajas.",
    },
  ],

  vecinos: ["ajalvir", "cobena", "torrejon-de-ardoz", "daganzo"],

  pendiente: ["Revisar con Anderson zonas (casco, Miramadrid, Los Berrocales) y compradores"],
};
