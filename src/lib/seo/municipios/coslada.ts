import type { MunicipioSEO } from "./tipos";
import { poblacionINE, precioMIVAU } from "./comun";

const ORDENANZAS_2025 =
  "https://coslada.es/hacienda-y-contratacion/wp-content/uploads/sites/10/2025/01/ORDENANZAS-FISCALES-2025.pdf";

/**
 * Fuentes verificadas el 2026-11-26:
 * - Precio: MIVAU 2T 2026 = 3.299,3 €/m² (229 tasaciones), 2T 2025 = 2.831,0.
 * - Plusvalía: Ordenanza XIII (textos fiscales 2025; sin cambios en 2026):
 *   tipo 13,35 % desde 11-02-2022; tabla propia de coeficientes (BOCM
 *   18-12-2023) con cláusula de aplicar el máximo legal si es menor (art.
 *   6.4); bonificación 95 % herencias si es residencia habitual de algún
 *   heredero, suelo catastral < 108.200 € (art. 7.4); declaración 30 días
 *   hábiles / 6 meses herencias (art. 9).
 * - Población INE 1-1-2025: 80.512.
 * - Contexto: Cercanías Coslada (C-2/C-7/C-8) con intercambio a Metro L7;
 *   Hospital Universitario del Henares; Puerto Seco / Centro de Transportes.
 */
export const coslada: MunicipioSEO = {
  slug: "coslada",
  nombre: "Coslada",
  provincia: "Madrid",
  publicado: false,
  revisado: "2026-11-26",

  seoTitulo: "Vender piso en Coslada: precio 2026 y plusvalía | Rehobot",
  seoDescripcion:
    "Valor medio del m² en Coslada (3.299 €/m², +16,5 % en un año), plusvalía municipal de solo el 13,35 % y cómo vender tu piso al mejor precio.",

  respuestaDirecta:
    "En Coslada el valor tasado medio de la vivienda libre fue de 3.299 €/m² en el segundo trimestre de 2026, un 16,5 % más que un año antes, según el Ministerio de Vivienda: el más alto de los grandes municipios del Corredor. Con Metro, Cercanías y hospital, los pisos bien presentados se venden con facilidad si el precio es realista. Además, su plusvalía municipal es de las más bajas de la zona, con un tipo del 13,35 %.",

  poblacion: poblacionINE(80512, "Madrid"),
  precio: precioMIVAU("coslada"),

  contexto: [
    {
      titulo: "El precio más alto de los grandes municipios",
      texto:
        "Con 3.299 €/m² de valor tasado medio, Coslada supera a Torrejón (3.043 €/m²) y Alcalá (2.942 €/m²). Su cercanía a Madrid y el Metro hacen que muchos compradores la vean casi como un barrio más de la capital.",
    },
    {
      titulo: "Metro y Cercanías",
      texto:
        "La línea 7 de Metro (MetroEste) tiene estaciones en Barrio del Puerto, Coslada Central y La Rambla, y en Coslada Central se cambia a Cercanías (C-2, C-7 y C-8). Es una ventaja que pocos municipios del Corredor tienen.",
    },
    {
      titulo: "Hospital y empleo logístico",
      texto:
        "El Hospital Universitario del Henares está en Coslada y da servicio también a San Fernando, Mejorada, Velilla y Loeches. El Puerto Seco y el antiguo Centro de Transportes hacen de Coslada un gran nudo logístico con mucho empleo.",
    },
  ],

  compradores: [
    "Parejas y familias que trabajan en Madrid y quieren Metro sin pagar precios de la capital.",
    "Trabajadores del hospital, el aeropuerto y la zona logística.",
    "Hijos de vecinos de Coslada que buscan su primera vivienda cerca de la familia.",
  ],

  consejos: [
    "Aunque Coslada sea cara para el Corredor, el comprador la compara con barrios del este de Madrid: el precio tiene que aguantar esa comparación.",
    "Si el precio pactado supera mucho la tasación, el comprador no conseguirá la hipoteca que espera.",
    "Destaca la distancia a pie al Metro o a Cercanías: es el principal argumento de venta en Coslada.",
    "Ten preparados el certificado energético, la nota simple, el IBI y el certificado de la comunidad antes de anunciar.",
  ],

  plusvalia: {
    tipoGravamen: {
      valor: 13.35,
      periodo: "vigente desde el 11-2-2022",
      fuente: "Ayuntamiento de Coslada",
      url: ORDENANZAS_2025,
    },
    coeficientes:
      "Coslada tiene un tipo muy por debajo del máximo legal (30 %) y su propia tabla de coeficientes para el método objetivo. Si una ley fija un coeficiente máximo más bajo que el de la tabla municipal, se aplica directamente el de la ley. Se presenta declaración en los 30 días hábiles siguientes a la venta y el ayuntamiento emite la liquidación.",
    bonificacionHerencias:
      "En herencias a hijos, cónyuge o padres hay una bonificación del 95 % para una vivienda (con su garaje) que sea la residencia habitual, según el padrón, de al menos uno de los herederos, siempre que el valor catastral del suelo sea inferior a 108.200 €. No exige mantener la vivienda, así que no se pierde si la vendes. El plazo en herencias es de seis meses, ampliable a un año.",
    ordenanzaUrl: ORDENANZAS_2025,
  },

  faqs: [
    {
      pregunta: "¿Cuánto vale el metro cuadrado en Coslada?",
      respuesta:
        "Según el Ministerio de Vivienda, el valor tasado medio de la vivienda libre en Coslada fue de 3.299 €/m² en el segundo trimestre de 2026, un 16,5 % más que un año antes. Es el más alto de los grandes municipios del Corredor del Henares.",
    },
    {
      pregunta: "¿Cuánto es la plusvalía municipal en Coslada?",
      respuesta:
        "El tipo de gravamen es del 13,35 %, muy por debajo del 30 % de municipios como Torrejón o San Fernando. Se aplica con la tabla de coeficientes del ayuntamiento, y si vendes con pérdidas no se paga.",
    },
    {
      pregunta: "¿Hay bonificación de la plusvalía en herencias en Coslada?",
      respuesta:
        "Sí, del 95 % para hijos, cónyuge y padres, en una vivienda que sea la residencia habitual de alguno de los herederos y con valor catastral del suelo inferior a 108.200 €. No obliga a mantener la vivienda un número de años.",
    },
  ],

  vecinos: ["san-fernando-de-henares", "torrejon-de-ardoz", "mejorada-del-campo", "velilla-de-san-antonio"],

  pendiente: ["Revisar con Anderson «Quién compra» y los consejos"],
};
