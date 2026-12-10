import type { MunicipioSEO } from "./tipos";
import { poblacionINE } from "./comun";

const ORDENANZA = "https://www.bocm.es/boletin/CM_Orden_BOCM/2022/06/27/BOCM-20220627-102.PDF";

/**
 * Fuentes verificadas el 2026-11-26:
 * - Sin estadística MIVAU: no se publica precio.
 * - Plusvalía: Ordenanza (BOCM 27-06-2022): tipo 26 %; tabla propia (valores
 *   RDL 26/2021) que baja al máximo legal si es menor (art. 11.4);
 *   bonificación 70 % herencias a familia directa sin condiciones (art. 13);
 *   declaración y liquidación, 30 días / 6 meses (art. 16).
 * - Población INE 1-1-2025: 1.008.
 * - Contexto (web municipal y CRTM): 20 km de Alcalá, 30 de Guadalajara, 50
 *   de Madrid, 900 m; buses 271 y 272 a Alcalá; iglesia con ábside románico;
 *   CRA Amigos de la Paz, casa de niños, consultorio.
 */
export const pezuelaDeLasTorres: MunicipioSEO = {
  slug: "pezuela-de-las-torres",
  nombre: "Pezuela de las Torres",
  provincia: "Madrid",
  objetoVenta: "casa",
  publicado: true,
  revisado: "2026-11-26",

  seoTitulo: "Vender casa en Pezuela de las Torres | Rehobot",
  seoDescripcion:
    "Cómo vender tu casa en Pezuela de las Torres: plusvalía municipal al 26 %, bonificación del 70 % en herencias sin condiciones y cómo fijar un precio realista.",

  respuestaDirecta:
    "Pezuela de las Torres es un pueblo de unos 1.000 habitantes a 20 km de Alcalá de Henares, en el límite con Guadalajara. Con tan pocas ventas al año no hay estadística oficial de precios, así que el valor de tu casa se fija con ventas comparables reales. La plusvalía municipal tiene un tipo del 26 % y en herencias a familia directa se bonifica un 70 % sin más condiciones.",

  poblacion: poblacionINE(1008, "Madrid"),

  contexto: [
    {
      titulo: "Entre Alcalá y Guadalajara",
      texto:
        "Según el ayuntamiento, Pezuela está a 20 km de Alcalá, 30 de Guadalajara y 50 de Madrid, a 900 metros de altitud. Las líneas de autobús 271 y 272 la unen con Alcalá de Henares.",
    },
    {
      titulo: "Patrimonio singular",
      texto:
        "Su iglesia de la Asunción conserva un ábside románico, uno de los pocos vestigios de este estilo en la Comunidad de Madrid, y una galería de 1536.",
    },
    {
      titulo: "Servicios básicos",
      texto:
        "Tiene colegio rural agrupado, casa de niños y consultorio médico.",
    },
  ],

  /**
   * Vivienda — verificado el 2026-12-10: INE, Censo de Población y
   * Viviendas 2021, explotación de la Comunidad de Madrid (datos abiertos,
   * «Viviendas familiares convencionales por tipo de vivienda. Municipios»):
   * total 730, principales 372, no principales 358. Datos redondeados a
   * múltiplos de 3 por secreto estadístico.
   */
  vivienda: {
    datos: [
      { etiqueta: "Viviendas familiares", valor: "730" },
      { etiqueta: "Residencia habitual", valor: "51 %" },
      { etiqueta: "Segunda residencia o vacías", valor: "49 %" },
    ],
    texto:
      "Casi la mitad de las viviendas no son residencia habitual: hay muchas segundas residencias y casas vacías. Si vendes, destaca lo que hace tu casa cómoda para vivir todo el año.",
    fuente: "INE, Censo de Población y Viviendas 2021 (Comunidad de Madrid)",
    periodo: "1 de enero de 2021",
    url: "https://datos.comunidad.madrid/dataset/censo_2021_viviendas_familiares_por_tipo",
  },

  /**
   * Zonas — verificado el 2026-12-10: Avance del Plan General de Pezuela de
   * las Torres (2025, portal de transparencia de la Comunidad de Madrid):
   * Documento Inicial Estratégico (págs. 5 y 40) y fichas de ordenación
   * AH-01 a AH-03:
   * https://www.comunidad.madrid/transparencia/sites/default/files/regulation/documents/10_documento_inicial_estrategico_0.pdf
   * https://www.comunidad.madrid/transparencia/sites/default/files/regulation/documents/05_fichas_de_ordenacion_y_gestion.pdf
   * Los Caminos: aprobación del núcleo de población, BOE 14-02-1987
   * https://www.boe.es/boe/dias/1987/02/14/pdfs/A04576-04576.pdf
   */
  zonas: [
    {
      titulo: "Casco antiguo",
      texto:
        "El núcleo tradicional del pueblo, con las casas de toda la vida. En la segunda mitad de los años 70 se amplió hacia el norte.",
    },
    {
      titulo: "Urbanización Los Caminos",
      texto:
        "Núcleo de chalets separado del pueblo, al noroeste, con acceso desde la M-234. Se construyó a partir de los años 80 y se une con el casco por el Camino de los Olivares.",
    },
    {
      titulo: "Urbanización Santa Ana",
      texto:
        "Urbanización de chalets de los años 80, pegada al casco y con acceso directo desde la M-225. Permite vivir en chalet a un paso del pueblo.",
    },
  ],

  compradores: [
    "Familias que buscan casa de pueblo con espacio a buen precio, a 20 minutos de Alcalá.",
    "Compradores con coche que valoran la tranquilidad y el entorno.",
  ],

  consejos: [
    "Con muy pocas ventas al año, apoya el precio en ventas reales de Pezuela y pueblos parecidos.",
    "Ten a mano planos, licencias y cualquier ampliación legalizada.",
    "Explica en el anuncio los minutos en coche a Alcalá y a la A-2.",
  ],

  plusvalia: {
    tipoGravamen: {
      valor: 26,
      periodo: "vigente desde junio de 2022",
      fuente: "Ayuntamiento de Pezuela de las Torres (BOCM)",
      url: ORDENANZA,
    },
    coeficientes:
      "El ayuntamiento tiene su propia tabla de coeficientes para el método objetivo y, si el máximo legal es más bajo, aplica directamente el máximo legal. Se presenta declaración en los 30 días hábiles siguientes a la venta y el ayuntamiento emite la liquidación.",
    bonificacionHerencias:
      "En herencias a hijos, cónyuge o padres hay una bonificación del 70 % de la cuota, sin exigir que sea la vivienda habitual ni mantenerla: solo hay que aportar la documentación. El plazo es de seis meses, ampliable a un año.",
    ordenanzaUrl: ORDENANZA,
  },

  faqs: [
    {
      pregunta: "¿Cuánto es la plusvalía municipal en Pezuela de las Torres?",
      respuesta:
        "El tipo de gravamen es del 26 %, con la tabla de coeficientes del ayuntamiento. Si vendes con pérdidas, no se paga.",
    },
    {
      pregunta: "¿Hay bonificación de la plusvalía en herencias en Pezuela?",
      respuesta:
        "Sí, del 70 % para hijos, cónyuge y padres, sin condiciones de vivienda habitual ni de permanencia, así que puedes vender la casa heredada sin perderla.",
    },
  ],

  vecinos: ["corpa", "santorcaz", "nuevo-baztan", "pioz"],

  pendiente: ["Revisar con Anderson"],
};
