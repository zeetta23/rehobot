import type { MunicipioSEO } from "./tipos";
import {
  COEFICIENTES_ESTATALES_AUTOMATICOS,
  CONTEXTO_ITP_GUADALAJARA,
  poblacionINE,
} from "./comun";

const ORDENANZA = "https://boletin.dguadalajara.es/boletin/pdf/pdf2025_443.pdf";

/**
 * Fuentes verificadas el 2026-11-26:
 * - Sin estadística MIVAU: no se publica precio.
 * - Plusvalía: texto refundido (BOP nº 32, 17-02-2025): tipo 30 % (desde
 *   1-1-2020); coeficientes estatales automáticos (art. 10.6.2; tabla 2026 en
 *   BOP 12-01-2026); SIN bonificaciones (art. 12); declaración y
 *   liquidación, 30 días / 6 meses; recaudación delegada en la Diputación.
 * - Población INE 1-1-2025: 1.737.
 * - Contexto (web municipal): Mirador de la Alcarria (16 pueblos del valle);
 *   antigua iglesia-palacio de los Mendoza (Lista Roja Hispania Nostra);
 *   torreón medieval; tres núcleos, entre ellos la urbanización La Beltraneja.
 */
export const trijueque: MunicipioSEO = {
  slug: "trijueque",
  nombre: "Trijueque",
  provincia: "Guadalajara",
  objetoVenta: "casa",
  publicado: true,
  revisado: "2026-11-26",

  seoTitulo: "Vender casa en Trijueque (Guadalajara) | Rehobot",
  seoDescripcion:
    "Cómo vender tu casa en Trijueque o La Beltraneja: plusvalía municipal al 30 % sin bonificaciones, impuestos del comprador y cómo fijar un precio realista.",

  respuestaDirecta:
    "Trijueque es un municipio de unos 1.700 habitantes en la Alcarria, más allá de Guadalajara, con tres núcleos, entre ellos la urbanización La Beltraneja. No hay estadística oficial de precios para un municipio de este tamaño, así que el valor de tu casa se fija con ventas comparables reales. La plusvalía municipal tiene un tipo del 30 % y no hay ninguna bonificación, tampoco en herencias.",

  poblacion: poblacionINE(1737, "Guadalajara"),

  contexto: [
    {
      titulo: "El Mirador de la Alcarria",
      texto:
        "Desde el Mirador de la Alcarria se ven hasta dieciséis pueblos del valle del Henares. El pueblo conserva un torreón de la muralla medieval y la antigua iglesia, que fue palacio de los Mendoza.",
    },
    {
      titulo: "Tres núcleos",
      texto:
        "El municipio tiene tres núcleos, entre ellos la urbanización La Beltraneja. Las casas de la urbanización y las del pueblo tienen compradores y precios distintos.",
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
      { etiqueta: "Viviendas en el Catastro", valor: "1.491" },
      { etiqueta: "Unifamiliares (casas y chalets)", valor: "83 %" },
      { etiqueta: "Construidas desde el año 2000", valor: "32 %" },
      { etiqueta: "Anteriores a 1980", valor: "9 %" },
    ],
    texto:
      "Ocho de cada diez viviendas son unifamiliares y, a diferencia de otros pueblos de la zona, la mayoría se construyó en los años 80 y 90. Muchas casas tienen ya 30 o 40 años, así que el estado y las reformas hechas pesan mucho en el precio.",
    fuente: "Dirección General del Catastro",
    periodo: "2019",
    url: "https://www.catastro.hacienda.gob.es/documentos/estadisticas/extenionocupacion/2019/aant_m19.xlsx",
  },

  /*
   * Zonas — fuentes verificadas el 2026-12-10:
   * - Proyecto educativo del CEIP San Bernabé (JCCM): km 78 de la A-2, 22 km de
   *   Guadalajara, urbanizaciones La Beltraneja y Mirador del Cid escolarizadas en el
   *   colegio del pueblo: https://ceip-sanbernabe.centros.castillalamancha.es/sites/ceip-sanbernabe.centros.castillalamancha.es/files/descargas/proyecto_educativo.pdf
   * - El Decano de Guadalajara, 06-10-2024 (La Beltraneja a más de 4 km y Mirador del
   *   Cid a unos 2 km del casco; servicios de La Beltraneja; recepción de ambas
   *   urbanizaciones sin terminar a principios de los 2000; sin depuración desde 2003;
   *   Sector 9 sin terminar; apoyo de agua en verano; sin transporte urbano):
   *   https://eldecanodeguadalajara.com/index.php/news/9650/trijueque-y-la-beltraneja-la-historia-de-una-herida-abierta-por-el-ladrillazo-y-la-especulaci%C3%B3n/
   * - Web municipal (tres núcleos): https://www.trijueque.es
   */
  zonas: [
    {
      titulo: "Trijueque pueblo",
      texto:
        "El casco tradicional, junto al km 78 de la A-2 y a unos 22 km de Guadalajara. Aquí está el colegio público, al que van también los niños de las urbanizaciones.",
    },
    {
      titulo: "Urbanización La Beltraneja",
      texto:
        "Es el núcleo con más vecinos, a más de 4 km del pueblo, con casas con jardín de los años 80 y 90. Tiene tiendas, consultorio y farmacia. Si vendes aquí, el comprador suele preguntar por la depuradora y por el Sector 9, que según la prensa local siguen pendientes: conviene tener a mano qué dice el ayuntamiento.",
    },
    {
      titulo: "Urbanización El Mirador del Cid",
      texto:
        "Urbanización de finales de los 80 y principios de los 90, a unos 2 km del casco. Como La Beltraneja, el ayuntamiento la recibió sin terminar a principios de los 2000.",
    },
  ],

  compradores: [
    "Familias de Guadalajara que buscan casa con parcela a un precio más bajo, cerca de la A-2.",
    "Compradores que buscan una casa en la Alcarria con vistas y tranquilidad.",
  ],

  consejos: [
    "Compara con casas de tu mismo núcleo: no valen lo mismo en el pueblo que en La Beltraneja.",
    "Si has heredado, recuerda que en Trijueque no hay bonificación de la plusvalía: inclúyela entera en tus cuentas.",
    "Tu comprador pagará un 9 % de ITP (o un tipo reducido si cumple requisitos): tenlo en cuenta al fijar el precio.",
  ],

  plusvalia: {
    tipoGravamen: {
      valor: 30,
      periodo: "vigente desde el 1-1-2020",
      fuente: "Ayuntamiento de Trijueque (BOP Guadalajara)",
      url: ORDENANZA,
    },
    coeficientes: `${COEFICIENTES_ESTATALES_AUTOMATICOS} En Trijueque se presenta declaración en los 30 días hábiles siguientes a la venta y la liquidación la cobra la Diputación de Guadalajara.`,
    bonificacionHerencias:
      "La ordenanza de Trijueque dice expresamente que no se establecen bonificaciones, así que los herederos pagan la plusvalía completa. El plazo en herencias es de seis meses, ampliable a un año.",
    ordenanzaUrl: ORDENANZA,
  },

  faqs: [
    {
      pregunta: "¿Cuánto es la plusvalía municipal en Trijueque?",
      respuesta:
        "El tipo de gravamen es del 30 %, con los coeficientes máximos que fija el Estado, y no hay bonificaciones. Si vendes con pérdidas, no se paga.",
    },
    {
      pregunta: "¿Hay bonificación de la plusvalía en herencias en Trijueque?",
      respuesta:
        "No. La ordenanza de Trijueque no establece ninguna bonificación, tampoco para herencias.",
    },
  ],

  vecinos: ["torija", "brihuega", "tortola-de-henares", "guadalajara"],

  pendiente: ["Revisar con Anderson (acceso desde la A-2, servicios del pueblo)"],
};
