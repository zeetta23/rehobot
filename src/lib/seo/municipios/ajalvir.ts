import type { MunicipioSEO } from "./tipos";
import { poblacionINE } from "./comun";

const ORDENANZA = "https://bocm.es/boletin/CM_Orden_BOCM/2022/11/16/BOCM-20221116-68.PDF";
const BOCM_COEF_2026 = "https://www.bocm.es/boletin/CM_Orden_BOCM/2026/08/10/BOCM-20260810-35.PDF";

/**
 * Fuentes verificadas el 2026-11-26:
 * - Sin estadística MIVAU (< 25.000 hab.): no se publica precio.
 * - Plusvalía: tipo 30 % desde 17-11-2022 (BOCM 16-11-2022; antes 28 %);
 *   coeficientes: tabla con los máximos estatales 2026 + cláusula de tope
 *   (BOCM 10-08-2026) — ambiguo si sube con el RDL 29/2026, NO detallarlo;
 *   bonificación 80 % herencias: vivienda habitual, heredero empadronado
 *   ≥2 años, si se vende en 3 años se devuelve entera (art. 13);
 *   autoliquidación 30 días hábiles / 6 meses (art. 16).
 * - Población INE 1-1-2025: 4.868.
 * - Contexto: buses 215, 251, 252, 254, 256, N204; 30 km de Madrid y 12 de
 *   Alcalá; hospital de referencia: Torrejón; centro de salud y CP San Blas.
 */
export const ajalvir: MunicipioSEO = {
  slug: "ajalvir",
  nombre: "Ajalvir",
  provincia: "Madrid",
  publicado: true,
  revisado: "2026-11-26",

  seoTitulo: "Vender piso o casa en Ajalvir: plusvalía y precio | Rehobot",
  seoDescripcion:
    "Cómo vender tu vivienda en Ajalvir: plusvalía municipal al 30 %, bonificación del 80 % en herencias (y cuándo se pierde) y cómo fijar un precio realista.",

  respuestaDirecta:
    "Ajalvir es un pueblo de unos 4.900 habitantes entre Torrejón, Daganzo y Paracuellos, a 30 km de Madrid. Al ser pequeño no hay estadística oficial de precios, así que el valor de tu vivienda se fija con ventas comparables reales. La plusvalía municipal tiene un tipo del 30 %; si has heredado, ojo: la bonificación del 80 % se devuelve entera si vendes en los tres años siguientes al fallecimiento.",

  poblacion: poblacionINE(4868, "Madrid"),

  contexto: [
    {
      titulo: "Entre Torrejón y Paracuellos",
      texto:
        "Según el ayuntamiento, Ajalvir está a 30 km de Madrid y a 12 de Alcalá, y limita con Torrejón de Ardoz, Daganzo, Cobeña y Paracuellos. Su hospital de referencia es el de Torrejón.",
    },
    {
      titulo: "Autobús a Madrid, Torrejón y Alcalá",
      texto:
        "No tiene tren. La línea 256 va a Madrid (Canillejas) y hay nocturno, el N204; la 215 conecta con Torrejón y Paracuellos, y las 251, 252 y 254 con Torrejón y Alcalá.",
    },
    {
      titulo: "Servicios de pueblo",
      texto:
        "Tiene centro de salud y colegio público (CP San Blas). Es un mercado pequeño, con pocas ventas al año, en el que el precio hay que justificarlo bien.",
    },
  ],

  /*
   * Vivienda — Dirección General del Catastro, estadística trimestral urbana
   * 3T 2026 (fichero Urbana_T03_2026, municipio INE 28002; metodología en
   * catastro.hacienda.gob.es/documentos/estadisticas/metodologia_trimestrales.pdf).
   * Verificado el 2026-12-10. "Uso residencial" = columna RESIDENCIAL. Los % de
   * antigüedad son sobre todos los inmuebles urbanos con año de construcción
   * (incluye también garajes, trasteros, locales y naves), sin solares ni
   * registros sin dato.
   */
  vivienda: {
    datos: [
      { etiqueta: "Inmuebles de uso residencial", valor: "2.000" },
      { etiqueta: "Inmuebles urbanos construidos desde 2000", valor: "49 %" },
      { etiqueta: "Inmuebles urbanos anteriores a 1980", valor: "8 %" },
    ],
    texto:
      "En Ajalvir, la mitad de los inmuebles urbanos es de 2000 en adelante y solo un 8 % es anterior a 1980. Estas cifras incluyen también las naves y locales de sus polígonos; las viviendas son unas 2.000.",
    fuente: "Dirección General del Catastro",
    periodo: "3T 2026",
    url: "https://www.catastro.hacienda.gob.es/documentos/estadisticas/trimestralesurbana/Urbana_T03_2026.xls",
  },

  /*
   * Zonas — verificado el 2026-12-10:
   * - Plan General de Ajalvir, Memoria (Ayuntamiento, febrero 2023), áreas
   *   homogéneas AH-01 Casco antiguo, AH-02 Ensanche intensivo, AH-03 Ensanche
   *   extensivo (unifamiliares adosadas, pareadas o exentas); urbanización La
   *   Ermita al noreste del casco (comunidad.madrid/transparencia/sites/default/
   *   files/regulation/documents/bloque_i._memoria.pdf).
   */
  zonas: [
    {
      titulo: "Casco antiguo",
      texto:
        "El núcleo histórico, alrededor de la iglesia de la Purísima Concepción y entre las carreteras M-113 y M-114. Es la parte más antigua del pueblo, con las casas tradicionales.",
    },
    {
      titulo: "Ensanche",
      texto:
        "Los crecimientos del siglo XX al oeste de la Avenida de Juan Carlos I, entre el casco y la M-114. Zona ya consolidada y cerca de los servicios.",
    },
    {
      titulo: "Chalets y adosados del borde del casco",
      texto:
        "Alrededor del casco hay zonas de vivienda unifamiliar: adosados, pareados y chalets en parcela, como la urbanización La Ermita, al noreste del pueblo.",
    },
  ],

  compradores: [
    "Familias de Torrejón y del noreste de Madrid que buscan más espacio y tranquilidad.",
    "Personas que trabajan en Torrejón, Paracuellos o los polígonos de la zona.",
  ],

  consejos: [
    "Apoya el precio en ventas reales de Ajalvir y de Daganzo, no en precios de Torrejón.",
    "Si has heredado, calcula bien los plazos: vender antes de tres años desde el fallecimiento obliga a devolver toda la bonificación de la plusvalía.",
    "Indica en el anuncio la parada de autobús más cercana y los minutos en coche a Torrejón y a la R-2.",
    "Prepara el certificado energético, la nota simple y el último recibo del IBI antes de anunciar.",
  ],

  plusvalia: {
    tipoGravamen: {
      valor: 30,
      periodo: "vigente desde el 17-11-2022",
      fuente: "Ayuntamiento de Ajalvir (BOCM)",
      url: ORDENANZA,
    },
    coeficientes:
      "Ajalvir aplica los coeficientes máximos establecidos por el Estado, que recoge en su ordenanza, con una cláusula para aplicar el máximo legal si alguno de sus coeficientes lo superase. Se paga por autoliquidación en los 30 días hábiles siguientes a la venta.",
    bonificacionHerencias:
      "En herencias de la vivienda habitual a hijos, cónyuge o padres hay una bonificación del 80 %, si el heredero lleva al menos dos años empadronado en ella. Si la vivienda se vende en los tres años siguientes al fallecimiento, hay que devolver la bonificación completa. El plazo en herencias es de seis meses, ampliable a un año.",
    ordenanzaUrl: BOCM_COEF_2026,
  },

  faqs: [
    {
      pregunta: "¿Cuánto es la plusvalía municipal en Ajalvir?",
      respuesta:
        "El tipo de gravamen es del 30 % desde noviembre de 2022, con los coeficientes máximos estatales. Se paga por autoliquidación en 30 días hábiles, y si vendes con pérdidas no se paga.",
    },
    {
      pregunta: "He heredado una casa en Ajalvir, ¿puedo venderla sin perder la bonificación?",
      respuesta:
        "La bonificación del 80 % exige que fuera vivienda habitual y que el heredero estuviera empadronado en ella al menos dos años. Si la vendes en los tres años siguientes al fallecimiento, tendrás que devolver la bonificación entera, así que conviene calcular si compensa esperar.",
    },
    {
      pregunta: "¿Cómo se va de Ajalvir a Madrid?",
      respuesta:
        "En autobús con la línea 256 hasta Canillejas, o en coche por la M-113 y la R-2. La línea 215 conecta con Torrejón y Paracuellos.",
    },
  ],

  vecinos: ["daganzo", "torrejon-de-ardoz", "camarma-de-esteruelas"],

  pendiente: [
    "Aclarar si desde el 1-12-2026 aplica los nuevos máximos del RDL 29/2026 (texto ambiguo)",
    "Revisar con Anderson tipo de vivienda y compradores",
  ],
};
