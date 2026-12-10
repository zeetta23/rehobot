import type { MunicipioSEO } from "./tipos";
import {
  COEFICIENTES_ESTATALES_AUTOMATICOS,
  CONTEXTO_ITP_GUADALAJARA,
  poblacionINE,
} from "./comun";

const ORDENANZA = "https://boletin.dguadalajara.es/boletin/pdf/pdf2022_1050.pdf";

/**
 * Fuentes verificadas el 2026-11-26:
 * - Sin estadística MIVAU: no se publica precio.
 * - Plusvalía: Ordenanza (BOP nº 70, 11-04-2022): tipo 24,9347 % (art. 9);
 *   coeficientes máximos estatales automáticos (art. 7.2); bonificación 60 %
 *   herencias de cualquier inmueble urbano a familia directa, mantener 1 año
 *   (art. 10); autoliquidación 30 días hábiles / 6 meses (art. 13).
 * - Población INE 1-1-2025: 8.714.
 * - Contexto (web municipal): 5 km de Guadalajara, ~50 km de Madrid; Polígono
 *   del Henares a 1 km; Plan Astra L1 Guadalajara, L3 a la estación de Renfe
 *   desde 1-8-2026; Centro de Salud La Campiña.
 */
export const marchamalo: MunicipioSEO = {
  slug: "marchamalo",
  nombre: "Marchamalo",
  provincia: "Guadalajara",
  publicado: true,
  revisado: "2026-11-26",

  seoTitulo: "Vender piso o casa en Marchamalo | Rehobot",
  seoDescripcion:
    "Cómo vender tu vivienda en Marchamalo: plusvalía municipal del 24,9 %, bonificación del 60 % en herencias, conexiones con Guadalajara y cómo fijar el precio.",

  respuestaDirecta:
    "Marchamalo es un municipio de unos 8.700 habitantes a 5 km de Guadalajara, con autobús a la capital y a la estación de tren. No hay estadística oficial de precios propia, así que el valor de tu vivienda se fija con ventas comparables reales. La plusvalía municipal tiene un tipo del 24,9 % y en herencias se bonifica un 60 % si mantienes lo heredado un año.",

  poblacion: poblacionINE(8714, "Guadalajara"),

  contexto: [
    {
      titulo: "A 5 km de Guadalajara",
      texto:
        "Según el ayuntamiento, Marchamalo está a 5 km de Guadalajara y a poco más de 50 de Madrid. La línea 1 del Plan Astra va a Guadalajara cada 30-45 minutos los días laborables, y desde agosto de 2026 la línea 3 llega a la estación de Renfe.",
    },
    {
      titulo: "Polígono del Henares",
      texto:
        "A 1 km del pueblo está el Polígono Industrial del Henares, de unas 190 hectáreas, con acceso por la A-2, la R-2 y la N-320. Mucho empleo a pocos minutos de casa.",
    },
    {
      titulo: "Servicios propios",
      texto:
        "Tiene centro de salud (La Campiña), colegios públicos y el IES Alejo Vera, así que no depende de Guadalajara para el día a día.",
    },
    CONTEXTO_ITP_GUADALAJARA,
  ],

  /**
   * Vivienda — verificado el 2026-12-10: INE, Censo de Población y
   * Viviendas 2021, recogido en la ficha municipal 2025 del Instituto de
   * Estadística de Castilla-La Mancha (apartado 4, «Viviendas según uso»):
   * total 3.528, principales 2921, no principales 607.
   */
  vivienda: {
    datos: [
      { etiqueta: "Viviendas familiares", valor: "3.528" },
      { etiqueta: "Residencia habitual", valor: "83 %" },
      { etiqueta: "Segunda residencia o vacías", valor: "17 %" },
    ],
    texto:
      "Más de ocho de cada diez viviendas son residencia habitual. Es un mercado de primera vivienda: quien compra aquí busca vivir todo el año y se fija en colegios, transporte y servicios.",
    fuente: "INE, Censo de Población y Viviendas 2021 (Junta de Castilla-La Mancha)",
    periodo: "1 de enero de 2021",
    url: "https://estadistica.castillalamancha.es/sites/default/files/fichas_municipales/2025/GUADALAJARA/19171.pdf",
  },

  /**
   * Zonas — verificado el 2026-12-10:
   * - Casco y crecimiento: web municipal, «Expansión urbana»
   *   https://www.marchamalo.com/municipio/sobre-nosotros/expansion-urbana/
   *   https://www.marchamalo.com/municipio/sobre-nosotros/expansion-urbana/expansion-residencial/
   * - Ensanche sur: nota municipal sobre vivienda pública y privada
   *   https://www.marchamalo.com/noticias/marchamalo-da-un-impulso-a-la-construccion-de-vivienda-en-el-municipio-combinando-promociones-publicas-y-privadas/
   *   y Nueva Alcarria (primera piedra, 16-12-2025)
   *   https://nuevaalcarria.com/articulos/hercesa-inicia-una-nueva-promocion-de-viviendas-en-marchamalo-el-lugar-en-el-que-nacio-hace-50-anos
   */
  zonas: [
    {
      titulo: "Casco histórico",
      texto:
        "Los barrios de siempre alrededor de la Plaza Mayor, con la iglesia y el ayuntamiento. A mediados del siglo XX el pueblo creció siguiendo la carretera hacia Guadalajara, hasta el Canal del Henares.",
    },
    {
      titulo: "Ensanche sur (Bulevar de Castilla-La Mancha)",
      texto:
        "La nueva zona de crecimiento del municipio, con promociones de pisos en bloque en construcción y una parcela municipal para vivienda protegida. Es la obra nueva con la que competirá una vivienda usada.",
    },
  ],

  compradores: [
    "Familias que trabajan en Guadalajara o en el Polígono del Henares y buscan más espacio.",
    "Compradores de Guadalajara capital que prefieren un pueblo con servicios a pocos minutos.",
  ],

  consejos: [
    "Compara con ventas reales de Marchamalo y de los barrios de Guadalajara más cercanos.",
    "Si has heredado, no vendas antes de que pase un año: perderías la bonificación del 60 % de la plusvalía.",
    "Tu comprador pagará un 9 % de ITP (o un tipo reducido si cumple requisitos): tenlo en cuenta al fijar el precio.",
    "Prepara el certificado energético, la nota simple y el último IBI antes de anunciar.",
  ],

  plusvalia: {
    tipoGravamen: {
      valor: 24.9347,
      periodo: "vigente en 2026",
      fuente: "Ayuntamiento de Marchamalo (BOP Guadalajara)",
      url: ORDENANZA,
    },
    coeficientes: `${COEFICIENTES_ESTATALES_AUTOMATICOS} En Marchamalo se paga por autoliquidación en los 30 días hábiles siguientes a la venta.`,
    bonificacionHerencias:
      "En herencias a hijos, cónyuge o padres hay una bonificación del 60 % para cualquier inmueble urbano (no solo la vivienda habitual), siempre que se mantenga durante el año siguiente. Si lo vendes antes, hay que devolver lo bonificado con intereses. El plazo en herencias es de seis meses, ampliable a un año.",
    ordenanzaUrl: ORDENANZA,
  },

  faqs: [
    {
      pregunta: "¿Cuánto es la plusvalía municipal en Marchamalo?",
      respuesta:
        "El tipo de gravamen es del 24,9347 %, con los coeficientes máximos que fija el Estado. Se paga por autoliquidación en 30 días hábiles.",
    },
    {
      pregunta: "He heredado un piso en Marchamalo, ¿cuándo puedo venderlo sin perder la bonificación?",
      respuesta:
        "La bonificación del 60 % exige mantener lo heredado durante el año siguiente a la herencia. Pasado ese año, puedes venderlo sin perderla.",
    },
  ],

  vecinos: ["guadalajara", "cabanillas-del-campo", "yunquera-de-henares", "tortola-de-henares"],

  pendiente: ["Revisar con Anderson «Quién compra» y los consejos"],
};
