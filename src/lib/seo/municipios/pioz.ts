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
  publicado: false,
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
