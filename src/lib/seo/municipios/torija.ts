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
  publicado: false,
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
