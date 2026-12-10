import type { MunicipioSEO } from "./tipos";
import {
  COEFICIENTES_ESTATALES_AUTOMATICOS,
  CONTEXTO_ITP_GUADALAJARA,
  poblacionINE,
} from "./comun";

const ORDENANZA =
  "https://cabanillasdelcampo.sedelectronica.es/preview-document/569d73eb-34f4-41a1-94d5-00b6f8f3ffc3";

/**
 * Fuentes verificadas el 2026-11-26:
 * - Sin estadística MIVAU: no se publica precio.
 * - Plusvalía: texto consolidado (sede, vigente desde 12-04-2022; anexo de
 *   no sujeción BOP 18-11-2025): tipo 30 % (art. 15); coeficientes máximos
 *   estatales automáticos (art. 14); bonificación 95 % herencias a familia
 *   directa SIN condiciones, a solicitar en la autoliquidación; autoliquidación
 *   30 días hábiles / 6 meses (arts. 19-20).
 * - Población INE 1-1-2025: 11.572.
 * - Contexto: polígonos Cantos Blancos, La Quinta/R2, SI-20/21; sin estación
 *   (Cercanías en Guadalajara); autobuses Plan Astra a Guadalajara.
 */
export const cabanillasDelCampo: MunicipioSEO = {
  slug: "cabanillas-del-campo",
  nombre: "Cabanillas del Campo",
  provincia: "Guadalajara",
  publicado: true,
  revisado: "2026-11-26",

  seoTitulo: "Vender piso en Cabanillas del Campo: precio y tasación",
  seoDescripcion:
    "Cómo vender tu vivienda en Cabanillas del Campo: plusvalía al 30 % con bonificación del 95 % en herencias sin condiciones, conexiones con Guadalajara y cómo fijar el precio.",

  respuestaDirecta:
    "Cabanillas del Campo es un municipio de unos 11.600 habitantes pegado a Guadalajara, con grandes polígonos industriales junto a la A-2. No hay estadística oficial de precios propia, así que el valor de tu vivienda se fija con ventas comparables reales. La plusvalía municipal tiene un tipo del 30 %, pero en herencias a familia directa se bonifica un 95 % sin más condiciones.",

  poblacion: poblacionINE(11572, "Guadalajara"),

  contexto: [
    {
      titulo: "Gran polo industrial",
      texto:
        "En Cabanillas están los polígonos de Cantos Blancos, junto a la A-2, el parque industrial La Quinta, con enlace a la R-2, y nuevos sectores industriales. Es una de las mayores zonas de empleo del Corredor guadalajareño.",
    },
    {
      titulo: "Unido a Guadalajara por autobús",
      texto:
        "No tiene estación de tren. Las líneas del Plan Astra conectan con Guadalajara, incluida una exprés, y con la estación de Cercanías de Guadalajara; hay también una línea circular por los polígonos.",
    },
    {
      titulo: "Servicios para familias",
      texto:
        "Tiene tres colegios públicos (San Blas, Los Olivos y La Senda) y el IES Ana María Matute.",
    },
    CONTEXTO_ITP_GUADALAJARA,
  ],

  compradores: [
    "Familias que trabajan en Guadalajara o en los polígonos del propio municipio.",
    "Compradores de Guadalajara capital que buscan más espacio a pocos minutos.",
  ],

  consejos: [
    "Compara con ventas reales de Cabanillas y de los barrios de Guadalajara más cercanos.",
    "Tu comprador pagará un 9 % de ITP (o un tipo reducido si cumple requisitos): tenlo en cuenta al fijar el precio.",
    "Destaca la parada de autobús y los minutos a Guadalajara y a la A-2.",
    "Prepara el certificado energético, la nota simple, el IBI y el certificado de la comunidad antes de anunciar.",
  ],

  plusvalia: {
    tipoGravamen: {
      valor: 30,
      periodo: "vigente en 2026",
      fuente: "Ayuntamiento de Cabanillas del Campo",
      url: ORDENANZA,
    },
    coeficientes: `${COEFICIENTES_ESTATALES_AUTOMATICOS} En Cabanillas se paga por autoliquidación en los 30 días hábiles siguientes a la venta.`,
    bonificacionHerencias:
      "En herencias a hijos, cónyuge o padres hay una bonificación del 95 % de la cuota, sin exigir que sea la vivienda habitual ni mantenerla: solo hay que pedirla expresamente en la autoliquidación, dentro del plazo de seis meses (ampliable a un año).",
    ordenanzaUrl: ORDENANZA,
  },

  faqs: [
    {
      pregunta: "¿Cuánto es la plusvalía municipal en Cabanillas del Campo?",
      respuesta:
        "El tipo de gravamen es del 30 %, con los coeficientes máximos que fija el Estado. Se paga por autoliquidación en 30 días hábiles, y si vendes con pérdidas no se paga.",
    },
    {
      pregunta: "¿Hay bonificación de la plusvalía en herencias en Cabanillas?",
      respuesta:
        "Sí, del 95 % para hijos, cónyuge y padres, sin condiciones de vivienda habitual ni de permanencia. Basta con pedirla en la autoliquidación dentro de plazo.",
    },
  ],

  vecinos: ["guadalajara", "alovera", "marchamalo", "azuqueca-de-henares"],

  pendiente: ["Revisar con Anderson «Quién compra» y los consejos"],
};
