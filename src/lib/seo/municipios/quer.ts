import type { MunicipioSEO } from "./tipos";
import {
  COEFICIENTES_ESTATALES_AUTOMATICOS,
  CONTEXTO_ITP_GUADALAJARA,
  poblacionINE,
} from "./comun";

const ORDENANZA = "https://boletin.dguadalajara.es/boletin/pdf/pdf2022_1931.pdf";

/**
 * Fuentes verificadas el 2026-11-26:
 * - Sin estadística MIVAU: no se publica precio.
 * - Plusvalía: Ordenanza (BOP nº 112, 10-06-2022): tipo 28 % (art. 11);
 *   coeficientes estatales automáticos (art. 10); bonificación 50 % solo
 *   vivienda habitual a descendientes, con convivencia 2 años, sin otra
 *   vivienda y mantener 5 años (art. 12); autoliquidación 30 días / 6 meses.
 * - Población INE 1-1-2025: 1.080.
 * - Contexto (web municipal): 80 % del término es ZEPA; polígonos I y Vega
 *   del Henares (logística); Plan Astra; consultorio; C.P. Villa de Quer.
 */
export const quer: MunicipioSEO = {
  slug: "quer",
  nombre: "Quer",
  provincia: "Guadalajara",
  objetoVenta: "casa",
  publicado: true,
  revisado: "2026-11-26",

  seoTitulo: "Vender casa en Quer (Guadalajara) | Rehobot",
  seoDescripcion:
    "Cómo vender tu casa en Quer: plusvalía municipal al 28 %, requisitos de la bonificación en herencias y cómo fijar un precio con ventas reales de la zona.",

  respuestaDirecta:
    "Quer es un pueblo de unos 1.100 habitantes entre Alovera y Villanueva de la Torre, rodeado de campo protegido y con polígonos logísticos al lado. En un mercado tan pequeño no hay estadística oficial de precios, así que el valor de tu casa se fija con ventas comparables reales. La plusvalía municipal tiene un tipo del 28 %, y la bonificación por herencia tiene requisitos muy estrictos.",

  poblacion: poblacionINE(1080, "Guadalajara"),

  contexto: [
    {
      titulo: "Campo protegido y logística",
      texto:
        "Según el ayuntamiento, el 80 % del término de Quer es Zona de Especial Protección para las Aves. Al mismo tiempo, en sus polígonos (Polígono I y Vega del Henares) hay empresas logísticas. Tranquilidad con empleo cerca.",
    },
    {
      titulo: "Servicios básicos en el pueblo",
      texto:
        "Tiene consultorio médico, compartido con Alovera, colegio público (C.P. Villa de Quer) y autobús del Plan Astra.",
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
      { etiqueta: "Viviendas en el Catastro", valor: "351" },
      { etiqueta: "Unifamiliares (casas y chalets)", valor: "99 %" },
      { etiqueta: "Construidas desde el año 2000", valor: "83 %" },
      { etiqueta: "Anteriores a 1980", valor: "14 %" },
    ],
    texto:
      "Casi todo el parque son casas unifamiliares recientes: más de ocho de cada diez son de 2000 en adelante. Con tan pocas viviendas hay pocas ventas, así que conviene comparar también con casas parecidas de los pueblos de al lado.",
    fuente: "Dirección General del Catastro",
    periodo: "2019",
    url: "https://www.catastro.hacienda.gob.es/documentos/estadisticas/extenionocupacion/2019/aant_m19.xlsx",
  },

  compradores: [
    "Familias que buscan casa con espacio y entorno natural, cerca de Alovera y Azuqueca.",
    "Trabajadores de los polígonos logísticos de la zona.",
  ],

  consejos: [
    "Con pocas ventas al año, el precio tiene que apoyarse en ventas reales de Quer y de Alovera o Villanueva.",
    "Si has heredado, revisa bien los requisitos de la bonificación antes de vender (ver abajo).",
    "Ten a mano planos, licencias y cualquier ampliación legalizada.",
  ],

  plusvalia: {
    tipoGravamen: {
      valor: 28,
      periodo: "vigente desde junio de 2022",
      fuente: "Ayuntamiento de Quer (BOP Guadalajara)",
      url: ORDENANZA,
    },
    coeficientes: `${COEFICIENTES_ESTATALES_AUTOMATICOS} En Quer se paga por autoliquidación en los 30 días hábiles siguientes a la venta.`,
    bonificacionHerencias:
      "La bonificación en herencias es del 50 % y solo para la vivienda habitual del fallecido heredada por sus descendientes, que deben haber convivido con él los dos años anteriores, no tener otra vivienda y mantenerla cinco años. Si la vendes antes de esos cinco años, hay que devolver lo bonificado con intereses. El plazo en herencias es de seis meses, ampliable a un año.",
    ordenanzaUrl: ORDENANZA,
  },

  faqs: [
    {
      pregunta: "¿Cuánto es la plusvalía municipal en Quer?",
      respuesta:
        "El tipo de gravamen es del 28 %, con los coeficientes máximos que fija el Estado. Se paga por autoliquidación en 30 días hábiles.",
    },
    {
      pregunta: "He heredado una casa en Quer, ¿tengo bonificación si la vendo?",
      respuesta:
        "La bonificación del 50 % exige mantener la vivienda cinco años, además de convivencia previa con el fallecido y no tener otra vivienda. Si la vendes antes, se pierde y hay que devolverla con intereses.",
    },
  ],

  vecinos: ["alovera", "villanueva-de-la-torre", "azuqueca-de-henares", "chiloeches"],

  pendiente: ["Revisar con Anderson; confirmar si hubo cambios en la ordenanza después de 06-2022"],
};
