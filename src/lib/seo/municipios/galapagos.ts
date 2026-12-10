import type { MunicipioSEO } from "./tipos";
import { CONTEXTO_ITP_GUADALAJARA, poblacionINE } from "./comun";

const ORDENANZA = "https://boletin.dguadalajara.es/boletin/pdf/pdf2022_1229.pdf";

/**
 * Fuentes verificadas el 2026-11-26:
 * - Sin estadística MIVAU: no se publica precio.
 * - Plusvalía: tipo 30 % (desde BOP 2019, mantenido en BOP nº 81,
 *   28-04-2022); tabla propia de coeficientes (art. 6.4) con tope legal;
 *   bonificación 60 % herencias a familia directa sin condiciones (art. 8);
 *   declaración y liquidación, 30 días / 6 meses (art. 11).
 * - Población INE 1-1-2025: 2.802.
 * - Contexto (Plan de emergencias municipal 2021,
 *   https://www.galapagos.es/assets/files/ok-PLATEMUN-GALAPAGOSJULIO2021.pdf): Guadalajara 25 km (N-320),
 *   Madrid 56 km (A-2), Alcalá 27 km (M-119), El Casar 10 km; sin tren
 *   (estación de Guadalajara a 25 km); urbanización Montelar (610 parcelas)
 *   y Barrio de las Merinas; CEIP Clara Sánchez; escuela infantil Amapola.
 */
export const galapagos: MunicipioSEO = {
  slug: "galapagos",
  nombre: "Galápagos",
  provincia: "Guadalajara",
  objetoVenta: "casa",
  publicado: true,
  revisado: "2026-11-26",

  seoTitulo: "Vender casa en Galápagos y Montelar | Rehobot",
  seoDescripcion:
    "Cómo vender tu casa en Galápagos o en la urbanización Montelar: plusvalía municipal, bonificación del 60 % en herencias y cómo fijar un precio realista.",

  respuestaDirecta:
    "Galápagos es un municipio de unos 2.800 habitantes entre El Casar y Valdeaveruelo, con buena parte de su vivienda en la urbanización Montelar. No hay estadística oficial de precios para un municipio de este tamaño, así que el valor de tu casa se fija con ventas comparables reales. La plusvalía municipal tiene un tipo del 30 % y en herencias a familia directa se bonifica un 60 % sin más condiciones.",

  poblacion: poblacionINE(2802, "Guadalajara"),

  contexto: [
    {
      titulo: "Urbanización Montelar",
      texto:
        "Según el plan de emergencias municipal, la urbanización Montelar tiene unas 610 parcelas, además del Barrio de las Merinas. Gran parte de la oferta son chalets con parcela.",
    },
    {
      titulo: "Distancias",
      texto:
        "El ayuntamiento sitúa Galápagos a 25 km de Guadalajara por la N-320, a 27 km de Alcalá por la M-119 y a 56 km de Madrid por la A-2. No tiene tren: la estación más cercana es la de Guadalajara.",
    },
    {
      titulo: "Servicios",
      texto:
        "Tiene colegio público (CEIP Clara Sánchez), escuela infantil municipal y biblioteca.",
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
      { etiqueta: "Viviendas en el Catastro", valor: "1.357" },
      { etiqueta: "Unifamiliares (casas y chalets)", valor: "98 %" },
      { etiqueta: "Construidas desde el año 2000", valor: "74 %" },
      { etiqueta: "Anteriores a 1980", valor: "9 %" },
    ],
    texto:
      "Prácticamente todas las viviendas son casas unifamiliares, y tres de cada cuatro se construyeron desde el año 2000. Lo que diferencia una casa de otra es sobre todo la parcela, el estado y la zona en la que está.",
    fuente: "Dirección General del Catastro",
    periodo: "2019",
    url: "https://www.catastro.hacienda.gob.es/documentos/estadisticas/extenionocupacion/2019/aant_m19.xlsx",
  },

  /*
   * Zonas — fuentes verificadas el 2026-12-10:
   * - Plan de emergencias municipal (PLATEMUN, julio 2021): Montelar ~610 parcelas;
   *   Barrio de Las Merinas, 26 viviendas bajo un talud de la carretera con riesgo de
   *   acumulación de agua de lluvia; agua de Aguas del Sorbe y depuradora:
   *   https://www.galapagos.es/assets/files/ok-PLATEMUN-GALAPAGOSJULIO2021.pdf
   * - BOP Guadalajara nº 67 (10-04-2026), aprobación en pleno del convenio con la EUC
   *   «Las Nieves de Montelar»: https://boletin.dguadalajara.es/boletin/pdf/pdf2026_957.pdf
   * - BOP nº 110 (12-06-2026), texto del convenio: el ayuntamiento asume agua y
   *   alcantarillado de forma provisional hasta la recepción definitiva:
   *   https://boletin.dguadalajara.es/boletin/pdf/pdf2026_1532.pdf
   */
  zonas: [
    {
      titulo: "Casco de Galápagos",
      texto:
        "Es el núcleo principal: aquí vive la mayoría de los vecinos y están el ayuntamiento, el colegio y los servicios municipales.",
    },
    {
      titulo: "Urbanización Montelar",
      texto:
        "Urbanización separada del casco, con unas 610 parcelas. La ha mantenido una entidad de conservación y en 2026 el ayuntamiento firmó un convenio para hacerse cargo del agua y el alcantarillado mientras se completa su recepción definitiva. Si vendes aquí, ten a mano los recibos de la entidad y el estado de ese proceso.",
    },
    {
      titulo: "Barrio de Las Merinas",
      texto:
        "Pequeño barrio de unas 26 viviendas, separado del casco y junto a la carretera. Es una zona tranquila y con pocas casas, así que cada venta se valora con muy pocas comparables.",
    },
  ],

  compradores: [
    "Familias de Alcalá, Guadalajara o el norte de Madrid que buscan chalet con parcela a un precio más bajo.",
    "Compradores que teletrabajan y se mueven en coche.",
  ],

  consejos: [
    "Compara con chalets de Montelar o del casco según dónde esté el tuyo: no se valoran igual.",
    "Ten en regla licencias, ampliaciones y piscina: el banco del comprador lo revisará.",
    "Tu comprador pagará un 9 % de ITP (o un tipo reducido si cumple requisitos): tenlo en cuenta al fijar el precio.",
  ],

  plusvalia: {
    tipoGravamen: {
      valor: 30,
      periodo: "vigente en 2026",
      fuente: "Ayuntamiento de Galápagos (BOP Guadalajara)",
      url: ORDENANZA,
    },
    coeficientes:
      "Galápagos tiene su propia tabla de coeficientes para el método objetivo, más baja que la estatal en los primeros años de tenencia; si algún coeficiente supera el máximo legal vigente, se aplica el máximo. Se presenta declaración en los 30 días hábiles siguientes a la venta y el ayuntamiento emite la liquidación.",
    bonificacionHerencias:
      "En herencias a hijos, cónyuge o padres hay una bonificación del 60 % de la cuota, sin exigir que sea la vivienda habitual ni mantenerla. El plazo es de seis meses, ampliable a un año.",
    ordenanzaUrl: ORDENANZA,
  },

  faqs: [
    {
      pregunta: "¿Cuánto es la plusvalía municipal en Galápagos?",
      respuesta:
        "El tipo de gravamen es del 30 %, con la tabla de coeficientes del ayuntamiento. Si vendes con pérdidas, no se paga.",
    },
    {
      pregunta: "¿A qué distancia está Galápagos de Madrid y Guadalajara?",
      respuesta:
        "Según el ayuntamiento, a 56 km de Madrid por la A-2 y a 25 km de Guadalajara por la N-320. Alcalá de Henares está a 27 km por la M-119.",
    },
  ],

  vecinos: ["valdeaveruelo", "torrejon-del-rey", "camarma-de-esteruelas"],

  pendiente: ["Revisar con Anderson"],
};
