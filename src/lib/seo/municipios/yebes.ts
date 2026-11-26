import type { MunicipioSEO } from "./tipos";
import {
  COEFICIENTES_ESTATALES_AUTOMATICOS,
  CONTEXTO_ITP_GUADALAJARA,
  poblacionINE,
} from "./comun";

const ORDENANZA =
  "https://yebes.sedelectronica.es/preview-document/71e82c55-f650-4fee-acbd-536e435ba76c";

/**
 * Fuentes verificadas el 2026-11-26:
 * - Sin estadística MIVAU: no se publica precio.
 * - Plusvalía: texto consolidado (sede, aplicación desde 1-1-2024): tipo 30 %
 *   hasta 19 años y 22 % a partir de 20 (art. 11); coeficientes estatales
 *   vigentes (art. 10.4); SIN bonificaciones (art. 8); declaración y
 *   liquidación, 30 días / 6 meses (art. 14).
 * - Población INE 1-1-2025: 5.637.
 * - Contexto (web municipal): Valdeluz junto a la estación AVE
 *   Guadalajara-Yebes, "18 minutos de Madrid-Atocha"; casco a 19 km de
 *   Guadalajara por Horche; consultorios en Yebes y Valdeluz; CEIP Jocelyn
 *   Bell e IESO nº 1; bus SAMAR.
 */
export const yebes: MunicipioSEO = {
  slug: "yebes",
  nombre: "Yebes",
  provincia: "Guadalajara",
  publicado: false,
  revisado: "2026-11-26",

  seoTitulo: "Vender piso en Valdeluz (Yebes): plusvalía y precio",
  seoDescripcion:
    "Cómo vender tu piso o casa en Yebes y Ciudad Valdeluz, junto al AVE: plusvalía municipal según años de tenencia, sin bonificación en herencias, y cómo fijar el precio.",

  respuestaDirecta:
    "Yebes tiene unos 5.600 habitantes, la mayoría en Ciudad Valdeluz, junto a la estación del AVE Guadalajara-Yebes, a unos 18 minutos de Madrid-Atocha según el ayuntamiento. No hay estadística oficial de precios para el municipio, así que el valor de tu vivienda se fija con ventas comparables reales. La plusvalía tiene un tipo del 30 % (22 % si la has tenido 20 años o más) y no hay bonificación en herencias.",

  poblacion: poblacionINE(5637, "Guadalajara"),

  contexto: [
    {
      titulo: "Al lado del AVE",
      texto:
        "Ciudad Valdeluz está junto a la estación de alta velocidad Guadalajara-Yebes, que según el ayuntamiento deja Madrid-Atocha a 18 minutos. Tiene acceso por carretera a la A-2 y a la R-2, y parada de taxis en la estación.",
    },
    {
      titulo: "Dos núcleos muy distintos",
      texto:
        "El casco antiguo de Yebes está a 19 km de Guadalajara, por Horche, mientras que Valdeluz es un barrio moderno de pisos y adosados. Cada uno tiene su comprador y su precio.",
    },
    {
      titulo: "Servicios propios",
      texto:
        "Hay consultorio médico en Yebes y en Valdeluz, escuela infantil, colegio público (Jocelyn Bell) e instituto de secundaria.",
    },
    CONTEXTO_ITP_GUADALAJARA,
  ],

  compradores: [
    "Profesionales que trabajan en Madrid y quieren el AVE a la puerta con precios de Guadalajara.",
    "Familias jóvenes que buscan vivienda moderna con colegio e instituto en el barrio.",
  ],

  consejos: [
    "Compara con ventas de tu mismo núcleo: un piso en Valdeluz y una casa en el casco de Yebes no se valoran igual.",
    "Destaca la distancia a pie a la estación del AVE: para muchos compradores es el motivo para elegir Valdeluz.",
    "Si has heredado, recuerda que en Yebes no hay bonificación de la plusvalía: inclúyela entera en tus cuentas.",
    "Tu comprador pagará un 9 % de ITP (o un tipo reducido si cumple requisitos): tenlo en cuenta al fijar el precio.",
  ],

  plusvalia: {
    tipoGravamen: {
      valor: 30,
      periodo: "vigente en 2026 (tenencia de hasta 19 años)",
      fuente: "Ayuntamiento de Yebes",
      url: ORDENANZA,
    },
    coeficientes: `El tipo es del 30 % si has tenido la vivienda hasta 19 años y del 22 % a partir de 20. ${COEFICIENTES_ESTATALES_AUTOMATICOS} Se presenta declaración en los 30 días hábiles siguientes a la venta y el ayuntamiento emite la liquidación.`,
    bonificacionHerencias:
      "La ordenanza de Yebes dice expresamente que no se establecen bonificaciones, así que los herederos pagan la plusvalía completa. El plazo en herencias es de seis meses, ampliable a un año.",
    ordenanzaUrl: ORDENANZA,
  },

  faqs: [
    {
      pregunta: "¿Cuánto es la plusvalía municipal en Yebes y Valdeluz?",
      respuesta:
        "El tipo es del 30 % si has tenido la vivienda hasta 19 años y del 22 % a partir de 20, con los coeficientes máximos que fija el Estado. No hay bonificaciones.",
    },
    {
      pregunta: "¿Cuánto se tarda de Valdeluz a Madrid?",
      respuesta:
        "Según el ayuntamiento, unos 18 minutos en AVE desde la estación Guadalajara-Yebes hasta Madrid-Atocha. En coche, se accede a la A-2 y a la R-2.",
    },
  ],

  vecinos: ["guadalajara", "chiloeches", "pozo-de-guadalajara"],

  pendiente: ["Revisar con Anderson (Valdeluz vs casco de Yebes)"],
};
