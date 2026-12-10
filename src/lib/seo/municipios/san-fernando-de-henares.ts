import type { MunicipioSEO } from "./tipos";
import { COEFICIENTES_ESTATALES_AUTOMATICOS, poblacionINE, precioMIVAU } from "./comun";

const ORDENANZA = "https://www.ayto-sanfernando.com/wp-content/uploads/2025/02/18-plus-valia.pdf";

/**
 * Fuentes verificadas el 2026-11-26:
 * - Precio: MIVAU 2T 2026 = 2.928,6 €/m² (102 tasaciones), 2T 2025 = 2.510,8.
 * - Plusvalía: Ordenanza nº 18 (enlazada en "Ordenanzas fiscales 2026"):
 *   tipo 30 %, cuota mínima 50 €; coeficientes estatales vigentes (art. 13.1);
 *   bonificación herencias 80/70/60/50 % según valor catastral del suelo
 *   (32.750 / 65.500 / 99.000 €), causante empadronado ≥1 año, mantener 4
 *   años (art. 15); declaración 30 días hábiles / 6 meses herencias (art. 18).
 * - Población INE 1-1-2025: 39.059.
 * - Contexto: Cercanías San Fernando (C-2/C-7/C-8); Metro L7 (Jarama,
 *   Henares…); hospital de referencia: Hospital del Henares; M-45, N-II.
 */
export const sanFernandoDeHenares: MunicipioSEO = {
  slug: "san-fernando-de-henares",
  nombre: "San Fernando de Henares",
  provincia: "Madrid",
  publicado: true,
  revisado: "2026-11-26",

  seoTitulo: "Vender piso en San Fernando de Henares: precio y tasación",
  seoDescripcion:
    "Valor medio del m² en San Fernando de Henares (2.929 €/m², +16,6 % en un año), plusvalía municipal al 30 % con bonificación en herencias y cómo vender tu piso.",

  respuestaDirecta:
    "En San Fernando de Henares el valor tasado medio de la vivienda libre fue de 2.929 €/m² en el segundo trimestre de 2026, un 16,6 % más que un año antes, según el Ministerio de Vivienda. Con Metro y Cercanías a menos precio que Coslada, atrae a compradores que trabajan en Madrid. La plusvalía municipal tiene un tipo del 30 %, con bonificaciones de hasta el 80 % en herencias.",

  poblacion: poblacionINE(39059, "Madrid"),
  precio: precioMIVAU("san-fernando-de-henares"),

  contexto: [
    {
      titulo: "Metro y Cercanías por menos que Coslada",
      texto:
        "San Fernando tiene estación de Cercanías (C-2, C-7 y C-8) y estaciones de la línea 7 de Metro como Jarama y Henares. Con 2.929 €/m² de valor tasado medio, está unos 370 €/m² por debajo de su vecina Coslada.",
    },
    {
      titulo: "Bien comunicado por carretera",
      texto:
        "La M-45 cruza el municipio de sur a norte, y tiene acceso a la N-II y a carreteras como la M-206 hacia Torrejón. Su hospital de referencia es el Hospital Universitario del Henares, en Coslada.",
    },
    {
      titulo: "Menos oferta que las grandes ciudades",
      texto:
        "Con unos 39.000 habitantes (INE, 2025) y un centenar de tasaciones por trimestre, hay menos pisos a la venta que en Torrejón o Alcalá. Un piso bien presentado y con precio ajustado destaca rápido.",
    },
  ],

  compradores: [
    "Parejas y familias que trabajan en Madrid y buscan Metro a un precio más bajo que en Coslada.",
    "Vecinos de San Fernando que cambian de vivienda sin salir del municipio.",
    "Trabajadores de los polígonos y empresas logísticas del entorno de la M-45 y la N-II.",
  ],

  consejos: [
    "El comprador compara San Fernando con Coslada: si tu precio se acerca demasiado al de Coslada, preferirá irse allí.",
    "Destaca la distancia al Metro o a Cercanías: es el argumento de venta más fuerte.",
    "Si el precio supera mucho la tasación del banco, el comprador no conseguirá la hipoteca que necesita.",
    "Ten preparados el certificado energético, la nota simple, el IBI y el certificado de la comunidad antes de anunciar.",
  ],

  plusvalia: {
    tipoGravamen: {
      valor: 30,
      periodo: "vigente en 2026",
      fuente: "Ayuntamiento de San Fernando de Henares",
      url: ORDENANZA,
    },
    coeficientes: `${COEFICIENTES_ESTATALES_AUTOMATICOS} En San Fernando hay una cuota mínima de 50 €. Se presenta declaración en los 30 días hábiles siguientes a la venta y el ayuntamiento emite la liquidación.`,
    bonificacionHerencias:
      "En herencias de una vivienda (con su garaje y trastero) a hijos, cónyuge o padres hay una bonificación según el valor catastral del suelo: 80 % hasta 32.750 €, 70 % hasta 65.500 €, 60 % hasta 99.000 € y 50 % por encima. El fallecido tenía que estar empadronado en ella al menos un año, y hay que mantenerla cuatro años: si la vendes antes, se pierde. El plazo en herencias es de seis meses, ampliable a un año.",
    ordenanzaUrl: ORDENANZA,
  },

  faqs: [
    {
      pregunta: "¿Cuánto vale el metro cuadrado en San Fernando de Henares?",
      respuesta:
        "Según el Ministerio de Vivienda, el valor tasado medio de la vivienda libre en San Fernando de Henares fue de 2.929 €/m² en el segundo trimestre de 2026, un 16,6 % más que un año antes.",
    },
    {
      pregunta: "¿Cuánto es la plusvalía municipal en San Fernando?",
      respuesta:
        "El tipo de gravamen es del 30 %, con los coeficientes máximos que fija el Estado y una cuota mínima de 50 €. Si vendes con pérdidas no se paga.",
    },
    {
      pregunta: "He heredado un piso en San Fernando de Henares, ¿qué bonificación tengo?",
      respuesta:
        "Entre el 50 % y el 80 % según el valor catastral del suelo, para hijos, cónyuge y padres, si el fallecido estaba empadronado en la vivienda al menos un año. Exige mantenerla cuatro años: si la vendes antes, pierdes la bonificación.",
    },
  ],

  vecinos: ["coslada", "torrejon-de-ardoz", "mejorada-del-campo", "velilla-de-san-antonio"],

  pendiente: ["Revisar con Anderson «Quién compra» y los consejos"],
};
