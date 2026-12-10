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
  publicado: true,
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

  /*
   * Vivienda — Dirección General del Catastro, estadística trimestral urbana
   * 3T 2026 (fichero Urbana_T03_2026, municipio INE 28156; metodología en
   * catastro.hacienda.gob.es/documentos/estadisticas/metodologia_trimestrales.pdf).
   * Verificado el 2026-12-10. "Uso residencial" = columna RESIDENCIAL. Los % de
   * antigüedad son sobre todos los inmuebles urbanos con año de construcción
   * (incluye también garajes, trasteros, locales y naves), sin solares ni
   * registros sin dato.
   */
  vivienda: {
    datos: [
      { etiqueta: "Inmuebles de uso residencial", valor: "953" },
      { etiqueta: "Inmuebles urbanos construidos desde 2000", valor: "52 %" },
      { etiqueta: "Inmuebles urbanos anteriores a 1980", valor: "20 %" },
    ],
    texto:
      "Valdeavero tiene poco más de 950 inmuebles residenciales: el mercado es pequeño y hay pocas ventas comparables. La mitad de los inmuebles es de 2000 en adelante, pero uno de cada cinco es anterior a 1980.",
    fuente: "Dirección General del Catastro",
    periodo: "3T 2026",
    url: "https://www.catastro.hacienda.gob.es/documentos/estadisticas/trimestralesurbana/Urbana_T03_2026.xls",
  },

  /*
   * Zonas — verificado el 2026-12-10:
   * - Plan General de Valdeavero, Avance, Resumen ejecutivo (nov. 2020): tres
   *   enclaves (Casco, Urbanización La Cardosa, Polígono El Frontal); casco con
   *   «ampliaciones unifamiliares al norte y oeste»; La Cardosa pendiente de
   *   «solución de planeamiento definitiva», parcela mínima 1.800 m²
   *   (comunidad.madrid/transparencia/sites/default/files/regulation/documents/
   *   11_resumen_ejecutivo_0.pdf).
   * - Agua de pozos y cuotas: Estatutos de la Entidad de Conservación Finca
   *   «La Cardosa» (BOCM 30-04-2024).
   */
  zonas: [
    {
      titulo: "Casco",
      texto:
        "El pueblo, con el núcleo tradicional y las ampliaciones de viviendas unifamiliares al norte y al oeste. Aquí están el colegio y los servicios.",
    },
    {
      titulo: "La Cardosa",
      texto:
        "Urbanización de parcelas grandes junto a la M-119, separada del pueblo. El agua sale de pozos que gestiona su entidad de conservación y su situación urbanística está pendiente del nuevo Plan General: conviene tener la documentación al día antes de vender.",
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
