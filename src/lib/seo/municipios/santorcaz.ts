import type { MunicipioSEO } from "./tipos";
import { poblacionINE } from "./comun";

const ORDENANZA_BASE = "https://www.bocm.es/boletin/CM_Orden_BOCM/2012/08/02/BOCM-20120802-68.PDF";
const MODIFICACION_2022 = "https://www.bocm.es/boletin/CM_Orden_BOCM/2022/10/19/BOCM-20221019-86.PDF";

/**
 * Fuentes verificadas el 2026-11-26:
 * - Sin estadística MIVAU: no se publica precio.
 * - Plusvalía: tipo 20 % (BOCM 02-08-2012, sin cambio en 2022); tabla propia
 *   de coeficientes (BOCM 19-10-2022, valores RDL 26/2021) que baja si el
 *   máximo legal es menor; bonificación 50 % herencias a familia directa sin
 *   condiciones (art. 8); declaración, 30 días hábiles / 6 meses (art. 14).
 * - Población INE 1-1-2025: 1.011.
 * - Contexto (web municipal y CRTM): 15 km de Alcalá y 22 de Guadalajara;
 *   bus 275 a Alcalá (~30 min); iglesia de San Torcuato, castillo de
 *   Torremocha, oppidum Llano de la Horca; CRA Amigos de la Paz; consultorio.
 */
export const santorcaz: MunicipioSEO = {
  slug: "santorcaz",
  nombre: "Santorcaz",
  provincia: "Madrid",
  objetoVenta: "casa",
  publicado: true,
  revisado: "2026-11-26",

  seoTitulo: "Vender casa en Santorcaz: plusvalía y precio | Rehobot",
  seoDescripcion:
    "Cómo vender tu casa en Santorcaz: plusvalía municipal al 20 %, bonificación del 50 % en herencias sin condiciones y cómo fijar un precio con ventas reales.",

  respuestaDirecta:
    "Santorcaz es un pueblo de unos 1.000 habitantes a 15 km de Alcalá de Henares y 22 de Guadalajara, con patrimonio histórico propio. No hay estadística oficial de precios para un pueblo de este tamaño, así que el valor de tu casa se fija con ventas comparables reales. La plusvalía municipal tiene un tipo del 20 % y en herencias a familia directa se bonifica un 50 % sin más condiciones.",

  poblacion: poblacionINE(1011, "Madrid"),

  contexto: [
    {
      titulo: "Entre Alcalá y Guadalajara",
      texto:
        "Según el ayuntamiento, Santorcaz está a 15 km de Alcalá de Henares, por la M-300 y la M-213, y a 22 km de Guadalajara. La línea de autobús 275 lo une con Alcalá en unos 30 minutos.",
    },
    {
      titulo: "Un pueblo con historia",
      texto:
        "Conserva la iglesia de San Torcuato, con retablo renacentista, la muralla y el castillo de Torremocha, y en su término está el yacimiento carpetano del Llano de la Horca.",
    },
    {
      titulo: "Servicios básicos",
      texto:
        "Tiene consultorio local y colegio (CRA Amigos de la Paz). Los centros de salud de referencia son los de Torres de la Alameda y Los Hueros.",
    },
  ],

  /**
   * Vivienda — verificado el 2026-12-10: INE, Censo de Población y
   * Viviendas 2021, explotación de la Comunidad de Madrid (datos abiertos,
   * «Viviendas familiares convencionales por tipo de vivienda. Municipios»):
   * total 616, principales 368, no principales 248. Datos redondeados a
   * múltiplos de 3 por secreto estadístico.
   */
  vivienda: {
    datos: [
      { etiqueta: "Viviendas familiares", valor: "616" },
      { etiqueta: "Residencia habitual", valor: "60 %" },
      { etiqueta: "Segunda residencia o vacías", valor: "40 %" },
    ],
    texto:
      "Cuatro de cada diez viviendas no son residencia habitual, sino segundas residencias o casas vacías. Conviene diferenciar bien tu casa por su estado y su buena conexión con Alcalá.",
    fuente: "INE, Censo de Población y Viviendas 2021 (Comunidad de Madrid)",
    periodo: "1 de enero de 2021",
    url: "https://datos.comunidad.madrid/dataset/censo_2021_viviendas_familiares_por_tipo",
  },

  /**
   * Zonas — verificado el 2026-12-10: Avance del Plan General de Santorcaz
   * (octubre 2021, SIA 22/198, portal de transparencia de la Comunidad de
   * Madrid), memoria informativa (págs. 104-108) y memoria de ordenación
   * (áreas homogéneas 1 y 5, ficha AA-1):
   * https://www.comunidad.madrid/transparencia/normativa/doc-fas-cons-avance-plan-general-ord-urb-santorcaz-sia-22-198
   * https://www.comunidad.madrid/transparencia/sites/default/files/regulation/documents/01_memoria_inform_diagnost.pdf
   * https://www.comunidad.madrid/transparencia/sites/default/files/regulation/documents/02_memoria_de_ordenacion_0.pdf
   */
  zonas: [
    {
      titulo: "Casco antiguo",
      texto:
        "Creció alrededor de la muralla y de la iglesia de San Torcuato, en lo alto de un cerro. Son casas tradicionales entre medianeras, a menudo con patio o huerto, y varias están protegidas.",
    },
    {
      titulo: "Urbanización El Comisario",
      texto:
        "Zona de chalets en el borde del páramo, junto al camino de Anchuelo. El planeamiento prevé completar sus dotaciones con cargo a los propietarios, algo a tener en cuenta al vender.",
    },
    {
      titulo: "La Alberca y Las Perdices",
      texto:
        "Zona de chalets al norte del pueblo, entre la M-219 y la carretera de Guadalajara. Se parceló antes de 1994 y todavía tiene pendiente completar algunas dotaciones.",
    },
  ],

  compradores: [
    "Familias de Alcalá y Guadalajara que buscan casa de pueblo con espacio a un precio más bajo.",
    "Compradores que valoran el entorno histórico y la tranquilidad, con coche para moverse.",
  ],

  consejos: [
    "En un pueblo tan pequeño, apoya el precio en ventas reales cercanas: las medias de los portales se basan en muy pocos anuncios.",
    "Si es una casa antigua, ten claro qué reformas se han hecho y con qué licencias.",
    "Indica en el anuncio los minutos en coche a Alcalá y a Guadalajara.",
  ],

  plusvalia: {
    tipoGravamen: {
      valor: 20,
      periodo: "vigente en 2026",
      fuente: "Ayuntamiento de Santorcaz (BOCM)",
      url: ORDENANZA_BASE,
    },
    coeficientes:
      "Santorcaz tiene su propia tabla de coeficientes para el método objetivo (la de 2022) y, si el máximo que fija la ley es más bajo, aplica directamente el máximo legal. Se presenta declaración en los 30 días hábiles siguientes a la venta y el ayuntamiento emite la liquidación.",
    bonificacionHerencias:
      "En herencias a hijos, cónyuge o padres hay una bonificación del 50 % de la cuota, sin exigir que sea la vivienda habitual ni mantenerla. El plazo es de seis meses, ampliable a un año si se pide.",
    ordenanzaUrl: MODIFICACION_2022,
  },

  faqs: [
    {
      pregunta: "¿Cuánto es la plusvalía municipal en Santorcaz?",
      respuesta:
        "El tipo de gravamen es del 20 %, con la tabla de coeficientes del ayuntamiento. Se presenta declaración en 30 días hábiles y, si vendes con pérdidas, no se paga.",
    },
    {
      pregunta: "¿Hay bonificación de la plusvalía en herencias en Santorcaz?",
      respuesta:
        "Sí, del 50 % para hijos, cónyuge y padres, sin condiciones de vivienda habitual ni de permanencia, así que puedes vender la casa heredada sin perderla.",
    },
  ],

  vecinos: ["anchuelo", "corpa", "los-santos-de-la-humosa", "pezuela-de-las-torres"],

  pendiente: ["Revisar con Anderson"],
};
