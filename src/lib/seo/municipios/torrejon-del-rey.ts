import type { MunicipioSEO } from "./tipos";
import {
  COEFICIENTES_ESTATALES_AUTOMATICOS,
  CONTEXTO_ITP_GUADALAJARA,
  poblacionINE,
} from "./comun";

const ORDENANZA = "https://boletin.dguadalajara.es/boletin/pdf/pdf2022_1128.pdf";

/**
 * Fuentes verificadas el 2026-11-26:
 * - Sin estadística MIVAU: no se publica precio.
 * - Plusvalía: Ordenanza (BOP nº 75, 20-04-2022, vigente desde 21-04-2022):
 *   tipo 30 %; coeficientes estatales automáticos (art. 10.3); bonificación
 *   95 % de oficio en herencias a familia de primer grado, sin condiciones
 *   salvo presentar en plazo (art. 12.1); declaración y liquidación, 30 días /
 *   6 meses (art. 15).
 * - Población INE 1-1-2025: 6.435.
 * - Contexto: urbanización Parque de las Castillas (BOP 2023); CEIP Crecemos
 *   Juntos, CEIP Las Castillas e IESO Alcolea de Torote (JCCM); N-320.
 */
export const torrejonDelRey: MunicipioSEO = {
  slug: "torrejon-del-rey",
  nombre: "Torrejón del Rey",
  provincia: "Guadalajara",
  objetoVenta: "casa",
  publicado: true,
  revisado: "2026-11-26",

  seoTitulo: "Vender casa en Torrejón del Rey y Las Castillas | Rehobot",
  seoDescripcion:
    "Cómo vender tu casa en Torrejón del Rey o Parque de las Castillas: plusvalía al 30 %, bonificación del 95 % en herencias y cómo fijar un precio realista.",

  respuestaDirecta:
    "Torrejón del Rey es un municipio de unos 6.400 habitantes en Guadalajara, junto a Camarma y Valdeavero, con el pueblo y la urbanización Parque de las Castillas. No hay estadística oficial de precios para un municipio de este tamaño, así que el valor de tu casa se fija con ventas comparables reales. La plusvalía municipal tiene un tipo del 30 %, pero en herencias a familia directa se bonifica un 95 % de oficio.",

  poblacion: poblacionINE(6435, "Guadalajara"),

  contexto: [
    {
      titulo: "Pueblo y Parque de las Castillas",
      texto:
        "Además del casco, junto a la N-320, el municipio tiene la urbanización Parque de las Castillas. Las casas de cada zona tienen compradores y precios distintos.",
    },
    {
      titulo: "Colegios e instituto",
      texto:
        "Tiene dos colegios públicos (Crecemos Juntos y Las Castillas) y un instituto de secundaria (IESO Alcolea de Torote), algo poco habitual en un municipio de su tamaño.",
    },
    CONTEXTO_ITP_GUADALAJARA,
  ],

  /**
   * Vivienda — verificado el 2026-12-10: INE, Censo de Población y
   * Viviendas 2021, recogido en la ficha municipal 2025 del Instituto de
   * Estadística de Castilla-La Mancha (apartado 4, «Viviendas según uso»):
   * total 3.337, principales 2158, no principales 1179.
   */
  vivienda: {
    datos: [
      { etiqueta: "Viviendas familiares", valor: "3.337" },
      { etiqueta: "Residencia habitual", valor: "65 %" },
      { etiqueta: "Segunda residencia o vacías", valor: "35 %" },
    ],
    texto:
      "Más de un tercio de las viviendas no son residencia habitual, sino segundas residencias o casas vacías. Conviene comparar tu casa con ventas de tu misma zona y explicar bien por qué sirve para vivir todo el año.",
    fuente: "INE, Censo de Población y Viviendas 2021 (Junta de Castilla-La Mancha)",
    periodo: "1 de enero de 2021",
    url: "https://estadistica.castillalamancha.es/sites/default/files/fichas_municipales/2025/GUADALAJARA/19280.pdf",
  },

  /**
   * Zonas — verificado el 2026-12-10:
   * - Parque de las Castillas: eldiario.es (agosto 2024)
   *   https://www.eldiario.es/castilla-la-mancha/provincias/guadalajara/torrejon-rey-problemas-agua-pueblos-desarrollaron-gracias-grandes-urbanizaciones_1_11582550.html
   *   y CEIP Las Castillas https://www.ceiplascastillas.com/donde-estamos/
   * - Señorío de Muriel: BOP Guadalajara nº 136, 20-07-2026 (cesión de parcela
   *   en el sector «Ampliación del Señorío de Muriel» para centro de salud)
   *   https://boletin.dguadalajara.es/boletin/pdf/pdf2026_1919.pdf
   */
  zonas: [
    {
      titulo: "Torrejón pueblo",
      texto:
        "El casco tradicional, junto a la N-320, con el ayuntamiento y los servicios municipales.",
    },
    {
      titulo: "Parque de las Castillas",
      texto:
        "La gran urbanización de chalets, a ambos lados de la N-320 y a unos 6 km del casco, en el límite con la Comunidad de Madrid. Nació como zona de segunda residencia y hoy tiene colegio público propio.",
    },
    {
      titulo: "Señorío de Muriel",
      texto:
        "Urbanización residencial junto a la N-320 que ha crecido con una ampliación. El ayuntamiento ha cedido allí una parcela a la Junta para construir un centro de salud.",
    },
  ],

  compradores: [
    "Familias de Alcalá, Torrejón de Ardoz o Guadalajara que buscan casa con parcela y colegios cerca.",
    "Compradores que prefieren vivir en Guadalajara, más barato, trabajando en el lado de Madrid.",
  ],

  consejos: [
    "Compara con casas de tu misma zona: el pueblo y Parque de las Castillas no se valoran igual.",
    "Ten en regla licencias y ampliaciones: el banco del comprador lo revisará.",
    "Tu comprador pagará un 9 % de ITP (o un tipo reducido si cumple requisitos): tenlo en cuenta al fijar el precio.",
  ],

  plusvalia: {
    tipoGravamen: {
      valor: 30,
      periodo: "vigente desde abril de 2022",
      fuente: "Ayuntamiento de Torrejón del Rey (BOP Guadalajara)",
      url: ORDENANZA,
    },
    coeficientes: `${COEFICIENTES_ESTATALES_AUTOMATICOS} En Torrejón del Rey se presenta declaración en los 30 días hábiles siguientes a la venta y el ayuntamiento emite la liquidación.`,
    bonificacionHerencias:
      "En herencias a hijos, padres o cónyuge hay una bonificación del 95 % que se aplica de oficio, sin exigir que sea la vivienda habitual ni mantenerla. La condición es presentar la declaración por iniciativa propia y dentro de plazo: seis meses, ampliables a un año.",
    ordenanzaUrl: ORDENANZA,
  },

  faqs: [
    {
      pregunta: "¿Cuánto es la plusvalía municipal en Torrejón del Rey?",
      respuesta:
        "El tipo de gravamen es del 30 %, con los coeficientes máximos que fija el Estado. Si vendes con pérdidas, no se paga.",
    },
    {
      pregunta: "¿Puedo vender una casa heredada en Torrejón del Rey sin perder la bonificación?",
      respuesta:
        "Sí. La bonificación del 95 % no obliga a mantener la vivienda; solo exige presentar la declaración en plazo y sin esperar a un requerimiento.",
    },
  ],

  vecinos: ["camarma-de-esteruelas", "valdeavero", "galapagos", "valdeaveruelo"],

  pendiente: ["Confirmar transporte y distancias (web municipal inaccesible)", "Revisar con Anderson"],
};
