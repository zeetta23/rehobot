import type { MunicipioSEO } from "./tipos";
import { CONTEXTO_ITP_GUADALAJARA, poblacionINE } from "./comun";

const ORDENANZA = "https://boletin.dguadalajara.es/boletin/pdf/pdf2022_834.pdf";

/**
 * Fuentes verificadas el 2026-11-26:
 * - Sin estadística MIVAU: no se publica precio.
 * - Plusvalía: modificación (BOP nº 60, 28-03-2022): tipo 30 % hasta 18 años,
 *   25 % a los 19, 18 % a partir de 20 (art. 13); tabla propia de
 *   coeficientes (valores RDL 26/2021) que solo baja si el máximo legal es
 *   menor; bonificación herencias vivienda habitual según renta del hogar
 *   respecto al IPREM: 95 % (<1), 75 % (1-2), 50 % (2-3) (art. 14.2).
 *   Sistema de gestión y plazos: NO CONFIRMADOS (ordenanza base no
 *   localizada) → se citan los plazos generales de la ley.
 * - Población INE 1-1-2025: 1.739.
 * - Contexto (web municipal): más de 40 autobuses diarios (22 a Pioz, 10
 *   ASTRA a Chiloeches y Guadalajara, 11 a Alcalá); CP Santa Brígida;
 *   instituto en Chiloeches (IES Peñalba).
 */
export const pozoDeGuadalajara: MunicipioSEO = {
  slug: "pozo-de-guadalajara",
  nombre: "Pozo de Guadalajara",
  provincia: "Guadalajara",
  objetoVenta: "casa",
  publicado: false,
  revisado: "2026-11-26",

  seoTitulo: "Vender casa en Pozo de Guadalajara | Rehobot",
  seoDescripcion:
    "Cómo vender tu casa en Pozo de Guadalajara: plusvalía según años de tenencia, bonificación en herencias según renta y cómo fijar un precio realista.",

  respuestaDirecta:
    "Pozo de Guadalajara es un pueblo de unos 1.700 habitantes entre Chiloeches y Pioz, con autobuses frecuentes a Guadalajara, Alcalá y Pioz. No hay estadística oficial de precios para un municipio de este tamaño, así que el valor de tu casa se fija con ventas comparables reales. La plusvalía municipal depende de los años que hayas tenido la vivienda: 30 %, 25 % o 18 %.",

  poblacion: poblacionINE(1739, "Guadalajara"),

  contexto: [
    {
      titulo: "Muy bien comunicado en autobús",
      texto:
        "Según el ayuntamiento, Pozo supera las 40 expediciones diarias de autobús: a Pioz, a Chiloeches y Guadalajara (línea ASTRA) y a Alcalá de Henares. El autobús a Guadalajara llega al hospital y a la estación de autobuses.",
    },
    {
      titulo: "Colegio en el pueblo, instituto al lado",
      texto:
        "Tiene colegio público (Santa Brígida) y los alumnos de secundaria van al IES Peñalba de Chiloeches.",
    },
    CONTEXTO_ITP_GUADALAJARA,
  ],

  compradores: [
    "Familias de Alcalá y Guadalajara que buscan casa con espacio y buen transporte público.",
    "Compradores que trabajan en Alcalá o Guadalajara y quieren vivir en un pueblo tranquilo.",
  ],

  consejos: [
    "Apoya el precio en ventas reales de Pozo y de Pioz o Chiloeches, no en precios de Alcalá o Guadalajara.",
    "Destaca la frecuencia de autobuses a Alcalá y Guadalajara: aquí es un argumento diferencial.",
    "Revisa cuántos años hace que compraste: el tipo de la plusvalía baja al 25 % a los 19 años y al 18 % a partir de 20.",
  ],

  plusvalia: {
    tipoGravamen: {
      valor: 30,
      periodo: "vigente en 2026 (tenencia de hasta 18 años)",
      fuente: "Ayuntamiento de Pozo de Guadalajara (BOP Guadalajara)",
      url: ORDENANZA,
    },
    coeficientes:
      "El tipo depende de los años de tenencia: 30 % hasta 18 años, 25 % con 19 años y 18 % con 20 o más. El ayuntamiento tiene su propia tabla de coeficientes para el método objetivo y, si el máximo legal es más bajo, aplica el máximo legal. Con carácter general, el plazo es de 30 días hábiles en una compraventa y de seis meses en herencias.",
    bonificacionHerencias:
      "En herencias de la vivienda habitual del fallecido a hijos, cónyuge o padres, la bonificación depende de la renta de quienes convivían: 95 % si es inferior al IPREM, 75 % entre una y dos veces el IPREM y 50 % entre dos y tres veces. Por encima no hay bonificación. Hay que pedirla aportando la declaración de la renta.",
    ordenanzaUrl: ORDENANZA,
  },

  faqs: [
    {
      pregunta: "¿Cuánto es la plusvalía municipal en Pozo de Guadalajara?",
      respuesta:
        "Depende de los años que hayas tenido la vivienda: 30 % hasta 18 años, 25 % con 19 años y 18 % con 20 o más. Si vendes con pérdidas, no se paga.",
    },
    {
      pregunta: "¿Hay bonificación de la plusvalía en herencias en Pozo?",
      respuesta:
        "Sí, para la vivienda habitual del fallecido, pero depende de la renta del hogar: del 95 %, 75 % o 50 % según se esté por debajo de una, dos o tres veces el IPREM.",
    },
  ],

  vecinos: ["chiloeches", "pioz", "los-santos-de-la-humosa", "guadalajara"],

  pendiente: [
    "Plusvalía: localizar la ordenanza base para confirmar gestión y plazos",
    "Revisar con Anderson",
  ],
};
