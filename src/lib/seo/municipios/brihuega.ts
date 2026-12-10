import type { MunicipioSEO } from "./tipos";
import { COEFICIENTES_ESTATALES_AUTOMATICOS, ITP_CLM_URL, poblacionINE } from "./comun";

const ORDENANZA = "https://boletin.dguadalajara.es/boletin/pdf/pdf2022_1541.pdf";
const CORRECCION = "https://boletin.dguadalajara.es/boletin/pdf/pdf2022_2838.pdf";
const DECRETO_ZONAS =
  "https://docm.jccm.es/docm/descargarArchivo.do?ruta=2021/10/25/pdf/2021_11440.pdf&tipo=rutaDocm";

/**
 * Fuentes verificadas el 2026-11-26:
 * - Sin estadística MIVAU: no se publica precio.
 * - Plusvalía: Ordenanza (BOP nº 94, 17-05-2022) + corrección (BOP nº 168,
 *   01-09-2022): tipo 26 %; coeficientes estatales automáticos (art. 7.3;
 *   tabla 2026 en BOP 26-01-2026); bonificación 90 % vivienda habitual
 *   (convivencia 2 años, familia de primer grado) y 50 % resto de bienes, sin
 *   permanencia (art. 5); declaración y liquidación, 30 días / 6 meses.
 * - ITP: Brihuega está en zona GU-2 "extrema despoblación" (Decreto
 *   108/2021): primera vivienda habitual al 3 % (art. 19.2 Ley 8/2013 CLM).
 *   No confirmado si se aplican también el tope de 240.000 € y la hipoteca
 *   >50 % → texto prudente.
 * - Población INE 1-1-2025: 2.826.
 * - Contexto (web municipal): a 90 km de Madrid, A-2 salida 73, bus a
 *   Guadalajara; castillo de la Piedra Bermeja, murallas, Real Fábrica de
 *   Paños (1750, hoy hotel); lavanda; centro de salud; colegio e instituto.
 */
export const brihuega: MunicipioSEO = {
  slug: "brihuega",
  nombre: "Brihuega",
  provincia: "Guadalajara",
  objetoVenta: "casa",
  publicado: true,
  revisado: "2026-11-26",

  seoTitulo: "Vender casa en Brihuega: plusvalía e impuestos | Rehobot",
  seoDescripcion:
    "Cómo vender tu casa en Brihuega: plusvalía al 26 % con bonificación del 90 % en herencias, ITP reducido para el comprador por zona de despoblación y cómo fijar el precio.",

  respuestaDirecta:
    "Brihuega, el jardín de la Alcarria, tiene unos 2.800 habitantes y está a unos 90 km de Madrid por la A-2. No hay estadística oficial de precios para un municipio de este tamaño, así que el valor de tu casa se fija con ventas comparables reales. Tiene una ventaja para vender: al estar en zona de extrema despoblación, quien compra su primera vivienda habitual puede pagar solo un 3 % de impuesto en lugar del 9 % general.",

  poblacion: poblacionINE(2826, "Guadalajara"),

  contexto: [
    {
      titulo: "Impuesto reducido para el comprador",
      texto:
        "Brihuega está clasificada por Castilla-La Mancha como zona de extrema despoblación. Por eso, la compra de la primera vivienda habitual puede tributar al 3 % de Impuesto de Transmisiones Patrimoniales, frente al 9 % general, si el comprador cumple los requisitos. Es un argumento de peso para atraer compradores.",
    },
    {
      titulo: "El jardín de la Alcarria",
      texto:
        "Conocida por sus campos de lavanda, conserva el castillo de la Piedra Bermeja, sus murallas medievales y la Real Fábrica de Paños, fundada por Fernando VI en 1750 y hoy convertida en hotel.",
    },
    {
      titulo: "Pueblo con servicios",
      texto:
        "Tiene centro de salud, colegio público con comedor y transporte, e instituto. Está a unos 90 km de Madrid, con acceso por la A-2 (salida 73) y autobús a Guadalajara.",
    },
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
      { etiqueta: "Viviendas en el Catastro", valor: "3.254" },
      { etiqueta: "Unifamiliares (casas y chalets)", valor: "70 %" },
      { etiqueta: "Construidas desde el año 2000", valor: "15 %" },
      { etiqueta: "Anteriores a 1980", valor: "62 %" },
    ],
    texto:
      "Es un parque antiguo: más de seis de cada diez viviendas son anteriores a 1980 y solo el 15 % se construyó desde el año 2000. En casas antiguas, el estado, las reformas hechas y sus licencias pesan mucho en el precio.",
    fuente: "Dirección General del Catastro",
    periodo: "2019",
    url: "https://www.catastro.hacienda.gob.es/documentos/estadisticas/extenionocupacion/2019/aant_m19.xlsx",
  },

  /*
   * Zonas — fuentes verificadas el 2026-12-10:
   * - BOP Guadalajara 26-12-2025, ordenanza de tráfico (casco histórico con calles
   *   estrechas y pendientes pronunciadas): https://boletin.dguadalajara.es/boletin/pdf/pdf2025_3990.pdf
   * - Web municipal: https://brihuega.es/municipio/ ; Romancos (10 km, 151 vecinos en
   *   padrón): https://brihuega.es/pueblos/romancos/ ; Tomellosa (~15 km, 40 vecinos,
   *   consultorio, bus): https://brihuega.es/pueblos/tomellosa/ ; Valdesaz:
   *   https://brihuega.es/pueblos/valdesaz/ ; Villaviciosa de Tajuña:
   *   https://brihuega.es/pueblos/villaviciosa-de-tajuna/
   * - Romancos EATIM (Decreto 2/2003 JCCM): https://www.boe.es/boe/dias/2003/02/08/pdfs/A05203-05204.pdf
   */
  zonas: [
    {
      titulo: "Casco histórico de Brihuega",
      texto:
        "Casco amurallado de calles muy estrechas y con mucha pendiente, donde están los servicios del municipio. Muchas casas son antiguas, y el acceso en coche y el aparcamiento son puntos que el comprador mira.",
    },
    {
      titulo: "Romancos",
      texto:
        "Pedanía a unos 10 km de Brihuega, con unos 150 vecinos en el padrón. Desde 2003 es entidad local menor, con cierta gestión propia.",
    },
    {
      titulo: "Pedanías pequeñas",
      texto:
        "Brihuega tiene quince núcleos. Muchos, como Tomellosa, Valdesaz o Villaviciosa de Tajuña, son pueblos de pocas decenas de vecinos con casas de pueblo y pocos servicios propios, y se venden sobre todo como segunda residencia o casa de campo.",
    },
  ],

  compradores: [
    "Jóvenes y familias que compran su primera vivienda y pueden aprovechar el ITP reducido.",
    "Compradores de Madrid y Guadalajara que buscan casa en la Alcarria como primera o segunda residencia.",
  ],

  consejos: [
    "Menciona en el anuncio el ITP reducido para primera vivienda: muchos compradores no lo conocen.",
    "Con pocas ventas al año, apoya el precio en ventas reales de Brihuega y pueblos parecidos de la Alcarria.",
    "En casas antiguas del casco, ten claras las reformas hechas y sus licencias.",
  ],

  plusvalia: {
    tipoGravamen: {
      valor: 26,
      periodo: "vigente desde mayo de 2022",
      fuente: "Ayuntamiento de Brihuega (BOP Guadalajara)",
      url: ORDENANZA,
    },
    coeficientes: `${COEFICIENTES_ESTATALES_AUTOMATICOS} En Brihuega se presenta declaración en los 30 días hábiles siguientes a la venta y el ayuntamiento emite la liquidación.`,
    bonificacionHerencias:
      "En herencias hay una bonificación del 90 % para la vivienda familiar, si el cónyuge, los hijos o los padres convivieron con el fallecido los dos años anteriores, y del 50 % para el resto de bienes. No exige mantener lo heredado, así que no se pierde si lo vendes. Hay que pedirla dentro del plazo de declaración: seis meses, ampliables a un año.",
    ordenanzaUrl: CORRECCION,
  },

  faqs: [
    {
      pregunta: "¿Qué impuesto paga el comprador de una casa en Brihuega?",
      respuesta:
        "Con carácter general, el 9 % de Impuesto de Transmisiones Patrimoniales de Castilla-La Mancha. Pero al estar Brihuega en zona de extrema despoblación, la compra de la primera vivienda habitual puede tributar al 3 % si se cumplen los requisitos de la ley.",
    },
    {
      pregunta: "¿Cuánto es la plusvalía municipal en Brihuega?",
      respuesta:
        "El tipo de gravamen es del 26 %, con los coeficientes máximos que fija el Estado. En herencias hay bonificación del 90 % para la vivienda familiar y del 50 % para otros bienes.",
    },
  ],

  vecinos: ["torija", "trijueque", "guadalajara"],

  pendiente: [
    `Confirmar requisitos del ITP al 3 % (tope de valor e hipoteca) — Ley 8/2013 ${ITP_CLM_URL} y zonas ${DECRETO_ZONAS}`,
    "Revisar con Anderson",
  ],
};
