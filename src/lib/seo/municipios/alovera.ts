import type { MunicipioSEO } from "./tipos";
import {
  COEFICIENTES_ESTATALES_AUTOMATICOS,
  CONTEXTO_ITP_GUADALAJARA,
  poblacionINE,
} from "./comun";

const ORDENANZA = "https://boletin.dguadalajara.es/boletin/pdf/pdf2022_3267.pdf";

/**
 * Fuentes verificadas el 2026-11-26:
 * - Sin estadística MIVAU: no se publica precio.
 * - Plusvalía: Ordenanza (BOP Guadalajara nº 202, 24-10-2022): tipo 20 %;
 *   coeficientes máximos estatales automáticos (arts. 9.2 y 10); bonificación
 *   95 % herencias si era vivienda habitual del fallecido ≥2 años
 *   (empadronamiento), sin obligación de mantenerla (art. 15); declaración y
 *   liquidación municipal, 30 días hábiles / 6 meses (art. 18).
 * - Población INE 1-1-2025: 14.526.
 * - Contexto (web municipal): 13 km de Guadalajara; A-2 salida 44 y R-2;
 *   Cercanías más próximo: Azuqueca a 4 km; polígonos Alovera, Los Picones,
 *   La Ballestera; 3 CEIP + IES Carmen Burgos de Seguí; bus ALSA a Madrid.
 */
export const alovera: MunicipioSEO = {
  slug: "alovera",
  nombre: "Alovera",
  provincia: "Guadalajara",
  publicado: false,
  revisado: "2026-11-26",

  seoTitulo: "Vender piso en Alovera: plusvalía y precio | Rehobot",
  seoDescripcion:
    "Cómo vender tu piso o casa en Alovera: plusvalía municipal de solo el 20 %, bonificación del 95 % en herencias y cómo fijar un precio con ventas reales de la zona.",

  respuestaDirecta:
    "Alovera es un municipio de unos 14.500 habitantes entre Azuqueca y Guadalajara, junto a la A-2 y a 4 km del Cercanías de Azuqueca. No hay estadística oficial de precios propia, así que el valor de tu vivienda se fija con ventas comparables reales de Alovera y alrededores. Su plusvalía municipal es de las más bajas de la zona, con un tipo del 20 %.",

  poblacion: poblacionINE(14526, "Guadalajara"),

  contexto: [
    {
      titulo: "En plena A-2, entre Azuqueca y Guadalajara",
      texto:
        "Según el ayuntamiento, Alovera está a 13 km de Guadalajara, con acceso por la A-2 (salida 44) y la R-2. La estación de Cercanías más próxima es la de Azuqueca, a unos 4 km, y hay autobús de ALSA a Madrid.",
    },
    {
      titulo: "Empleo cerca de casa",
      texto:
        "Tiene varias zonas industriales y logísticas, como el polígono de Alovera, Los Picones y La Ballestera. Mucha gente que trabaja en ellas busca vivienda en el propio municipio.",
    },
    {
      titulo: "Colegios e instituto",
      texto:
        "Cuenta con tres colegios públicos (Virgen de la Paz, Parque Vallejo y Campiña Verde) y el IES Carmen Burgos de Seguí, un argumento importante para las familias.",
    },
    CONTEXTO_ITP_GUADALAJARA,
  ],

  compradores: [
    "Familias jóvenes que trabajan en la logística y la industria del Corredor.",
    "Compradores de Azuqueca, Guadalajara o Alcalá que buscan más vivienda por su presupuesto.",
  ],

  consejos: [
    "Apoya el precio en ventas reales de Alovera y Azuqueca, no en precios del lado de Madrid.",
    "Tu comprador pagará un 9 % de ITP (o un tipo reducido si cumple requisitos): con el precio y los impuestos juntos tiene que salirle la cuenta.",
    "Destaca la cercanía a la A-2, al Cercanías de Azuqueca y a los colegios.",
    "Prepara el certificado energético, la nota simple, el IBI y el certificado de la comunidad antes de anunciar.",
  ],

  plusvalia: {
    tipoGravamen: {
      valor: 20,
      periodo: "vigente en 2026",
      fuente: "Ayuntamiento de Alovera (BOP Guadalajara)",
      url: ORDENANZA,
    },
    coeficientes: `${COEFICIENTES_ESTATALES_AUTOMATICOS} En Alovera se presenta la declaración en los 30 días hábiles siguientes a la venta.`,
    bonificacionHerencias:
      "En herencias a hijos, nietos, cónyuge o padres hay una bonificación del 95 % si la vivienda fue la residencia habitual del fallecido al menos los dos últimos años (con certificado de empadronamiento). Hay que pedirla al presentar la declaración en plazo, y no obliga a mantener la vivienda: puedes venderla sin perderla. El plazo en herencias es de seis meses, ampliable a un año.",
    ordenanzaUrl: ORDENANZA,
  },

  faqs: [
    {
      pregunta: "¿Cuánto es la plusvalía municipal en Alovera?",
      respuesta:
        "El tipo de gravamen es del 20 %, de los más bajos del Corredor, con los coeficientes máximos que fija el Estado. Si vendes con pérdidas, no se paga.",
    },
    {
      pregunta: "Si heredo la casa de mis padres en Alovera y la vendo, ¿pierdo la bonificación?",
      respuesta:
        "No. La bonificación del 95 % exige que fuera la vivienda habitual del fallecido durante los dos últimos años, pero no obliga a mantenerla, así que puedes venderla.",
    },
    {
      pregunta: "¿Tiene Alovera estación de tren?",
      respuesta:
        "No. La estación de Cercanías más próxima es la de Azuqueca de Henares, a unos 4 km. Hay autobús de ALSA a Madrid.",
    },
  ],

  vecinos: ["azuqueca-de-henares", "cabanillas-del-campo", "guadalajara", "quer"],

  pendiente: ["Revisar con Anderson «Quién compra» y los consejos"],
};
