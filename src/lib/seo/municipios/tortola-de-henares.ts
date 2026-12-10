import type { MunicipioSEO } from "./tipos";
import {
  COEFICIENTES_ESTATALES_AUTOMATICOS,
  CONTEXTO_ITP_GUADALAJARA,
  poblacionINE,
} from "./comun";

const ORDENANZA = "https://boletin.dguadalajara.es/boletin/pdf/pdf2022_1074.pdf";

/**
 * Fuentes verificadas el 2026-11-26:
 * - Sin estadística MIVAU: no se publica precio.
 * - Plusvalía: Ordenanza (BOP nº 71, 12-04-2022): tipo 25 %; coeficientes
 *   estatales automáticos (art. 10.3); bonificación 80 % de oficio en
 *   herencias a familia directa sin condiciones salvo presentar en plazo
 *   (art. 12.1); autoliquidación, 30 días / 6 meses (art. 15).
 * - Población INE 1-1-2025: 1.439.
 * - Contexto (web municipal): ~10 km de Guadalajara; acceso por R-2/N-II
 *   (km 61) y CM-1003 (5 km); colegio público de 2011 con más de 200 plazas;
 *   iglesia mudéjar de la Asunción.
 */
export const tortolaDeHenares: MunicipioSEO = {
  slug: "tortola-de-henares",
  nombre: "Tórtola de Henares",
  provincia: "Guadalajara",
  objetoVenta: "casa",
  publicado: true,
  revisado: "2026-11-26",

  seoTitulo: "Vender casa en Tórtola de Henares | Rehobot",
  seoDescripcion:
    "Cómo vender tu casa en Tórtola de Henares: plusvalía municipal al 25 %, bonificación del 80 % en herencias y cómo fijar un precio realista cerca de Guadalajara.",

  respuestaDirecta:
    "Tórtola de Henares es un pueblo de unos 1.400 habitantes a unos 10 km de Guadalajara, en la campiña del Henares. No hay estadística oficial de precios para un municipio de este tamaño, así que el valor de tu casa se fija con ventas comparables reales. La plusvalía municipal tiene un tipo del 25 % y en herencias a familia directa se bonifica un 80 % de oficio.",

  poblacion: poblacionINE(1439, "Guadalajara"),

  contexto: [
    {
      titulo: "A 10 minutos de Guadalajara",
      texto:
        "Según el ayuntamiento, Tórtola está a unos 10 km de Guadalajara. Desde la confluencia de la R-2 con la N-II (km 61) se llega por la CM-1003 en 5 km.",
    },
    {
      titulo: "Colegio nuevo en el pueblo",
      texto:
        "Tiene un colegio público de primaria inaugurado en 2011, con más de doscientas plazas y pabellón deportivo, algo que valoran mucho las familias jóvenes.",
    },
    CONTEXTO_ITP_GUADALAJARA,
  ],

  /*
   * Vivienda — fuente verificada el 2026-12-10: Dirección General del Catastro,
   * estadística «Viviendas unifamiliares y colectivas por año de antigüedad»
   * (otras estadísticas, año 2019, ámbito municipal, provincia de Guadalajara):
   * https://www.catastro.hacienda.gob.es/documentos/estadisticas/extenionocupacion/2019/aant_m19.xlsx
   * Porcentajes calculados sobre el total de viviendas del municipio en esa
   * tabla. Es la última edición publicada con desglose municipal (el Censo
   * 2021 del INE no estaba accesible el día de la verificación).
   */
  vivienda: {
    datos: [
      { etiqueta: "Viviendas en el Catastro", valor: "736" },
      { etiqueta: "Unifamiliares (casas y chalets)", valor: "97 %" },
      { etiqueta: "Construidas desde el año 2000", valor: "60 %" },
      { etiqueta: "Anteriores a 1980", valor: "23 %" },
    ],
    texto:
      "Casi todas las viviendas son unifamiliares. Seis de cada diez son de 2000 en adelante y algo más de una de cada cinco es anterior a 1980, así que conviene comparar tu casa con otras de su misma época.",
    fuente: "Dirección General del Catastro",
    periodo: "2019",
    url: "https://www.catastro.hacienda.gob.es/documentos/estadisticas/extenionocupacion/2019/aant_m19.xlsx",
  },

  compradores: [
    "Familias jóvenes de Guadalajara que buscan casa con más espacio y colegio en el propio pueblo.",
    "Personas que trabajan en Guadalajara o en los polígonos del Corredor.",
  ],

  consejos: [
    "Apoya el precio en ventas reales de Tórtola y pueblos cercanos como Yunquera o Marchamalo.",
    "Destaca la cercanía a Guadalajara y al colegio.",
    "Tu comprador pagará un 9 % de ITP (o un tipo reducido si cumple requisitos): tenlo en cuenta al fijar el precio.",
  ],

  plusvalia: {
    tipoGravamen: {
      valor: 25,
      periodo: "vigente desde abril de 2022",
      fuente: "Ayuntamiento de Tórtola de Henares (BOP Guadalajara)",
      url: ORDENANZA,
    },
    coeficientes: `${COEFICIENTES_ESTATALES_AUTOMATICOS} En Tórtola se paga por autoliquidación en los 30 días hábiles siguientes a la venta.`,
    bonificacionHerencias:
      "En herencias a hijos, cónyuge o padres hay una bonificación del 80 % que se aplica de oficio, sin exigir que sea la vivienda habitual ni mantenerla. Hay que presentar la autoliquidación por iniciativa propia y dentro de plazo: seis meses, ampliables a un año.",
    ordenanzaUrl: ORDENANZA,
  },

  faqs: [
    {
      pregunta: "¿Cuánto es la plusvalía municipal en Tórtola de Henares?",
      respuesta:
        "El tipo de gravamen es del 25 %, con los coeficientes máximos que fija el Estado. Se paga por autoliquidación en 30 días hábiles.",
    },
    {
      pregunta: "¿Hay bonificación de la plusvalía en herencias en Tórtola?",
      respuesta:
        "Sí, del 80 % para hijos, cónyuge y padres, aplicada de oficio y sin obligación de mantener la vivienda, siempre que se presente la autoliquidación en plazo.",
    },
  ],

  vecinos: ["yunquera-de-henares", "guadalajara", "marchamalo", "trijueque"],

  pendiente: ["Revisar con Anderson"],
};
