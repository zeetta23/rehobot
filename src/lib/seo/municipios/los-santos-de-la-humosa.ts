import type { MunicipioSEO } from "./tipos";
import { poblacionINE } from "./comun";

const ORDENANZA = "https://www.bocm.es/boletin/CM_Orden_BOCM/2022/05/31/BOCM-20220531-89.PDF";

/**
 * Fuentes verificadas el 2026-11-26:
 * - Sin estadística MIVAU (< 25.000 hab.): no se publica precio.
 * - Plusvalía: Ordenanza (BOCM 31-05-2022, texto íntegro): tipo 26 % (antes
 *   22 %); tabla propia de coeficientes (la de 2022) con tope en el máximo
 *   legal (art. 6); bonificación 50 % en TODAS las herencias, de oficio, sin
 *   requisitos (art. 4.4); declaración y liquidación municipal, 30 días
 *   hábiles / 6 meses herencias (art. 9).
 * - Población INE 1-1-2025: 2.867.
 * - Contexto: autobús 275 a Alcalá; "el municipio más alto del Corredor del
 *   Henares (912 msnm)" según el ayuntamiento; CEIP Los Santos.
 */
export const losSantosDeLaHumosa: MunicipioSEO = {
  slug: "los-santos-de-la-humosa",
  nombre: "Los Santos de la Humosa",
  provincia: "Madrid",
  objetoVenta: "casa",
  publicado: false,
  revisado: "2026-11-26",

  seoTitulo: "Vender casa en Los Santos de la Humosa | Rehobot",
  seoDescripcion:
    "Cómo vender tu casa en Los Santos de la Humosa: plusvalía municipal al 26 %, bonificación automática del 50 % en herencias y cómo fijar un precio con ventas reales.",

  respuestaDirecta:
    "Los Santos de la Humosa es un pueblo de unos 2.900 habitantes a pocos kilómetros de Alcalá de Henares, conectado por la línea de autobús 275. Con tan pocas ventas al año, el valor de tu casa se fija con ventas comparables reales del pueblo y de alrededor, no con medias de portales. Su plusvalía municipal tiene un tipo del 26 % y en todas las herencias se bonifica automáticamente un 50 %.",

  poblacion: poblacionINE(2867, "Madrid"),

  contexto: [
    {
      titulo: "Un pueblo pequeño junto a Alcalá",
      texto:
        "Con menos de 3.000 habitantes (INE, 2025), Los Santos ofrece vida de pueblo a pocos minutos de Alcalá de Henares. La línea de autobús 275 lo une con Alcalá, y el pueblo tiene colegio público propio, el CEIP Los Santos.",
    },
    {
      titulo: "El balcón del Corredor",
      texto:
        "Según el ayuntamiento, es el municipio más alto del Corredor del Henares, a 912 metros, con vistas sobre el valle. Para muchos compradores, las vistas y la tranquilidad son el principal atractivo.",
    },
    {
      titulo: "Pocas ventas, precio con cuidado",
      texto:
        "En un mercado tan pequeño no hay estadística oficial de precios y las medias de los portales se basan en muy pocos anuncios. El precio hay que apoyarlo en ventas reales de Los Santos y de pueblos parecidos de la zona.",
    },
  ],

  compradores: [
    "Familias de Alcalá que buscan casa con más espacio y vistas, a pocos minutos de la ciudad.",
    "Personas que teletrabajan o se mueven en coche y priorizan la tranquilidad.",
  ],

  consejos: [
    "Un precio de salida alto en un pueblo pequeño puede dejar la casa meses en el portal: apóyalo en ventas reales cercanas.",
    "Destaca las vistas, la parcela y los minutos en coche a Alcalá: es lo que busca quien compra aquí.",
    "Ten a mano planos, licencias y cualquier ampliación legalizada: el banco del comprador lo revisará.",
  ],

  plusvalia: {
    tipoGravamen: {
      valor: 26,
      periodo: "vigente desde el 31-5-2022",
      fuente: "Ayuntamiento de Los Santos de la Humosa (BOCM)",
      url: ORDENANZA,
    },
    coeficientes:
      "El ayuntamiento tiene su propia tabla de coeficientes para el método objetivo y, si alguno supera el máximo legal vigente, aplica directamente el máximo. Se presenta declaración en los 30 días hábiles siguientes a la venta y el ayuntamiento emite la liquidación.",
    bonificacionHerencias:
      "En todas las herencias se bonifica el 50 % de la cuota y se aplica de oficio, sin pedirlo: no se exige que sea la vivienda habitual, ni parentesco concreto, ni mantenerla un número de años. El plazo para declarar la herencia es de seis meses, ampliable a un año.",
    ordenanzaUrl: ORDENANZA,
  },

  faqs: [
    {
      pregunta: "¿Cuánto es la plusvalía municipal en Los Santos de la Humosa?",
      respuesta:
        "El tipo de gravamen es del 26 %, aplicado con los coeficientes de la ordenanza municipal. Si vendes por menos de lo que compraste, no se paga.",
    },
    {
      pregunta: "¿Hay bonificación de la plusvalía en herencias en Los Santos de la Humosa?",
      respuesta:
        "Sí, del 50 % en todas las herencias, y el ayuntamiento la aplica de oficio. No hace falta que sea la vivienda habitual ni mantenerla un número de años, así que puedes vender sin perderla.",
    },
    {
      pregunta: "¿Cómo se fija el precio de una casa en Los Santos de la Humosa?",
      respuesta:
        "Comparando con ventas reales recientes del pueblo y de municipios parecidos de la zona, ajustando por metros, parcela, estado y vistas. La valoración es gratuita.",
    },
  ],

  vecinos: ["alcala-de-henares", "villalbilla", "meco", "torres-de-la-alameda"],

  pendiente: ["Revisar con Anderson tipo de vivienda predominante y compradores"],
};
