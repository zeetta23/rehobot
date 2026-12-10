import type { MunicipioSEO } from "./tipos";
import { CONTEXTO_ITP_GUADALAJARA, poblacionINE } from "./comun";

/**
 * Fuentes verificadas el 2026-11-26:
 * - Sin estadística MIVAU: no se publica precio.
 * - Plusvalía: NO SE PUBLICA. No se ha localizado ordenanza del IIVTNU en el
 *   BOP ni en la web municipal (la sección de impuestos solo lista IAE, IVTM,
 *   IBI e ICIO). Es un impuesto potestativo: quizá no se exige, pero no está
 *   confirmado.
 * - Población INE 1-1-2025: 1.877.
 * - Contexto: A-2 salida 73 (Torija/Brihuega); castillo con centro de
 *   interpretación (CITUG) y Museo del Viaje a la Alcarria (Diputación);
 *   CP Virgen del Amparo, EI La Abejita; sector industrial Los Argallones.
 */
export const torija: MunicipioSEO = {
  slug: "torija",
  nombre: "Torija",
  provincia: "Guadalajara",
  objetoVenta: "casa",
  publicado: true,
  revisado: "2026-11-26",

  seoTitulo: "Vender casa en Torija (Guadalajara) | Rehobot",
  seoDescripcion:
    "Cómo vender tu casa en Torija, junto a la A-2: a quién le interesa comprar aquí, qué impuestos paga el comprador y cómo fijar un precio con ventas reales.",

  respuestaDirecta:
    "Torija es un pueblo de unos 1.900 habitantes junto a la A-2, más allá de Guadalajara, conocido por su castillo. Al ser un municipio pequeño no hay estadística oficial de precios, así que el valor de tu casa se fija con ventas comparables reales de Torija y alrededores. Te ayudamos a calcularlo gratis.",

  poblacion: poblacionINE(1877, "Guadalajara"),

  contexto: [
    {
      titulo: "En plena A-2",
      texto:
        "Torija tiene salida propia en la A-2 (la 73, hacia Torija y Brihuega), lo que lo deja a pocos minutos de Guadalajara en coche.",
    },
    {
      titulo: "Castillo y servicios",
      texto:
        "Su castillo alberga un centro de interpretación turística y el Museo del Viaje a la Alcarria. El pueblo tiene colegio público (Virgen del Amparo), escuela infantil y suelo industrial en desarrollo.",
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
      { etiqueta: "Viviendas en el Catastro", valor: "884" },
      { etiqueta: "Unifamiliares (casas y chalets)", valor: "97 %" },
      { etiqueta: "Construidas desde el año 2000", valor: "58 %" },
      { etiqueta: "Anteriores a 1980", valor: "29 %" },
    ],
    texto:
      "Casi todas las viviendas son unifamiliares. Algo más de la mitad son de 2000 en adelante, pero casi tres de cada diez son anteriores a 1980: conviven casas de pueblo antiguas y viviendas nuevas, y cada tipo tiene su comprador.",
    fuente: "Dirección General del Catastro",
    periodo: "2019",
    url: "https://www.catastro.hacienda.gob.es/documentos/estadisticas/extenionocupacion/2019/aant_m19.xlsx",
  },

  /*
   * Zonas — fuentes verificadas el 2026-12-10:
   * - POM de Torija, texto refundido (BOP Guadalajara nº 42, 7-4-2006): casco con
   *   ordenanza de conservación, sectores residenciales con unifamiliares y algo de
   *   colectiva; ordena Torija y Rebollosa de Hita: https://torija.com/images/POM.pdf
   * - Nueva Alcarria 17-02-2022 (sectores residenciales a medio urbanizar):
   *   https://nuevaalcarria.com/articulos/torija-llega-al-ecuador-de-su-ordenacion-municipal-al-alcanzar-los-1-638-vecinos
   * - Nueva Alcarria, octubre 2026 (19 parcelas municipales para vivienda de precio
   *   tasado): https://nuevaalcarria.com/articulos/torija-pone-la-venta-19-parcelas-municipales-para-promover-la-construccion-de-viviendas
   * - BOP 5-3-2021 (Rebollosa de Hita): https://boletin.dguadalajara.es/boletin/pdf/pdf2021_579.pdf
   */
  zonas: [
    {
      titulo: "Casco antiguo",
      texto:
        "El casco histórico, presidido por el castillo y junto a la A-2, está protegido por el planeamiento municipal. Predominan las casas de pueblo alineadas a la calle.",
    },
    {
      titulo: "Ensanches residenciales",
      texto:
        "Los nuevos sectores del plan municipal tienen sobre todo chalets, pareados y adosados con jardín. Algunos se quedaron a medio urbanizar tras la crisis, y en 2026 el ayuntamiento ha sacado a la venta 19 parcelas para vivienda de precio tasado, que sumarán oferta nueva.",
    },
    {
      titulo: "Rebollosa de Hita",
      texto:
        "Pequeña pedanía que depende del Ayuntamiento de Torija. Son casas de pueblo con un mercado muy pequeño.",
    },
  ],

  compradores: [
    "Familias de Guadalajara que buscan casa con espacio a un precio más bajo, con acceso directo a la A-2.",
    "Compradores que buscan casa en la Alcarria como primera o segunda vivienda.",
  ],

  consejos: [
    "Con pocas ventas al año, apoya el precio en ventas reales de Torija y pueblos cercanos.",
    "Destaca el acceso directo a la A-2 y los minutos a Guadalajara.",
    "Tu comprador pagará un 9 % de ITP (o un tipo reducido si cumple requisitos): tenlo en cuenta al fijar el precio.",
  ],

  faqs: [
    {
      pregunta: "¿Cuánto vale una casa en Torija?",
      respuesta:
        "No hay estadística oficial de precios para municipios de este tamaño. La valoramos comparando con ventas reales recientes de Torija y de los pueblos cercanos de la A-2.",
    },
    {
      pregunta: "¿Qué impuesto paga quien compra una casa en Torija?",
      respuesta:
        "Como está en Castilla-La Mancha, el comprador de vivienda usada paga con carácter general un 9 % de Impuesto de Transmisiones Patrimoniales, con tipos reducidos para primera vivienda si cumple requisitos.",
    },
  ],

  vecinos: ["trijueque", "brihuega", "guadalajara", "tortola-de-henares"],

  pendiente: [
    "Plusvalía: confirmar con el ayuntamiento si exige el IIVTNU y con qué ordenanza",
    "Revisar con Anderson",
  ],
};
