import type { MunicipioSEO } from "./tipos";
import {
  COEFICIENTES_ESTATALES_AUTOMATICOS,
  CONTEXTO_ITP_GUADALAJARA,
  poblacionINE,
} from "./comun";

const ORDENANZA =
  "https://yunqueradehenares.sedelectronica.es/preview-document/8484f1e2-3367-4731-98dd-71cf57603d4a";

/**
 * Fuentes verificadas el 2026-11-26:
 * - Sin estadística MIVAU (menos de 25.000 habitantes): no se publica precio.
 * - Plusvalía: Ordenanza IIVTNU (BOP Guadalajara nº 171, 6-9-2022): tipo 20 %;
 *   coeficientes máximos estatales automáticos (art. 7.3); bonificación "hasta
 *   el 95 %" mortis causa a familiares de primer grado (art. 9.1);
 *   autoliquidación 30 días hábiles / declaración 6 meses herencias (art. 12).
 * - Población INE 1-1-2025: 4.706.
 * - Contexto: 14 km de Guadalajara y ~65 km de Madrid por CM-101 o A-2/R-2
 *   (salida 54); estación de tren en la línea convencional Madrid-Barcelona
 *   (no es Cercanías).
 */
export const yunqueraDeHenares: MunicipioSEO = {
  slug: "yunquera-de-henares",
  nombre: "Yunquera de Henares",
  provincia: "Guadalajara",
  publicado: true,
  revisado: "2026-11-26",

  seoTitulo: "Vender piso o casa en Yunquera de Henares | Rehobot",
  seoDescripcion:
    "Cómo vender tu vivienda en Yunquera de Henares: plusvalía municipal al 20 %, bonificación en herencias, impuestos del comprador y a quién le interesa comprar aquí.",

  respuestaDirecta:
    "Yunquera de Henares es un municipio de unos 4.700 habitantes a 14 km de Guadalajara, con tren directo a Madrid por la línea convencional. Al no superar los 25.000 habitantes, el Ministerio no publica un valor tasado propio, así que el precio hay que fijarlo con ventas comparables reales del pueblo y de alrededor. La plusvalía municipal tiene un tipo del 20 %, de los más bajos de la zona.",

  poblacion: poblacionINE(4706, "Guadalajara"),

  contexto: [
    {
      titulo: "Sin estadística oficial de precios",
      texto:
        "Los datos públicos de tasación del Ministerio solo cubren municipios de más de 25.000 habitantes. En pueblos como Yunquera el precio se fija comparando con ventas reales recientes del propio municipio y de los cercanos, y conviene desconfiar de medias de portales con pocos anuncios.",
    },
    {
      titulo: "Conexiones",
      texto:
        "Está a 14 km de Guadalajara y unos 65 km de Madrid, por la CM-101 o la A-2 / R-2 (salida 54). Tiene estación en la línea de tren convencional Madrid-Barcelona, con trenes diarios hacia Guadalajara, Alcalá y Madrid-Chamartín, aunque no es parada de Cercanías.",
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
      { etiqueta: "Viviendas en el Catastro", valor: "2.109" },
      { etiqueta: "Unifamiliares (casas y chalets)", valor: "60 %" },
      { etiqueta: "Construidas desde el año 2000", valor: "57 %" },
      { etiqueta: "Anteriores a 1980", valor: "28 %" },
    ],
    texto:
      "Yunquera tiene un parque mixto: seis de cada diez viviendas son casas y cuatro son pisos, con mucha obra de 2000 en adelante pero también casi un 30 % anterior a 1980. Para fijar el precio, compara solo con viviendas del mismo tipo y de una época parecida.",
    fuente: "Dirección General del Catastro",
    periodo: "2019",
    url: "https://www.catastro.hacienda.gob.es/documentos/estadisticas/extenionocupacion/2019/aant_m19.xlsx",
  },

  /*
   * Zonas — fuentes verificadas el 2026-12-10:
   * - Nota de prensa del Ayuntamiento, pleno 25-06-2026 (CEIP Virgen de la Granja;
   *   Sector 4 entre el entorno del colegio y la calle Quevedo, PAU resuelto para
   *   buscar nuevo urbanizador): https://www.yunqueradehenares.com/wp-content/uploads/2026/07/Nota-de-Prensa-_PLENO-ORDINARIO-DEL-25-DE-JUNIO-DE-2026.pdf
   * - Nota de prensa del Ayuntamiento, agosto 2026 (petición a Renfe de pantallas
   *   acústicas, «viviendas muy próximas a la línea»): https://www.yunqueradehenares.com/wp-content/uploads/2026/08/Nota-de-Prensa-RENFE-peticion-medidas-contra-ruidos.pdf
   * - BOP Guadalajara 2025 (Sector 1: vivienda unifamiliar aislada o adosada, 2 plantas):
   *   https://boletin.dguadalajara.es/boletin/pdf/pdf2025_2825.pdf ; bases para nuevo
   *   agente urbanizador del S-1 (agosto 2026): https://boletin.dguadalajara.es/boletin/pdf/pdf2026_2204.pdf
   */
  zonas: [
    {
      titulo: "Casco de Yunquera",
      texto:
        "Yunquera tiene un único núcleo, donde están todas las viviendas y los servicios, como el colegio Virgen de la Granja. Conviven casas de pueblo, pisos y viviendas más recientes.",
    },
    {
      titulo: "Cerca de la vía del tren",
      texto:
        "El pueblo tiene estación en la línea Madrid-Guadalajara-Sigüenza. Hay viviendas muy cerca de la vía, y en 2026 el ayuntamiento pidió a Renfe pantallas contra el ruido de los trenes de viajeros y mercancías.",
    },
    {
      titulo: "Ampliaciones pendientes (Sectores 1 y 4)",
      texto:
        "Son dos zonas de crecimiento que llevan años paradas y que el ayuntamiento intenta reactivar en 2026. En el Sector 1 el plan prevé sobre todo casas unifamiliares de dos plantas, aisladas o adosadas. Si salen adelante, habrá más oferta nueva en el pueblo.",
    },
  ],

  compradores: [
    "Familias de Guadalajara y del Corredor que buscan más espacio y tranquilidad a pocos minutos de la capital.",
    "Personas que trabajan en Guadalajara o en los polígonos de la A-2 y prefieren vivir en un pueblo.",
  ],

  consejos: [
    "Con pocas ventas al año, un precio de salida alto puede tener el anuncio parado meses: apóyalo en ventas comparables reales, no en medias de portales.",
    "Tu comprador pagará un 9 % de ITP (o un tipo reducido si cumple requisitos), que hay que sumar al precio cuando hace sus cuentas.",
    "Ten listos el certificado energético, la nota simple y el último IBI antes de anunciar.",
  ],

  plusvalia: {
    tipoGravamen: {
      valor: 20,
      periodo: "vigente desde septiembre de 2022",
      fuente: "Ayuntamiento de Yunquera de Henares (BOP Guadalajara)",
      url: ORDENANZA,
    },
    coeficientes: `${COEFICIENTES_ESTATALES_AUTOMATICOS} En una compraventa se presenta autoliquidación en los 30 días hábiles siguientes.`,
    bonificacionHerencias:
      "La ordenanza prevé una bonificación de hasta el 95 % en herencias a favor de hijos, cónyuge y padres. Como el texto no detalla cómo se gradúa, conviene confirmar con el ayuntamiento el porcentaje aplicable antes de vender. En herencias el plazo para presentar la declaración es de seis meses, ampliable a un año.",
    ordenanzaUrl: ORDENANZA,
  },

  faqs: [
    {
      pregunta: "¿Cuánto vale una vivienda en Yunquera de Henares?",
      respuesta:
        "No hay estadística oficial de precios para municipios de este tamaño. El valor se estima comparando con ventas reales recientes en Yunquera y alrededores, teniendo en cuenta superficie, estado y si es piso o casa. Te lo calculamos gratis.",
    },
    {
      pregunta: "¿Cuánto es la plusvalía municipal en Yunquera?",
      respuesta:
        "El tipo de gravamen es del 20 % y se aplican los coeficientes máximos estatales. En una compraventa se paga por autoliquidación en los 30 días hábiles siguientes a la firma.",
    },
    {
      pregunta: "¿Hay tren de Yunquera a Madrid?",
      respuesta:
        "Sí, Yunquera tiene estación en la línea convencional Madrid-Barcelona, con trenes diarios que pasan por Guadalajara y Alcalá hasta Madrid-Chamartín. No es una estación de Cercanías.",
    },
  ],

  vecinos: ["guadalajara", "azuqueca-de-henares"],
  objetoVenta: "piso",

  pendiente: [
    "Revisar con Anderson; tenemos un inmueble en Yunquera: usarlo como caso real cuando se venda",
    "Confirmar con el ayuntamiento el % real de la bonificación en herencias",
  ],
};
