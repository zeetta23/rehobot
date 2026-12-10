import type { MunicipioSEO } from "./tipos";
import { CONTEXTO_ITP_GUADALAJARA, poblacionINE } from "./comun";

/**
 * Fuentes verificadas el 2026-11-26:
 * - Sin estadística MIVAU: no se publica precio.
 * - Plusvalía: NO SE PUBLICA. No se ha localizado ordenanza del IIVTNU en el
 *   BOP ni en la sede (solo 3 ordenanzas, ninguna fiscal); web municipal
 *   inaccesible.
 * - Población INE 1-1-2025: 5.261.
 * - Contexto: urbanizaciones según el Ayto. de Chiloeches (Las Matillas, La
 *   Arboleda, Los Molinos, Los Charquillos, Trascastillo, Valcastillo, El
 *   Bosque del Henares, Madrebuena, Las Suertes, Montealto); CP Castillo de
 *   Pioz y CP La Arboleda; IES Peñalba (Chiloeches); bus Pozo-Pioz (22
 *   expediciones, ASTRA desde mayo 2026).
 * - Rehobot tiene un chalet pareado a la venta en Pioz.
 */
export const pioz: MunicipioSEO = {
  slug: "pioz",
  nombre: "Pioz",
  provincia: "Guadalajara",
  objetoVenta: "casa",
  publicado: true,
  revisado: "2026-11-26",

  seoTitulo: "Vender casa en Pioz y sus urbanizaciones | Rehobot",
  seoDescripcion:
    "Cómo vender tu chalet en Pioz (Las Matillas, La Arboleda, Los Charquillos, Montealto…): a quién le interesa comprar aquí y cómo fijar un precio realista.",

  respuestaDirecta:
    "Pioz tiene unos 5.300 habitantes y la mayoría vive en urbanizaciones de chalets como Las Matillas, La Arboleda, Los Charquillos o Montealto, entre Alcalá y Guadalajara. No hay estadística oficial de precios para un municipio de este tamaño, así que el valor de tu casa se fija con ventas comparables reales de tu misma urbanización. Conocemos la zona: tenemos viviendas a la venta en Pioz.",

  poblacion: poblacionINE(5261, "Guadalajara"),

  contexto: [
    {
      titulo: "Un municipio de urbanizaciones",
      texto:
        "Además del casco, Pioz tiene numerosas urbanizaciones: Las Matillas, La Arboleda, Los Molinos, Los Charquillos, Trascastillo, Valcastillo, El Bosque del Henares, Madrebuena, Las Suertes y Montealto. Cada una tiene su tipo de parcela y su propio rango de precios.",
    },
    {
      titulo: "Colegios y transporte",
      texto:
        "Tiene dos colegios públicos (Castillo de Pioz y La Arboleda), y la secundaria se cursa en el IES Peñalba de Chiloeches. Desde mayo de 2026 hay un servicio de autobús Pozo-Pioz con 22 expediciones diarias.",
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
      { etiqueta: "Viviendas en el Catastro", valor: "2.767" },
      { etiqueta: "Unifamiliares (casas y chalets)", valor: "98 %" },
      { etiqueta: "Construidas desde el año 2000", valor: "77 %" },
      { etiqueta: "Anteriores a 1980", valor: "3 %" },
    ],
    texto:
      "Pioz es un municipio de chalets: casi todas las viviendas son unifamiliares y la mayoría se construyó a partir del año 2000. Como hay mucha oferta parecida, el comprador compara parcela, estado y urbanización, y una casa cuidada o reformada se distingue.",
    fuente: "Dirección General del Catastro",
    periodo: "2019",
    url: "https://www.catastro.hacienda.gob.es/documentos/estadisticas/extenionocupacion/2019/aant_m19.xlsx",
  },

  /*
   * Zonas — fuentes verificadas el 2026-12-10:
   * - BOP Guadalajara nº 59 (24-03-2017), aprobación del PERIM de Los Charquillos
   *   (vivienda unifamiliar aislada o pareada; parcela mínima de 1.361 a 2.378 m²
   *   según zona; legalización de la actuación urbanizadora):
   *   https://boletin.dguadalajara.es/boletin/pdf/pdf862.pdf
   * - JCCM 13-05-2026, lanzadera ASTRA Pioz-Pozo de Guadalajara:
   *   https://www.castillalamancha.es/actualidad/notasdeprensa/el-gobierno-regional-pone-en-marcha-el-nuevo-servicio-lanzadera-astra-entre-pioz-pozo-de-guadalajara
   * - CEIP La Arboleda, rutas escolares (Las Matillas 1 y 2, El Bosque, Los Llanos,
   *   Las Villas…): http://ceip-laarboledadepioz.centros.castillalamancha.es/servicios/transporte-escolar
   * - Nueva Alcarria 24-10-2026 (presupuestos JCCM 2027: nuevo IES de Pioz y
   *   ampliación del consultorio): https://nuevaalcarria.com/articulos/la-junta-proyecta-68-actuaciones-e-inversiones-en-guadalajara-para-2027
   * - No confirmado con fuente oficial qué urbanizaciones están recepcionadas.
   */
  zonas: [
    {
      titulo: "Pioz pueblo",
      texto:
        "El casco, con el colegio Castillo de Pioz. La Junta tiene presupuestado para 2027 un instituto nuevo en Pioz y la ampliación del consultorio, algo que valorarán las familias.",
    },
    {
      titulo: "Los Charquillos",
      texto:
        "Urbanización de chalés aislados y pareados en parcelas grandes, de más de 1.300 m² como mínimo. En 2017 el ayuntamiento aprobó un plan especial para ordenarla y regularizarla.",
    },
    {
      titulo: "Las Matillas y urbanizaciones del entorno",
      texto:
        "Las Matillas, El Bosque, Los Llanos, Las Villas y otras urbanizaciones de chalés están separadas del casco. Tienen ruta escolar al colegio La Arboleda y, desde mayo de 2026, lanzadera de autobús a Pozo de Guadalajara.",
    },
  ],

  compradores: [
    "Familias de Alcalá, Torrejón y Guadalajara que buscan chalet con parcela a un precio mucho menor.",
    "Compradores que teletrabajan y priorizan espacio, jardín y piscina.",
  ],

  consejos: [
    "Compara solo con chalets de tu misma urbanización y tamaño de parcela: entre urbanizaciones hay diferencias importantes.",
    "Ten en regla licencias, ampliaciones y piscina, y el estado de la urbanización (recepción, cuotas): el comprador y su banco lo preguntarán.",
    "Tu comprador pagará un 9 % de ITP (o un tipo reducido si cumple requisitos): tenlo en cuenta al fijar el precio.",
  ],

  faqs: [
    {
      pregunta: "¿Cuánto vale un chalet en Pioz?",
      respuesta:
        "No hay estadística oficial de precios para Pioz. Depende mucho de la urbanización, la parcela, los metros y el estado. Lo calculamos gratis comparando con ventas reales recientes de tu misma zona.",
    },
    {
      pregunta: "¿Qué impuesto paga quien compra una casa en Pioz?",
      respuesta:
        "Como Pioz está en Castilla-La Mancha, el comprador de vivienda usada paga con carácter general un 9 % de Impuesto de Transmisiones Patrimoniales, con tipos reducidos para primera vivienda si cumple requisitos.",
    },
  ],

  vecinos: ["pozo-de-guadalajara", "chiloeches", "los-santos-de-la-humosa", "pezuela-de-las-torres"],

  pendiente: [
    "Plusvalía: pedir al ayuntamiento la ordenanza del IIVTNU",
    "Confirmar con el ayuntamiento de Pioz la lista de urbanizaciones (sale de la web de Chiloeches)",
    "Usar el chalet pareado de Pioz como caso real cuando se venda",
  ],
};
