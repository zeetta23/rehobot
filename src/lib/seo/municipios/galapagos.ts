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
  publicado: false,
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
