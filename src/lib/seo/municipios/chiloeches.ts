import type { MunicipioSEO } from "./tipos";
import {
  COEFICIENTES_ESTATALES_AUTOMATICOS,
  CONTEXTO_ITP_GUADALAJARA,
  poblacionINE,
} from "./comun";

const ORDENANZA =
  "https://chiloeches.es/wp-content/uploads/ORDENANZA-FISCAL_18-IMPUESTO-SOBRE-EL-INCREMENTO-DEL-VALOR-DE-LOS-TERRENOS-DE-NATURALEZA-URBANA.pdf";

/**
 * Fuentes verificadas el 2026-11-26:
 * - Sin estadística MIVAU: no se publica precio.
 * - Plusvalía: Ordenanza fiscal nº 18 (consolidado; BOP nº 89, 10-05-2022):
 *   tipo 25 % (art. 11); coeficientes estatales automáticos (art. 10.3);
 *   bonificación 60 % herencias a familia directa sin condiciones (art. 7);
 *   autoliquidación, 30 días / 6 meses (art. 14).
 * - Población INE 1-1-2025: 4.117.
 * - Contexto (web municipal): urbanizaciones La Celada, El Mapa y Monte de
 *   los Santos; CEIP José Inglés e IES Peñalba (recibe alumnos de Pozo y
 *   Pioz); consultorio, urgencias en C. S. Manantiales; bus ASTRA
 *   Pozo-Chiloeches-Guadalajara.
 */
export const chiloeches: MunicipioSEO = {
  slug: "chiloeches",
  nombre: "Chiloeches",
  provincia: "Guadalajara",
  objetoVenta: "casa",
  publicado: false,
  revisado: "2026-11-26",

  seoTitulo: "Vender casa en Chiloeches y sus urbanizaciones | Rehobot",
  seoDescripcion:
    "Cómo vender tu casa en Chiloeches (La Celada, El Mapa, Monte de los Santos): plusvalía al 25 %, bonificación del 60 % en herencias y cómo fijar el precio.",

  respuestaDirecta:
    "Chiloeches es un municipio de unos 4.100 habitantes al sur de Guadalajara, con el pueblo y urbanizaciones como La Celada, El Mapa y Monte de los Santos. No hay estadística oficial de precios para un municipio de este tamaño, así que el valor de tu casa se fija con ventas comparables reales de tu misma zona. La plusvalía municipal tiene un tipo del 25 % y en herencias a familia directa se bonifica un 60 % sin más condiciones.",

  poblacion: poblacionINE(4117, "Guadalajara"),

  contexto: [
    {
      titulo: "Pueblo y urbanizaciones",
      texto:
        "Según el ayuntamiento, además del casco, Chiloeches tiene las urbanizaciones de La Celada, El Mapa y Monte de los Santos. Las casas de cada zona tienen parcelas, tipologías y precios distintos.",
    },
    {
      titulo: "Instituto propio",
      texto:
        "Tiene colegio público (José Inglés) y el IES Peñalba, con ESO y Bachillerato, que recibe también alumnos de Pozo de Guadalajara y Pioz. Es un punto a favor para familias con hijos mayores.",
    },
    {
      titulo: "Autobús a Guadalajara",
      texto:
        "La línea ASTRA Pozo-Chiloeches-Guadalajara une el pueblo con la capital. Las urgencias se atienden en el centro de salud Manantiales de Guadalajara.",
    },
    CONTEXTO_ITP_GUADALAJARA,
  ],

  compradores: [
    "Familias de Guadalajara y Alcalá que buscan chalet con parcela y colegio e instituto cerca.",
    "Compradores que teletrabajan o se mueven en coche y buscan espacio.",
  ],

  consejos: [
    "Compara con casas de tu misma urbanización: La Celada, El Mapa, Monte de los Santos y el casco no se valoran igual.",
    "Ten en regla licencias, ampliaciones y piscina: el banco del comprador lo revisará.",
    "Tu comprador pagará un 9 % de ITP (o un tipo reducido si cumple requisitos): tenlo en cuenta al fijar el precio.",
  ],

  plusvalia: {
    tipoGravamen: {
      valor: 25,
      periodo: "vigente en 2026",
      fuente: "Ayuntamiento de Chiloeches",
      url: ORDENANZA,
    },
    coeficientes: `${COEFICIENTES_ESTATALES_AUTOMATICOS} En Chiloeches se paga por autoliquidación en los 30 días hábiles siguientes a la venta.`,
    bonificacionHerencias:
      "En herencias a hijos, cónyuge o padres hay una bonificación del 60 % de la cuota, sin exigir que sea la vivienda habitual ni mantenerla. El plazo es de seis meses, ampliable a un año.",
    ordenanzaUrl: ORDENANZA,
  },

  faqs: [
    {
      pregunta: "¿Cuánto es la plusvalía municipal en Chiloeches?",
      respuesta:
        "El tipo de gravamen es del 25 %, con los coeficientes máximos que fija el Estado. Se paga por autoliquidación en 30 días hábiles.",
    },
    {
      pregunta: "¿Hay bonificación de la plusvalía en herencias en Chiloeches?",
      respuesta:
        "Sí, del 60 % para hijos, cónyuge y padres, sin condiciones de vivienda habitual ni de permanencia, así que puedes vender lo heredado sin perderla.",
    },
  ],

  vecinos: ["pozo-de-guadalajara", "pioz", "guadalajara", "yebes"],

  pendiente: ["Revisar con Anderson las urbanizaciones que trabaja"],
};
