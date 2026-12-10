import type { MunicipioSEO } from "./tipos";
import { COEFICIENTES_ESTATALES_AUTOMATICOS, poblacionINE, precioMIVAU } from "./comun";
import { MIVAU_FUENTE, MIVAU_PERIODO, MIVAU_URL } from "../precios-mivau";

const ORDENANZA =
  "https://www.ayto-torrejon.es/sites/default/files/05.-ORDENANZA%20FISCAL%20REGULADORA%20DEL%20IMPUESTO%20SOBRE%20EL%20INCREMENTO%20DEL%20VALOR%20DE%20LOS%20TERRENOS%20DE%20NATURALEZA%20URBANA.pdf";

/**
 * Fuentes verificadas el 2026-11-26:
 * - Precio: MIVAU 2T 2026 = 3.042,7 €/m² (428 tasaciones), 2T 2025 = 2.619,4;
 *   hasta 5 años 3.518,7 €/m².
 * - Plusvalía: Ordenanza fiscal nº 5 (consolidado dic. 2023) + modificación
 *   art. 7.3 en BOCM 10-06-2025 (coeficientes estatales vigentes): tipo 30 %
 *   (art. 12); bonificación herencias vivienda habitual 75/50/15 % según
 *   valor catastral del suelo (≤12.000 / ≤20.000 / >20.000 €), mantener 5
 *   años (art. 13); 30 días hábiles / 6 meses herencias (art. 18).
 * - Población INE 1-1-2025: 143.526.
 * - Contexto: Cercanías Torrejón y Soto del Henares (C-2, C-7, C-8), Hospital
 *   Universitario de Torrejón, Base Aérea (Ala 12); sin Metro.
 */
const precio = precioMIVAU("torrejon-de-ardoz");

export const torrejonDeArdoz: MunicipioSEO = {
  slug: "torrejon-de-ardoz",
  nombre: "Torrejón de Ardoz",
  provincia: "Madrid",
  publicado: true,
  revisado: "2026-11-26",

  seoTitulo: "Vender piso en Torrejón de Ardoz: precio y tasación 2026",
  seoDescripcion:
    "Valor medio del m² en Torrejón de Ardoz (3.043 €/m², +16,2 % en un año), plusvalía municipal al 30 % y cómo vender tu piso al precio correcto.",

  respuestaDirecta:
    "En Torrejón de Ardoz el valor tasado medio de la vivienda libre fue de 3.043 €/m² en el segundo trimestre de 2026, un 16,2 % más que un año antes, según el Ministerio de Vivienda. Con dos estaciones de Cercanías, hospital y mucho empleo, tiene compradores todo el año; la clave es un precio que el banco del comprador pueda tasar. La plusvalía municipal tiene un tipo del 30 %, el máximo legal.",

  poblacion: poblacionINE(143526, "Madrid"),
  precio: precio && {
    ...precio,
    complementario: {
      etiqueta: "Viviendas de hasta 5 años",
      valor: 3518.7,
      periodo: MIVAU_PERIODO,
      fuente: MIVAU_FUENTE,
      url: MIVAU_URL,
    },
  },

  contexto: [
    {
      titulo: "Más caro que Alcalá",
      texto:
        "Con 3.043 €/m² de valor tasado medio, Torrejón está por encima de Alcalá de Henares (2.942 €/m²) y por debajo de Coslada (3.299 €/m²). Muchos compradores comparan los tres municipios a la vez: conviene saber dónde encaja tu piso.",
    },
    {
      titulo: "Dos estaciones de Cercanías",
      texto:
        "Torrejón de Ardoz y Soto del Henares tienen parada de las líneas C-2, C-7 y C-8. La estación de Torrejón tiene aparcamiento disuasorio gratuito. No hay Metro: la línea 7 termina en Coslada.",
    },
    {
      titulo: "Hospital, base aérea y empleo",
      texto:
        "El Hospital Universitario de Torrejón, en Soto del Henares, y la Base Aérea de Torrejón, sede del Ala 12, son dos grandes focos de empleo, junto con los polígonos de la A-2. Eso trae compradores que quieren vivir cerca del trabajo.",
    },
    {
      titulo: "Gran ciudad del Corredor",
      texto:
        "Con más de 143.000 habitantes (INE, 2025), es el segundo municipio del Corredor. Hay mucha oferta, así que el precio y la presentación del piso marcan la diferencia.",
    },
  ],

  compradores: [
    "Familias que salen de Madrid capital buscando más metros y Cercanías a la puerta.",
    "Profesionales del hospital, la base aérea y los polígonos de la A-2.",
    "Jóvenes de Torrejón que compran su primera vivienda con hipoteca: para ellos el precio debe encajar con la tasación.",
  ],

  consejos: [
    "Compara tu piso con ventas de tu misma zona: Soto del Henares, el centro o los barrios junto a la A-2 tienen precios muy distintos.",
    "Si el precio pactado supera mucho la tasación, el banco presta menos de lo que el comprador esperaba y la venta se cae en la recta final.",
    "Destaca la distancia a pie a la estación de Cercanías: es de lo primero que mira quien trabaja en Madrid.",
    "Ten preparados el certificado energético, la nota simple, el IBI y el certificado de la comunidad antes de anunciar.",
  ],

  plusvalia: {
    tipoGravamen: {
      valor: 30,
      periodo: "vigente en 2026",
      fuente: "Ayuntamiento de Torrejón de Ardoz",
      url: ORDENANZA,
    },
    coeficientes: `${COEFICIENTES_ESTATALES_AUTOMATICOS} En Torrejón hay que presentar la declaración o autoliquidación en los 30 días hábiles siguientes a la venta.`,
    bonificacionHerencias:
      "En herencias de la vivienda habitual del fallecido a hijos, padres o cónyuge hay una bonificación que depende del valor catastral del suelo: 75 % si no supera 12.000 €, 50 % hasta 20.000 € y 15 % por encima. Exige mantener la vivienda cinco años: si la vendes antes, hay que pagar lo bonificado con intereses en el plazo de un mes. En herencias el plazo es de seis meses, ampliable a un año.",
    ordenanzaUrl: ORDENANZA,
  },

  faqs: [
    {
      pregunta: "¿Cuánto vale el metro cuadrado en Torrejón de Ardoz?",
      respuesta:
        "Según el Ministerio de Vivienda, el valor tasado medio de la vivienda libre en Torrejón fue de 3.043 €/m² en el segundo trimestre de 2026, un 16,2 % más que un año antes. Las viviendas de hasta 5 años se tasaron de media en 3.519 €/m².",
    },
    {
      pregunta: "¿Cuánto se paga de plusvalía municipal en Torrejón?",
      respuesta:
        "El tipo de gravamen es del 30 %, con los coeficientes máximos que fija el Estado. Se puede pagar sobre la ganancia real si es menor, y si vendes con pérdidas no se paga. El plazo es de 30 días hábiles desde la escritura.",
    },
    {
      pregunta: "He heredado un piso en Torrejón, ¿pierdo la bonificación si lo vendo?",
      respuesta:
        "La bonificación por herencia de la vivienda habitual exige mantenerla cinco años. Si la vendes antes, el ayuntamiento reclama lo bonificado más intereses. Ten en cuenta que, salvo valores catastrales del suelo muy bajos, la bonificación es del 15 %.",
    },
    {
      pregunta: "¿Hay Metro en Torrejón de Ardoz?",
      respuesta:
        "No. Torrejón se conecta con Madrid por Cercanías (estaciones de Torrejón de Ardoz y Soto del Henares, líneas C-2, C-7 y C-8) y por autobús. La línea 7 de Metro termina en Coslada.",
    },
  ],

  vecinos: ["alcala-de-henares", "san-fernando-de-henares", "coslada", "loeches", "ajalvir"],

  pendiente: ["Revisar con Anderson «Quién compra» y los consejos (zonas de Torrejón)"],
};
