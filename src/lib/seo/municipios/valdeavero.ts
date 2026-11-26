import type { MunicipioSEO } from "./tipos";
import { poblacionINE } from "./comun";

const ORDENANZA = "https://bocm.es/boletin/CM_Orden_BOCM/2022/06/17/BOCM-20220617-107.PDF";

/**
 * Fuentes verificadas el 2026-11-26:
 * - Sin estadística MIVAU: no se publica precio.
 * - Plusvalía: Ordenanza (BOCM nº 143, 17-06-2022): tipo 16 %; coeficientes
 *   del art. 107.4 (copia la tabla 2022, sin cláusula expresa de
 *   actualización automática); SIN bonificación en herencias (art. 5);
 *   declaración-liquidación pagada al presentarla, 30 días / 6 meses (art. 17).
 * - Población INE 1-1-2025: 1.896.
 * - Contexto: buses 251 (Torrejón-Alcalá), 255 (Camarma-Alcalá), 256 (Madrid
 *   Canillejas por Paracuellos); CEIP Ángel Castro; consultorio (C. S. Meco).
 */
export const valdeavero: MunicipioSEO = {
  slug: "valdeavero",
  nombre: "Valdeavero",
  provincia: "Madrid",
  objetoVenta: "casa",
  publicado: false,
  revisado: "2026-11-26",

  seoTitulo: "Vender casa en Valdeavero: plusvalía y precio | Rehobot",
  seoDescripcion:
    "Cómo vender tu casa en Valdeavero: plusvalía municipal de solo el 16 %, sin bonificación en herencias, conexiones con Alcalá y Madrid y cómo fijar el precio.",

  respuestaDirecta:
    "Valdeavero es un pueblo de unos 1.900 habitantes entre Camarma de Esteruelas y Fresno de Torote, con autobús a Alcalá, Torrejón y Madrid. En un mercado tan pequeño no hay estadística oficial de precios, así que el valor de tu casa se fija con ventas comparables reales. Su plusvalía municipal es de las más bajas de la zona, con un tipo del 16 %, aunque no hay bonificación en herencias.",

  poblacion: poblacionINE(1896, "Madrid"),

  contexto: [
    {
      titulo: "Tres líneas de autobús",
      texto:
        "La línea 255 une Valdeavero con Camarma y Alcalá de Henares; la 251 con Torrejón, Daganzo y Alcalá, y la 256 llega a Madrid (Canillejas) pasando por Paracuellos y Barajas.",
    },
    {
      titulo: "Servicios de pueblo",
      texto:
        "Tiene colegio público (CEIP Ángel Castro) y consultorio médico, que depende del centro de salud de Meco.",
    },
  ],

  compradores: [
    "Familias de Alcalá, Camarma o Torrejón que buscan casa con espacio a un precio más bajo.",
    "Compradores que se mueven en coche y priorizan la tranquilidad.",
  ],

  consejos: [
    "Con pocas ventas al año, el precio tiene que apoyarse en ventas reales de Valdeavero y pueblos cercanos.",
    "Si has heredado, recuerda que aquí no hay bonificación de la plusvalía en herencias, aunque el tipo es bajo.",
    "Ten a mano planos, licencias y cualquier ampliación legalizada.",
  ],

  plusvalia: {
    tipoGravamen: {
      valor: 16,
      periodo: "vigente desde junio de 2022",
      fuente: "Ayuntamiento de Valdeavero (BOCM)",
      url: ORDENANZA,
    },
    coeficientes:
      "Se aplican los coeficientes del artículo 107.4 de la Ley de Haciendas Locales, es decir, los que fija el Estado. Se presenta la declaración-liquidación en el impreso del ayuntamiento y se paga al presentarla, en los 30 días hábiles siguientes a la venta.",
    bonificacionHerencias:
      "La ordenanza de Valdeavero no recoge bonificación para herencias: los herederos pagan la plusvalía completa, eso sí, con un tipo bajo del 16 %. El plazo es de seis meses desde el fallecimiento, ampliable a un año.",
    ordenanzaUrl: ORDENANZA,
  },

  faqs: [
    {
      pregunta: "¿Cuánto es la plusvalía municipal en Valdeavero?",
      respuesta:
        "El tipo de gravamen es del 16 %, de los más bajos de la zona. Se paga al presentar la declaración-liquidación en 30 días hábiles. Si vendes con pérdidas, no se paga.",
    },
    {
      pregunta: "¿Hay bonificación de la plusvalía en herencias en Valdeavero?",
      respuesta:
        "No. La ordenanza solo recoge las exenciones generales, así que los herederos pagan la plusvalía completa.",
    },
  ],

  vecinos: ["camarma-de-esteruelas", "fresno-de-torote", "daganzo", "torrejon-del-rey"],

  pendiente: ["Revisar con Anderson"],
};
