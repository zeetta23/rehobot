import type { MunicipioSEO } from "./tipos";
import {
  COEFICIENTES_ESTATALES_AUTOMATICOS,
  CONTEXTO_ITP_GUADALAJARA,
  poblacionINE,
} from "./comun";

const ORDENANZA = "https://boletin.dguadalajara.es/boletin/pdf/pdf2022_1163.pdf";

/**
 * Fuentes verificadas el 2026-11-26:
 * - Sin estadística MIVAU: no se publica precio.
 * - Plusvalía: Ordenanza (BOP nº 77, 22-04-2022): tipo 25 % (art. 11);
 *   coeficientes estatales automáticos (art. 10); bonificación 60 % herencias
 *   a familia directa sin condiciones (art. 12); autoliquidación 30 días
 *   hábiles / 6 meses.
 * - Población INE 1-1-2025: 6.666.
 * - Contexto (web municipal): crece "sobre la base de urbanizaciones
 *   residenciales"; CEIP Gloria Fuertes y Paco Rabal; consultorio, urgencias
 *   en Azuqueca; autobús con parada en estación Renfe.
 */
export const villanuevaDeLaTorre: MunicipioSEO = {
  slug: "villanueva-de-la-torre",
  nombre: "Villanueva de la Torre",
  provincia: "Guadalajara",
  objetoVenta: "casa",
  publicado: true,
  revisado: "2026-11-26",

  seoTitulo: "Vender casa en Villanueva de la Torre | Rehobot",
  seoDescripcion:
    "Cómo vender tu casa o piso en Villanueva de la Torre: plusvalía al 25 %, bonificación del 60 % en herencias sin condiciones y cómo fijar un precio realista.",

  respuestaDirecta:
    "Villanueva de la Torre es un municipio de unos 6.700 habitantes junto a Azuqueca de Henares, que ha crecido sobre todo con urbanizaciones residenciales. No hay estadística oficial de precios propia, así que el valor de tu vivienda se fija con ventas comparables reales de tu misma zona. La plusvalía municipal tiene un tipo del 25 % y en herencias se bonifica un 60 % sin más condiciones.",

  poblacion: poblacionINE(6666, "Guadalajara"),

  contexto: [
    {
      titulo: "Un municipio de urbanizaciones",
      texto:
        "Según el propio ayuntamiento, Villanueva crece de forma ordenada sobre la base de urbanizaciones residenciales. Abundan los chalets y adosados, y el comprador suele buscar espacio y jardín.",
    },
    {
      titulo: "Junto a Azuqueca",
      texto:
        "Las urgencias y los especialistas están en Azuqueca de Henares, a pocos minutos, y el autobús municipal tiene parada en la estación de Renfe. Tiene dos colegios públicos propios, Gloria Fuertes y Paco Rabal.",
    },
    CONTEXTO_ITP_GUADALAJARA,
  ],

  /**
   * Vivienda — verificado el 2026-12-10: INE, Censo de Población y
   * Viviendas 2021, recogido en la ficha municipal 2025 del Instituto de
   * Estadística de Castilla-La Mancha (apartado 4, «Viviendas según uso»):
   * total 2.467, principales 2206, no principales 261.
   */
  vivienda: {
    datos: [
      { etiqueta: "Viviendas familiares", valor: "2.467" },
      { etiqueta: "Residencia habitual", valor: "89 %" },
      { etiqueta: "Segunda residencia o vacías", valor: "11 %" },
    ],
    texto:
      "Casi nueve de cada diez viviendas son residencia habitual. Es un mercado de primera vivienda: quien compra aquí busca vivir todo el año y se fija en colegios, transporte y servicios.",
    fuente: "INE, Censo de Población y Viviendas 2021 (Junta de Castilla-La Mancha)",
    periodo: "1 de enero de 2021",
    url: "https://estadistica.castillalamancha.es/sites/default/files/fichas_municipales/2025/GUADALAJARA/19319.pdf",
  },

  /**
   * Zonas — verificado el 2026-12-10:
   * - Casco: web municipal, historia
   *   https://www.villanuevadelatorre.com/municipio/historia-municipio/
   *   y Nueva Alcarria https://nuevaalcarria.com/articulos/descubriendo-villanueva-de-la-torre
   * - Valgreen: Nueva Alcarria (reforma del parque Valgreen)
   *   https://nuevaalcarria.com/articulos/villanueva-realizara-una-reforma-integral-en-el-parque-valgreen
   * - Santa Águeda: web municipal (reforma del parque Santa Águeda)
   *   https://villanuevadelatorre.com/index.php/generales/item/5454-el-ayuntamiento-de-villanueva-de-la-torre-quiere-reformar-el-parque-santa-agueda-potenciando-su-uso-deportivo-y-de-ocio-saludable
   * Tipología de Valgreen y Santa Águeda sin fuente oficial: no se afirma.
   */
  zonas: [
    {
      titulo: "Casco antiguo",
      texto:
        "El pueblo original, en el valle del arroyo de las Monjas, con la iglesia parroquial del siglo XVI. Las urbanizaciones se extienden por el llano al sur del casco.",
    },
    {
      titulo: "Valgreen",
      texto:
        "Uno de los barrios residenciales que han hecho crecer el municipio, organizado alrededor de un gran parque central con skatepark y del centro social Victoria Kent.",
    },
    {
      titulo: "Santa Águeda",
      texto:
        "Barrio residencial junto al arroyo Valdeserrano, con el parque de Santa Águeda, que el ayuntamiento quiere reformar para uso deportivo y de ocio.",
    },
  ],

  compradores: [
    "Familias de Azuqueca, Alcalá o Guadalajara que buscan chalet o adosado con jardín.",
    "Personas que trabajan en la logística del Corredor y prefieren vivir en una urbanización tranquila.",
  ],

  consejos: [
    "Compara solo con casas de tu misma urbanización y tipología: un adosado y un chalet independiente no valen lo mismo.",
    "Ten a mano planos, licencias y cualquier ampliación legalizada: el banco del comprador lo revisará.",
    "Tu comprador pagará un 9 % de ITP (o un tipo reducido si cumple requisitos): tenlo en cuenta al fijar el precio.",
  ],

  plusvalia: {
    tipoGravamen: {
      valor: 25,
      periodo: "vigente desde abril de 2022",
      fuente: "Ayuntamiento de Villanueva de la Torre (BOP Guadalajara)",
      url: ORDENANZA,
    },
    coeficientes: `${COEFICIENTES_ESTATALES_AUTOMATICOS} En Villanueva se paga por autoliquidación en los 30 días hábiles siguientes a la venta.`,
    bonificacionHerencias:
      "En herencias a hijos, cónyuge o padres hay una bonificación del 60 % de la cuota, sin exigir que sea la vivienda habitual ni mantenerla: solo hay que aportar la documentación de la herencia. El plazo es de seis meses, ampliable a un año.",
    ordenanzaUrl: ORDENANZA,
  },

  faqs: [
    {
      pregunta: "¿Cuánto es la plusvalía municipal en Villanueva de la Torre?",
      respuesta:
        "El tipo de gravamen es del 25 %, con los coeficientes máximos que fija el Estado. Se paga por autoliquidación en 30 días hábiles.",
    },
    {
      pregunta: "¿Hay bonificación de la plusvalía en herencias en Villanueva de la Torre?",
      respuesta:
        "Sí, del 60 % para hijos, cónyuge y padres, sin condiciones de vivienda habitual ni de permanencia, así que puedes vender la vivienda heredada sin perderla.",
    },
  ],

  vecinos: ["azuqueca-de-henares", "quer", "alovera", "meco"],

  pendiente: ["Revisar con Anderson las urbanizaciones y tipologías que trabaja"],
};
