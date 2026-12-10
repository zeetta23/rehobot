import type { MunicipioSEO } from "./tipos";
import {
  COEFICIENTES_ESTATALES_AUTOMATICOS,
  CONTEXTO_ITP_GUADALAJARA,
  poblacionINE,
} from "./comun";

const ORDENANZA = "https://boletin.dguadalajara.es/boletin/pdf/pdf2022_2007.pdf";

/**
 * Fuentes verificadas el 2026-11-26:
 * - Sin estadística MIVAU: no se publica precio.
 * - Plusvalía: Ordenanza (BOP nº 115, 15-06-2022): tipo 30 %; coeficientes
 *   estatales automáticos (art. 10); bonificación 95 % de oficio en herencias
 *   a familia directa, sin condiciones salvo presentar en plazo (art. 12.1);
 *   declaración y liquidación, 30 días / 6 meses (art. 15).
 * - Población INE 1-1-2025: 1.317.
 * - Contexto (web municipal): 14 km de Guadalajara, 60 de Madrid, junto a la
 *   N-320, con acceso a N-II y R-2; casco + urbanización Sotolargo (años 60);
 *   consultorio en el centro sociocultural; iglesia de San Juan (s. XV).
 */
export const valdeaveruelo: MunicipioSEO = {
  slug: "valdeaveruelo",
  nombre: "Valdeaveruelo",
  provincia: "Guadalajara",
  objetoVenta: "casa",
  publicado: true,
  revisado: "2026-11-26",

  seoTitulo: "Vender casa en Valdeaveruelo y Sotolargo | Rehobot",
  seoDescripcion:
    "Cómo vender tu casa en Valdeaveruelo o en la urbanización Sotolargo: plusvalía municipal, bonificación del 95 % en herencias y cómo fijar un precio realista.",

  respuestaDirecta:
    "Valdeaveruelo es un pueblo de unos 1.300 habitantes a 14 km de Guadalajara, con dos núcleos: el casco y la urbanización Sotolargo. No hay estadística oficial de precios para un municipio de este tamaño, así que el valor de tu casa se fija con ventas comparables reales. La plusvalía municipal tiene un tipo del 30 %, pero en herencias a familia directa se bonifica un 95 % de oficio.",

  poblacion: poblacionINE(1317, "Guadalajara"),

  contexto: [
    {
      titulo: "Casco y urbanización Sotolargo",
      texto:
        "Según el ayuntamiento, Valdeaveruelo tiene dos núcleos: el casco del pueblo y la urbanización Sotolargo, de los años 60, que hoy mantiene el propio ayuntamiento.",
    },
    {
      titulo: "Bien comunicado por carretera",
      texto:
        "Está a 14 km de Guadalajara y unos 60 de Madrid, junto a la N-320, con acceso a la N-II y a la R-2. Tiene consultorio médico en el centro sociocultural.",
    },
    CONTEXTO_ITP_GUADALAJARA,
  ],

  /**
   * Vivienda — verificado el 2026-12-10: INE, Censo de Población y
   * Viviendas 2021, recogido en la ficha municipal 2025 del Instituto de
   * Estadística de Castilla-La Mancha (apartado 4, «Viviendas según uso»):
   * total 742, principales 454, no principales 288.
   */
  vivienda: {
    datos: [
      { etiqueta: "Viviendas familiares", valor: "742" },
      { etiqueta: "Residencia habitual", valor: "61 %" },
      { etiqueta: "Segunda residencia o vacías", valor: "39 %" },
    ],
    texto:
      "Casi cuatro de cada diez viviendas no son residencia habitual, sino segundas residencias o casas vacías. Es un mercado pequeño: compara solo con casas parecidas de tu mismo núcleo.",
    fuente: "INE, Censo de Población y Viviendas 2021 (Junta de Castilla-La Mancha)",
    periodo: "1 de enero de 2021",
    url: "https://estadistica.castillalamancha.es/sites/default/files/fichas_municipales/2025/GUADALAJARA/19300.pdf",
  },

  /**
   * Zonas — verificado el 2026-12-10: POM de Valdeaveruelo (BOP Guadalajara
   * 20-10-2004): https://www.valdeaveruelo.com/wp-content/uploads/POM-VALDEAVERUELO.pdf
   * Modificación Puntual nº 1 del POM (BOP nº 185, 29-09-2025, enlace único
   * en la N-320): https://boletin.dguadalajara.es/boletin/pdf/pdf2025_2863.pdf
   * Población por núcleos (INE, nomenclátor 2025, vía citypopulation.de):
   * Sotolargo 891 de 1.312 hab.
   */
  zonas: [
    {
      titulo: "Casco de Valdeaveruelo",
      texto:
        "El pueblo tradicional, rodeado de pequeñas zonas de chalets aislados, pareados o adosados. Aquí están el ayuntamiento y los servicios del día a día.",
    },
    {
      titulo: "Urbanización Sotolargo",
      texto:
        "Chalets en parcela grande dentro de un encinar, a unos 2 km del pueblo y junto a la N-320. Es donde vive la mayoría de los vecinos del municipio.",
    },
  ],

  compradores: [
    "Familias que buscan chalet o casa con parcela cerca de Guadalajara y de la R-2.",
    "Compradores que teletrabajan y priorizan espacio y tranquilidad.",
  ],

  consejos: [
    "Compara con casas de tu mismo núcleo: Sotolargo y el casco tienen viviendas y compradores distintos.",
    "Ten en regla licencias y ampliaciones: el banco del comprador lo revisará.",
    "Tu comprador pagará un 9 % de ITP (o un tipo reducido si cumple requisitos): tenlo en cuenta al fijar el precio.",
  ],

  plusvalia: {
    tipoGravamen: {
      valor: 30,
      periodo: "vigente desde junio de 2022",
      fuente: "Ayuntamiento de Valdeaveruelo (BOP Guadalajara)",
      url: ORDENANZA,
    },
    coeficientes: `${COEFICIENTES_ESTATALES_AUTOMATICOS} En Valdeaveruelo se presenta declaración en los 30 días hábiles siguientes a la venta y el ayuntamiento emite la liquidación.`,
    bonificacionHerencias:
      "En herencias a hijos, cónyuge o padres hay una bonificación del 95 % que el ayuntamiento aplica de oficio, sin exigir que sea la vivienda habitual ni mantenerla. La condición es presentar la declaración por iniciativa propia y dentro de plazo: seis meses, ampliables a un año.",
    ordenanzaUrl: ORDENANZA,
  },

  faqs: [
    {
      pregunta: "¿Cuánto es la plusvalía municipal en Valdeaveruelo?",
      respuesta:
        "El tipo de gravamen es del 30 %, con los coeficientes máximos que fija el Estado. En herencias a familia directa se bonifica un 95 %.",
    },
    {
      pregunta: "¿Puedo vender una casa heredada en Valdeaveruelo sin perder la bonificación?",
      respuesta:
        "Sí. La bonificación del 95 % no obliga a mantener la vivienda; solo exige presentar la declaración dentro de plazo y sin esperar a un requerimiento.",
    },
  ],

  vecinos: ["galapagos", "torrejon-del-rey", "guadalajara", "yunquera-de-henares"],

  pendiente: ["Revisar con Anderson"],
};
