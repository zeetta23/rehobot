import type { MunicipioSEO } from "./tipos";
import { poblacionINE } from "./comun";

const ORDENANZA_BASE = "https://www.valverdedealcala.es/descargas/ordenanza4.pdf";
const MODIFICACION_2022 = "https://www.bocm.es/boletin/CM_Orden_BOCM/2022/03/31/BOCM-20220331-47.PDF";

/**
 * Fuentes verificadas el 2026-11-26:
 * - Sin estadística MIVAU: no se publica precio.
 * - Plusvalía: ordenanza nº 4 (2001) + modificación BOCM 31-03-2022: tipo
 *   20 % (art. 13); coeficientes máximos estatales con tabla copiada (texto
 *   ambiguo sobre subidas); coeficiente reductor del 15 % sobre el valor del
 *   suelo (art. 8); declaración, 30 días hábiles / 6 meses (arts. 17-18).
 *   Bonificación en herencias: no localizada → NO se afirma nada.
 * - Población INE 1-1-2025: 565.
 * - Contexto: bus 232 (Alcalá-Torres) en expediciones "v"; acceso por N-II,
 *   M-300 y M-204; Finca de los Ángeles, iglesia de Santo Tomás; CRA Amigos
 *   de la Paz; centro de salud municipal (L-X-V).
 */
export const valverdeDeAlcala: MunicipioSEO = {
  slug: "valverde-de-alcala",
  nombre: "Valverde de Alcalá",
  provincia: "Madrid",
  objetoVenta: "casa",
  publicado: true,
  revisado: "2026-11-26",

  seoTitulo: "Vender casa en Valverde de Alcalá (Madrid) | Rehobot",
  seoDescripcion:
    "Cómo vender tu casa en Valverde de Alcalá: plusvalía municipal al 20 % con reducción del valor del suelo y cómo fijar un precio realista en un pueblo pequeño.",

  respuestaDirecta:
    "Valverde de Alcalá es uno de los pueblos más pequeños de la zona, con unos 560 habitantes, junto a Villalbilla y Torres de la Alameda. Aquí se venden muy pocas casas al año y no hay estadística oficial de precios, así que el valor de la tuya se fija con ventas comparables reales del entorno. La plusvalía municipal tiene un tipo del 20 %, con una reducción del 15 % sobre el valor del suelo.",

  poblacion: poblacionINE(565, "Madrid"),

  contexto: [
    {
      titulo: "Pequeño y tranquilo",
      texto:
        "Con algo más de 500 habitantes (INE, 2025), Valverde es un pueblo de campiña. Se llega desde la N-II por la carretera del Gurugú (M-300) y la M-204 hacia Villalbilla, y algunas expediciones de la línea de autobús 232 (Alcalá-Torres de la Alameda) paran en él.",
    },
    {
      titulo: "Patrimonio y servicios",
      texto:
        "Tiene la Finca de los Ángeles, un antiguo convento con almazara, y la iglesia de Santo Tomás Apóstol. Cuenta con colegio rural agrupado y consulta médica municipal tres días por semana.",
    },
  ],

  /**
   * Vivienda — verificado el 2026-12-10: INE, Censo de Población y
   * Viviendas 2021, explotación de la Comunidad de Madrid (datos abiertos,
   * «Viviendas familiares convencionales por tipo de vivienda. Municipios»):
   * total 294, principales 212, no principales 82. Datos redondeados a
   * múltiplos de 3 por secreto estadístico.
   */
  vivienda: {
    datos: [
      { etiqueta: "Viviendas familiares", valor: "294" },
      { etiqueta: "Residencia habitual", valor: "72 %" },
      { etiqueta: "Segunda residencia o vacías", valor: "28 %" },
    ],
    texto:
      "Siete de cada diez viviendas son residencia habitual. Es un pueblo muy pequeño, con poca oferta, así que cada venta cuenta como referencia de precio.",
    fuente: "INE, Censo de Población y Viviendas 2021 (Comunidad de Madrid)",
    periodo: "1 de enero de 2021",
    url: "https://datos.comunidad.madrid/dataset/censo_2021_viviendas_familiares_por_tipo",
  },

  compradores: [
    "Familias que buscan casa con espacio en un entorno rural, a pocos minutos de Alcalá y Villalbilla.",
    "Compradores con coche que priorizan la tranquilidad.",
  ],

  consejos: [
    "En un pueblo tan pequeño, cada venta cuenta: apoya el precio en ventas reales del entorno, no en medias de portales.",
    "Ten a mano planos, licencias y cualquier ampliación legalizada.",
    "Explica bien en el anuncio cómo se llega en coche y qué servicios hay cerca.",
  ],

  plusvalia: {
    tipoGravamen: {
      valor: 20,
      periodo: "vigente en 2026",
      fuente: "Ayuntamiento de Valverde de Alcalá (BOCM)",
      url: MODIFICACION_2022,
    },
    coeficientes:
      "El ayuntamiento aplica los coeficientes máximos establecidos por el Estado y, además, reduce un 15 % el valor del suelo antes de calcular el impuesto, lo que abarata la plusvalía. Se presenta declaración en los 30 días hábiles siguientes a la venta y el ayuntamiento emite la liquidación.",
    ordenanzaUrl: ORDENANZA_BASE,
  },

  faqs: [
    {
      pregunta: "¿Cuánto es la plusvalía municipal en Valverde de Alcalá?",
      respuesta:
        "El tipo de gravamen es del 20 %, y el ayuntamiento aplica una reducción del 15 % sobre el valor del suelo. Si vendes con pérdidas, no se paga.",
    },
    {
      pregunta: "¿Cuánto vale una casa en Valverde de Alcalá?",
      respuesta:
        "No hay estadística oficial de precios para un pueblo de este tamaño. La valoramos comparando con ventas reales del entorno (Villalbilla, Torres de la Alameda…), según metros, parcela y estado.",
    },
  ],

  vecinos: ["villalbilla", "torres-de-la-alameda", "corpa", "pezuela-de-las-torres"],

  pendiente: [
    "Confirmar si hay bonificación en herencias (no localizada en los textos publicados)",
    "Aclarar si aplica automáticamente los nuevos máximos del RDL 29/2026",
    "Revisar con Anderson",
  ],
};
