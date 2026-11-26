import type { MunicipioSEO } from "./tipos";
import { poblacionINE } from "./comun";

const ORDENANZA =
  "https://sede.ayto-meco.es//eAdmin//ValidarDocumento.do?id_Documento=dND0UJxp7l8=&tipo=doc";

/**
 * Fuentes verificadas el 2026-11-26:
 * - Sin estadística MIVAU (< 25.000 hab.): no se publica precio.
 * - Plusvalía: Ordenanza IIVTNU vigente desde 17-06-2022 (sede municipal):
 *   tipo 30 % (art. 10); tabla propia de coeficientes, muy baja en los
 *   primeros años (<1 año 0,02 … 7 años 0,10), años 8-17 = máximos
 *   estatales, tope en el máximo legal (art. 9.3); bonificación 95 % mortis
 *   causa y donaciones a familia directa, si se autoliquida en plazo;
 *   autoliquidación obligatoria 30 días hábiles / 6 meses herencias (art. 13).
 * - Población INE 1-1-2025: 15.922.
 * - Contexto: Cercanías Meco C-2 y C-8 (CRTM); buses 222 Madrid y 250 Alcalá.
 */
export const meco: MunicipioSEO = {
  slug: "meco",
  nombre: "Meco",
  provincia: "Madrid",
  publicado: false,
  revisado: "2026-11-26",

  seoTitulo: "Vender piso en Meco: plusvalía y precio | Rehobot",
  seoDescripcion:
    "Cómo vender tu piso en Meco: plusvalía municipal con coeficientes propios muy bajos si llevas pocos años, bonificación del 95 % en herencias y cómo fijar el precio.",

  respuestaDirecta:
    "Meco es un municipio de casi 16.000 habitantes junto a Alcalá de Henares, con estación de Cercanías en las líneas C-2 y C-8. Al no llegar a 25.000 habitantes no hay estadística oficial de precios propia, así que el valor de tu piso se fija con ventas comparables reales. Su plusvalía municipal tiene un tipo del 30 %, pero con coeficientes propios muy bajos si llevas pocos años en la vivienda.",

  poblacion: poblacionINE(15922, "Madrid"),

  contexto: [
    {
      titulo: "Cercanías en el propio pueblo",
      texto:
        "La estación de Meco está en las líneas C-2 y C-8 de Cercanías, con conexión directa con Alcalá, Torrejón y Madrid. Además, el autobús 222 enlaza con Madrid (Avenida de América) y el 250 con Alcalá de Henares.",
    },
    {
      titulo: "Pegado a Alcalá",
      texto:
        "La M-121 une Meco con Alcalá de Henares en pocos minutos. Muchos compradores que no encuentran lo que buscan en Alcalá por precio amplían la búsqueda a Meco.",
    },
    {
      titulo: "Sin estadística oficial de precios",
      texto:
        "El Ministerio solo publica valores de tasación de municipios de más de 25.000 habitantes. En Meco el precio hay que justificarlo con ventas reales recientes del propio municipio y de las zonas de Alcalá más cercanas.",
    },
  ],

  compradores: [
    "Familias y parejas que buscan en Alcalá de Henares y amplían a Meco por precio, sin renunciar al Cercanías.",
    "Personas que trabajan en Madrid y se mueven en tren por la C-2 o la C-8.",
  ],

  consejos: [
    "No tomes como referencia los precios de Alcalá centro: el comprador compara Meco con las zonas de Alcalá de precio similar.",
    "Si compraste hace pocos años, calcula la plusvalía antes de fijar el precio: en Meco suele ser baja en los primeros años de tenencia.",
    "Destaca la distancia a pie a la estación de Cercanías: es un argumento de venta clave aquí.",
    "Ten preparados el certificado energético, la nota simple, el IBI y el certificado de la comunidad antes de anunciar.",
  ],

  plusvalia: {
    tipoGravamen: {
      valor: 30,
      periodo: "vigente desde el 17-6-2022",
      fuente: "Ayuntamiento de Meco",
      url: ORDENANZA,
    },
    coeficientes:
      "Meco tiene su propia tabla de coeficientes para el método objetivo, muy por debajo de los máximos estatales en los primeros años de tenencia (0,02 si la tienes menos de un año, 0,10 a los siete años). Entre los 8 y los 17 años aplica los máximos estatales, y si algún coeficiente propio superase el máximo legal vigente, se aplica el máximo. En Meco la plusvalía se paga por autoliquidación obligatoria en los 30 días hábiles siguientes a la venta.",
    bonificacionHerencias:
      "En herencias y también en donaciones a hijos, cónyuge o padres hay una bonificación del 95 % de la cuota, que no se limita a la vivienda habitual. La condición es presentar la autoliquidación por iniciativa propia y dentro de plazo (seis meses en herencias, ampliables a un año): si se presenta tarde o tras un requerimiento, se pierde.",
    ordenanzaUrl: ORDENANZA,
  },

  faqs: [
    {
      pregunta: "¿Cuánto se paga de plusvalía al vender un piso en Meco?",
      respuesta:
        "El tipo es del 30 %, pero se aplica sobre una base calculada con coeficientes propios del ayuntamiento, muy bajos si has tenido la vivienda pocos años. También puedes pagar sobre la ganancia real si es menor, y si vendes con pérdidas no se paga.",
    },
    {
      pregunta: "¿Hay bonificación de la plusvalía en herencias en Meco?",
      respuesta:
        "Sí, del 95 % para hijos, cónyuge y padres, tanto en herencias como en donaciones, y no solo para la vivienda habitual. Es imprescindible presentar la autoliquidación dentro de plazo y por iniciativa propia.",
    },
    {
      pregunta: "¿Tiene Meco estación de Cercanías?",
      respuesta:
        "Sí, la estación de Meco está en las líneas C-2 y C-8, con trenes directos a Alcalá de Henares, Torrejón y Madrid.",
    },
  ],

  vecinos: ["alcala-de-henares", "azuqueca-de-henares", "camarma-de-esteruelas", "los-santos-de-la-humosa"],

  pendiente: [
    "Revisar con Anderson «Quién compra» y los consejos",
    "Localizar el BOCM que publicó la ordenanza vigente desde 17-06-2022",
  ],
};
