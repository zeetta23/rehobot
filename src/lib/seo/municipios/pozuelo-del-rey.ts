import type { MunicipioSEO } from "./tipos";
import { COEFICIENTES_ESTATALES_AUTOMATICOS, poblacionINE } from "./comun";

const ORDENANZA_BASE = "http://cms.pozuelodelrey.es/Ficheros/Documentos/ordfiscalplusvalia.pdf";
const MODIFICACION_2022 = "https://www.bocm.es/boletin/CM_Orden_BOCM/2022/07/06/BOCM-20220706-53.PDF";

/**
 * Fuentes verificadas el 2026-11-26:
 * - Sin estadística MIVAU: no se publica precio.
 * - Plusvalía: ordenanza 2003 (web municipal, vigente desde 1-1-2004) +
 *   modificación arts. 2 y 5 (BOCM 06-07-2022, coeficientes del art. 107.4):
 *   tipo 18 % (art. 6); bonificación herencias vivienda habitual 75 % si
 *   valor catastral del suelo ≤ 10.000 €, 50 % si mayor, sin permanencia
 *   (art. 7); autoliquidación, 30 días / 6 meses (art. 16.3).
 *   OJO: el texto de 2003 cita la Ley 39/1988; no se ha comprobado si hubo
 *   cambios entre 2004 y 2021.
 * - Población INE 1-1-2025: 1.302.
 * - Contexto: buses 261 (Madrid Av. América) y 321 (Arganda); consultorio
 *   martes y jueves, urgencias en Campo Real; casa de niños; colegio de
 *   referencia en Nuevo Baztán; iglesia de Santo Domingo de Silos.
 */
export const pozueloDelRey: MunicipioSEO = {
  slug: "pozuelo-del-rey",
  nombre: "Pozuelo del Rey",
  provincia: "Madrid",
  objetoVenta: "casa",
  publicado: true,
  revisado: "2026-11-26",

  seoTitulo: "Vender casa en Pozuelo del Rey (Madrid) | Rehobot",
  seoDescripcion:
    "Cómo vender tu casa en Pozuelo del Rey: plusvalía municipal de solo el 18 %, bonificación en herencias sin permanencia y cómo fijar un precio realista.",

  respuestaDirecta:
    "Pozuelo del Rey es un pueblo de unos 1.300 habitantes entre Nuevo Baztán y Campo Real, con autobús directo a Madrid. En un mercado tan pequeño no hay estadística oficial de precios, así que el valor de tu casa se fija con ventas comparables reales. Su plusvalía municipal es de las más bajas de la zona, con un tipo del 18 %.",

  poblacion: poblacionINE(1302, "Madrid"),

  contexto: [
    {
      titulo: "Autobús a Madrid y Arganda",
      texto:
        "La línea 261 une Pozuelo del Rey con Madrid (Avenida de América) y la 321 con Arganda y su hospital. El colegio público de referencia está en la vecina Nuevo Baztán.",
    },
    {
      titulo: "Un pueblo pequeño con servicios básicos",
      texto:
        "Tiene casa de niños, centro de lectura y consultorio médico los martes y jueves; las urgencias se atienden en Campo Real. Conserva la iglesia de Santo Domingo de Silos y un ayuntamiento de 1669.",
    },
  ],

  /**
   * Vivienda — verificado el 2026-12-10: INE, Censo de Población y
   * Viviendas 2021, explotación de la Comunidad de Madrid (datos abiertos,
   * «Viviendas familiares convencionales por tipo de vivienda. Municipios»):
   * total 642, principales 468, no principales 174. Datos redondeados a
   * múltiplos de 3 por secreto estadístico.
   */
  vivienda: {
    datos: [
      { etiqueta: "Viviendas familiares", valor: "642" },
      { etiqueta: "Residencia habitual", valor: "73 %" },
      { etiqueta: "Segunda residencia o vacías", valor: "27 %" },
    ],
    texto:
      "Casi tres de cada cuatro viviendas son residencia habitual. Quien compra suele buscar una casa para vivir todo el año, no para el fin de semana.",
    fuente: "INE, Censo de Población y Viviendas 2021 (Comunidad de Madrid)",
    periodo: "1 de enero de 2021",
    url: "https://datos.comunidad.madrid/dataset/censo_2021_viviendas_familiares_por_tipo",
  },

  compradores: [
    "Familias de Arganda, Nuevo Baztán o Madrid que buscan casa de pueblo a buen precio.",
    "Compradores que teletrabajan y priorizan la tranquilidad.",
  ],

  consejos: [
    "Con pocas ventas al año, apoya el precio en ventas reales del pueblo y del entorno de Nuevo Baztán y Campo Real.",
    "Explica en el anuncio los servicios disponibles y los minutos en coche a Arganda y a la A-3.",
    "Ten a mano planos, licencias y cualquier ampliación legalizada.",
  ],

  plusvalia: {
    tipoGravamen: {
      valor: 18,
      periodo: "vigente en 2026",
      fuente: "Ayuntamiento de Pozuelo del Rey",
      url: ORDENANZA_BASE,
    },
    coeficientes: `${COEFICIENTES_ESTATALES_AUTOMATICOS} En Pozuelo del Rey se paga por autoliquidación en los 30 días hábiles siguientes a la venta.`,
    bonificacionHerencias:
      "En herencias de la vivienda habitual del fallecido a cónyuge, hijos o padres hay una bonificación del 75 % si el valor catastral del suelo no supera 10.000 €, y del 50 % si lo supera. No exige mantener la vivienda, así que no se pierde si la vendes. El plazo es de seis meses, ampliable a un año.",
    ordenanzaUrl: MODIFICACION_2022,
  },

  faqs: [
    {
      pregunta: "¿Cuánto es la plusvalía municipal en Pozuelo del Rey?",
      respuesta:
        "El tipo de gravamen es del 18 %, de los más bajos de la zona, con los coeficientes que fija el Estado. Si vendes con pérdidas, no se paga.",
    },
    {
      pregunta: "Si heredo la casa de mis padres en Pozuelo del Rey y la vendo, ¿pierdo la bonificación?",
      respuesta:
        "No. La bonificación del 75 % o del 50 % para la vivienda habitual no exige mantenerla un número de años.",
    },
  ],

  vecinos: ["nuevo-baztan", "olmeda-de-las-fuentes"],

  pendiente: [
    "Comprobar si hubo modificaciones del tipo o la bonificación entre 2004 y 2021 (texto base de 2003)",
    "Revisar con Anderson",
  ],
};
