import type { MunicipioSEO } from "./tipos";
import { COEFICIENTES_ESTATALES_AUTOMATICOS, poblacionINE } from "./comun";

const ORDENANZAS_2026 =
  "https://www.ayto-daganzo.org/media/8742/ordenanzas-fiscales-actuales-desde-julio-2026.pdf";
const BOCM_BONIFICACION =
  "https://www.bocm.es/boletin/CM_Orden_BOCM/2025/12/19/BOCM-20251219-74.PDF";

/**
 * Fuentes verificadas el 2026-11-26:
 * - Sin estadística MIVAU (< 25.000 hab.): no se publica precio.
 * - Plusvalía: Ordenanza F-4 (texto consolidado municipal "desde julio 2026"):
 *   tipo 30 % (art. 16); coeficientes máximos estatales (art. 11.2);
 *   bonificación 75 % herencias a familia directa, sin requisitos de vivienda
 *   habitual ni permanencia (art. 6.2, BOCM 19-12-2025; antes 25 % y 50 %);
 *   declaración, 30 días hábiles / 6 meses (art. 17).
 *   OJO: modificación provisional de la F-4 (Pleno 23-09-2026, BOCM
 *   09-10-2026) en información pública: revisar si cambia algo.
 * - Población INE 1-1-2025: 10.764.
 * - Contexto: buses 251, 252, 254, 256 (Madrid-Canillejas), N204; accesos por
 *   N-I, R-2 (salida Daganzo-Ajalvir), A-2; polígonos El Globo y Gitesa.
 */
export const daganzo: MunicipioSEO = {
  slug: "daganzo",
  nombre: "Daganzo de Arriba",
  provincia: "Madrid",
  publicado: false,
  revisado: "2026-11-26",

  seoTitulo: "Vender piso o casa en Daganzo de Arriba | Rehobot",
  seoDescripcion:
    "Cómo vender tu vivienda en Daganzo de Arriba: plusvalía municipal al 30 % con bonificación del 75 % en herencias, conexiones con Madrid y Torrejón y cómo fijar el precio.",

  respuestaDirecta:
    "Daganzo de Arriba es un municipio de unos 10.800 habitantes al norte de Torrejón y Alcalá, con autobús directo a Madrid (Canillejas). No hay estadística oficial de precios para municipios de este tamaño, así que el valor de tu vivienda se fija con ventas comparables reales. La plusvalía municipal tiene un tipo del 30 %, pero en herencias a familia directa se bonifica un 75 % sin más requisitos.",

  poblacion: poblacionINE(10764, "Madrid"),

  contexto: [
    {
      titulo: "Autobús directo a Madrid",
      texto:
        "No tiene tren, pero la línea 256 va a Madrid (Canillejas, con Metro línea 5) y hay nocturno, el N204. Las líneas 251 y 252 lo conectan con Torrejón y Alcalá, y la 254 con Alcalá.",
    },
    {
      titulo: "Tres accesos por carretera",
      texto:
        "Según el ayuntamiento, se llega por la N-I (M-106 y M-100), por la R-2 (salida Daganzo-Ajalvir) o por la A-2 (M-100 o M-118). Para quien trabaja en el norte de Madrid o en el Corredor, está bien situado.",
    },
    {
      titulo: "Empleo y colegios en el pueblo",
      texto:
        "Tiene polígonos industriales propios, como El Globo y Gitesa, y colegios e instituto públicos (CEIPSO Ángel Berzal, CEIPSO Salvador de Madariaga e IES Miguel de Cervantes).",
    },
  ],

  compradores: [
    "Familias de Torrejón, Alcalá y el noreste de Madrid que buscan más espacio con colegios en el propio pueblo.",
    "Personas que trabajan en los polígonos de Daganzo, Ajalvir o Torrejón.",
  ],

  consejos: [
    "Apoya el precio en ventas reales de Daganzo y de pueblos parecidos como Ajalvir, no en precios de Torrejón.",
    "Indica en el anuncio la parada de autobús más cercana y el tiempo en coche a la R-2 y a la A-2.",
    "Si has heredado la vivienda, la bonificación del 75 % no obliga a mantenerla: puedes vender sin perderla.",
    "Prepara el certificado energético, la nota simple y el último recibo del IBI antes de anunciar.",
  ],

  plusvalia: {
    tipoGravamen: {
      valor: 30,
      periodo: "vigente en 2026",
      fuente: "Ayuntamiento de Daganzo de Arriba",
      url: ORDENANZAS_2026,
    },
    coeficientes: `${COEFICIENTES_ESTATALES_AUTOMATICOS} En Daganzo se presenta declaración en los 30 días hábiles siguientes a la venta y el ayuntamiento emite la liquidación.`,
    bonificacionHerencias:
      "Desde finales de 2025, las herencias a hijos, cónyuge y padres tienen una bonificación del 75 % de la cuota. No se exige que sea la vivienda habitual ni mantenerla un número de años. El plazo para declarar es de seis meses, ampliable a un año si se pide dentro de ese plazo.",
    ordenanzaUrl: BOCM_BONIFICACION,
  },

  faqs: [
    {
      pregunta: "¿Cuánto es la plusvalía municipal en Daganzo?",
      respuesta:
        "El tipo de gravamen es del 30 %, con los coeficientes máximos que fija el Estado. Si vendes con pérdidas, no se paga.",
    },
    {
      pregunta: "¿Hay bonificación de la plusvalía en herencias en Daganzo?",
      respuesta:
        "Sí, del 75 % para hijos, cónyuge y padres, desde finales de 2025. No hace falta que sea la vivienda habitual ni mantenerla un tiempo, así que puedes venderla sin perder la bonificación.",
    },
    {
      pregunta: "¿Cómo se va de Daganzo a Madrid?",
      respuesta:
        "En autobús con la línea 256 hasta Canillejas, donde está el Metro, o en coche por la R-2 o la N-I. Las líneas 251 y 252 conectan con Torrejón y Alcalá.",
    },
  ],

  vecinos: ["ajalvir", "camarma-de-esteruelas", "torrejon-de-ardoz", "alcala-de-henares"],

  pendiente: [
    "Revisar la modificación de la ordenanza F-4 aprobada provisionalmente el 23-09-2026 (BOCM 09-10-2026)",
    "Revisar con Anderson tipo de vivienda y compradores",
  ],
};
