import type { MunicipioSEO } from "./tipos";
import { poblacionINE } from "./comun";

const ORDENANZA = "https://www.bocm.es/boletin/CM_Orden_BOCM/2022/10/26/BOCM-20221026-65.PDF";

/**
 * Fuentes verificadas el 2026-11-26:
 * - Sin estadística MIVAU: no se publica precio.
 * - Plusvalía: Ordenanza (BOCM 26-10-2022): tipo 30 %; tabla propia (valores
 *   RDL 26/2021) con bajada al máximo legal; bonificación 40 % herencias a
 *   familia directa sin condiciones (art. 13); declaración, 30 días / 6 meses.
 * - Población INE 1-1-2025: 429.
 * - Contexto: buses 260 (solo días lectivos), 261, 321; 24 km de Alcalá y
 *   ~50 de Madrid; "el pueblo de los artistas" (Ruta de los Pintores);
 *   consultorio martes y jueves, urgencias en Campo Real; casa de niños;
 *   Camino Juan de Goyeneche a Nuevo Baztán.
 */
export const olmedaDeLasFuentes: MunicipioSEO = {
  slug: "olmeda-de-las-fuentes",
  nombre: "Olmeda de las Fuentes",
  provincia: "Madrid",
  objetoVenta: "casa",
  publicado: true,
  revisado: "2026-11-26",

  seoTitulo: "Vender casa en Olmeda de las Fuentes | Rehobot",
  seoDescripcion:
    "Cómo vender tu casa en Olmeda de las Fuentes, el pueblo de los pintores: plusvalía municipal, bonificación del 40 % en herencias y cómo fijar un precio realista.",

  respuestaDirecta:
    "Olmeda de las Fuentes es uno de los pueblos más pequeños de la zona, con unos 430 habitantes, a 24 km de Alcalá de Henares. Conocido como el pueblo de los pintores, tiene un mercado de vivienda muy reducido y sin estadística oficial de precios, así que el valor de tu casa se fija con ventas comparables reales. La plusvalía municipal tiene un tipo del 30 %, con un 40 % de bonificación en herencias.",

  poblacion: poblacionINE(429, "Madrid"),

  contexto: [
    {
      titulo: "El pueblo de los pintores",
      texto:
        "Según el ayuntamiento, Olmeda es conocida como «el pueblo de los artistas» por los pintores que vivieron y pintaron en ella, y tiene una Ruta de los Pintores. Un camino peatonal la une con Nuevo Baztán.",
    },
    {
      titulo: "Conexiones y servicios",
      texto:
        "Está a 24 km de Alcalá y unos 50 de Madrid. La línea 261 va a Madrid (Avenida de América), la 321 a Arganda y la 260 a Alcalá solo en días lectivos. El consultorio abre martes y jueves, y las urgencias se atienden en Campo Real.",
    },
  ],

  /**
   * Vivienda — verificado el 2026-12-10: INE, Censo de Población y
   * Viviendas 2021, explotación de la Comunidad de Madrid (datos abiertos,
   * «Viviendas familiares convencionales por tipo de vivienda. Municipios»):
   * total 297, principales 148, no principales 149. Datos redondeados a
   * múltiplos de 3 por secreto estadístico.
   */
  vivienda: {
    datos: [
      { etiqueta: "Viviendas familiares", valor: "297" },
      { etiqueta: "Residencia habitual", valor: "50 %" },
      { etiqueta: "Segunda residencia o vacías", valor: "50 %" },
    ],
    texto:
      "La mitad de las viviendas no son residencia habitual: son segundas residencias o casas vacías. Si vendes, destaca lo que hace tu casa cómoda para vivir todo el año.",
    fuente: "INE, Censo de Población y Viviendas 2021 (Comunidad de Madrid)",
    periodo: "1 de enero de 2021",
    url: "https://datos.comunidad.madrid/dataset/censo_2021_viviendas_familiares_por_tipo",
  },

  compradores: [
    "Compradores que buscan una casa de pueblo con encanto y tranquilidad, a menudo como segunda residencia o para teletrabajar.",
    "Familias de Nuevo Baztán, Alcalá o Arganda que buscan un entorno rural.",
  ],

  consejos: [
    "En un pueblo tan pequeño, cada venta cuenta: apoya el precio en ventas reales del entorno, no en medias de portales.",
    "Destaca el encanto de la casa y del pueblo, pero explica también con claridad los servicios y las distancias.",
    "Ten a mano planos, licencias y cualquier reforma legalizada.",
  ],

  plusvalia: {
    tipoGravamen: {
      valor: 30,
      periodo: "vigente desde octubre de 2022",
      fuente: "Ayuntamiento de Olmeda de las Fuentes (BOCM)",
      url: ORDENANZA,
    },
    coeficientes:
      "El ayuntamiento tiene su propia tabla de coeficientes para el método objetivo y, si el máximo legal es más bajo, aplica directamente el máximo legal. Se presenta declaración en los 30 días hábiles siguientes a la venta y el ayuntamiento emite la liquidación.",
    bonificacionHerencias:
      "En herencias a hijos, cónyuge o padres hay una bonificación del 40 % de la cuota, sin exigir que sea la vivienda habitual ni mantenerla. El plazo es de seis meses, ampliable a un año.",
    ordenanzaUrl: ORDENANZA,
  },

  faqs: [
    {
      pregunta: "¿Cuánto es la plusvalía municipal en Olmeda de las Fuentes?",
      respuesta:
        "El tipo de gravamen es del 30 %, con la tabla de coeficientes del ayuntamiento. En herencias a familia directa se bonifica un 40 %.",
    },
    {
      pregunta: "¿Cómo se va de Olmeda de las Fuentes a Madrid?",
      respuesta:
        "En autobús con la línea 261 hasta Avenida de América, o en coche. Hacia Alcalá, la línea 260 funciona solo en días lectivos.",
    },
  ],

  vecinos: ["nuevo-baztan", "pozuelo-del-rey", "pezuela-de-las-torres"],

  pendiente: ["Revisar con Anderson"],
};
