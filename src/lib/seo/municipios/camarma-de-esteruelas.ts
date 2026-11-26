import type { MunicipioSEO } from "./tipos";
import { COEFICIENTES_ESTATALES_AUTOMATICOS, poblacionINE } from "./comun";

const ORDENANZA = "https://www.camarmadeesteruelas.es/media/2035/2022-iivtnu.pdf";
const BOCM_TIPO = "https://www.bocm.es/boletin/CM_Orden_BOCM/2021/01/15/BOCM-20210115-38.PDF";

/**
 * Fuentes verificadas el 2026-11-26:
 * - Sin estadística MIVAU (< 25.000 hab.): no se publica precio.
 * - Plusvalía: tipo 19 % desde BOCM 15-01-2021 (antes 16 %); coeficientes
 *   máximos estatales automáticos (art. 7.4, BOCM 10-06-2022); SIN
 *   bonificación en herencias (solo fusiones/escisiones, art. 14);
 *   autoliquidación electrónica 30 días hábiles / 6 meses (art. 17, BOCM
 *   10-06-2025).
 * - Población INE 1-1-2025: 8.331.
 * - Contexto: buses 251 y 255 (Alcalá, Torrejón); 6 km de Alcalá; 39 km de
 *   Madrid por A-2 (salida 28 + M-119) o R-2 (salida Meco + M-116).
 */
export const camarmaDeEsteruelas: MunicipioSEO = {
  slug: "camarma-de-esteruelas",
  nombre: "Camarma de Esteruelas",
  provincia: "Madrid",
  publicado: false,
  revisado: "2026-11-26",

  seoTitulo: "Vender piso o casa en Camarma de Esteruelas | Rehobot",
  seoDescripcion:
    "Cómo vender tu vivienda en Camarma de Esteruelas: plusvalía municipal de solo el 19 %, conexiones con Alcalá y Torrejón y cómo fijar un precio realista.",

  respuestaDirecta:
    "Camarma de Esteruelas es un municipio de unos 8.300 habitantes a 6 km de Alcalá de Henares, comunicado por autobús con Alcalá y Torrejón. Al no llegar a 25.000 habitantes no hay estadística oficial de precios, así que el valor de tu vivienda se fija con ventas comparables reales. Su plusvalía municipal es de las más bajas de la zona, con un tipo del 19 %.",

  poblacion: poblacionINE(8331, "Madrid"),

  contexto: [
    {
      titulo: "A 6 km de Alcalá",
      texto:
        "Según el ayuntamiento, Camarma está a 6 km de Alcalá de Henares por la M-119 y a 39 km de Madrid por la A-2 (salida 28) o la R-2 (salida de Meco y M-116).",
    },
    {
      titulo: "Autobús a Alcalá y Torrejón",
      texto:
        "No tiene tren. La línea 255 la une con Alcalá de Henares y la 251 con Torrejón de Ardoz y Alcalá. La estación de Cercanías más cercana es la de Meco.",
    },
    {
      titulo: "Colegios propios",
      texto:
        "Tiene el CEIPSO Federico García Lorca, con infantil, primaria y secundaria, y el colegio Santo Tomás de Aquino, algo que valoran mucho las familias que se mudan.",
    },
  ],

  compradores: [
    "Familias de Alcalá y Torrejón que buscan más espacio a un precio menor, con colegio en el propio pueblo.",
    "Compradores que se mueven en coche por la A-2 o la R-2.",
  ],

  consejos: [
    "Apoya el precio en ventas reales de Camarma y de pueblos parecidos, no en precios de Alcalá.",
    "Indica en el anuncio los minutos en coche a Alcalá y a la A-2, y la cercanía a los colegios.",
    "Si has heredado la vivienda, ten en cuenta que en Camarma no hay bonificación de la plusvalía en herencias, aunque el tipo es bajo.",
    "Prepara el certificado energético, la nota simple y el último recibo del IBI antes de anunciar.",
  ],

  plusvalia: {
    tipoGravamen: {
      valor: 19,
      periodo: "vigente desde enero de 2021",
      fuente: "Ayuntamiento de Camarma de Esteruelas (BOCM)",
      url: BOCM_TIPO,
    },
    coeficientes: `${COEFICIENTES_ESTATALES_AUTOMATICOS} En Camarma se paga por autoliquidación electrónica en los 30 días hábiles siguientes a la venta.`,
    bonificacionHerencias:
      "La ordenanza de Camarma no recoge bonificación para herencias. Los herederos tienen seis meses desde el fallecimiento para presentar la autoliquidación, ampliables a un año si lo piden dentro de ese plazo.",
    ordenanzaUrl: ORDENANZA,
  },

  faqs: [
    {
      pregunta: "¿Cuánto es la plusvalía municipal en Camarma de Esteruelas?",
      respuesta:
        "El tipo de gravamen es del 19 %, de los más bajos del Corredor, con los coeficientes máximos que fija el Estado. Se paga por autoliquidación electrónica en 30 días hábiles. Si vendes con pérdidas, no se paga.",
    },
    {
      pregunta: "¿Hay bonificación de la plusvalía en herencias en Camarma?",
      respuesta:
        "No. La única bonificación de la ordenanza es para fusiones y escisiones de empresas, así que los herederos pagan la plusvalía completa, aunque con un tipo bajo del 19 %.",
    },
    {
      pregunta: "¿Cómo se va de Camarma de Esteruelas a Alcalá?",
      respuesta:
        "En coche por la M-119, a unos 6 km, o en autobús con las líneas 255 y 251. Para el tren, la estación de Cercanías más cercana es la de Meco.",
    },
  ],

  vecinos: ["meco", "alcala-de-henares", "daganzo", "torrejon-de-ardoz"],

  pendiente: [
    "Revisar con Anderson tipo de vivienda predominante (piso/casa) y compradores",
  ],
};
