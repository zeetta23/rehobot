import type { MunicipioSEO } from "./tipos";
import { COEFICIENTES_ESTATALES_AUTOMATICOS, poblacionINE } from "./comun";

const ORDENANZA = "https://www.ayuntamientocorpa.es/Ficheros/Documentos/ORDENANZA-PLUSVALIA.pdf";

/**
 * Fuentes verificadas el 2026-11-26:
 * - Sin estadística MIVAU: no se publica precio.
 * - Plusvalía: "Nueva ordenanza IVTNU" (web municipal, subida 15-06-2022;
 *   BOCM no localizado): tipo 16 % (art. 11); coeficientes estatales
 *   automáticos (art. 10.2); bonificación 30 % herencias a familia directa
 *   sin condiciones (art. 13.2); declaración, 30 días hábiles / 6 meses.
 * - Población INE 1-1-2025: 832.
 * - Contexto (web municipal y CRTM): 13 km de Alcalá, 45 de Madrid, 860 m;
 *   bus 271 Alcalá-Pezuela-Pioz (~45 min); Palacio de los Marqueses de
 *   Mondéjar (s. XVII); casita de niños; consultorio.
 */
export const corpa: MunicipioSEO = {
  slug: "corpa",
  nombre: "Corpa",
  provincia: "Madrid",
  objetoVenta: "casa",
  publicado: true,
  revisado: "2026-11-26",

  seoTitulo: "Vender casa en Corpa: plusvalía y precio | Rehobot",
  seoDescripcion:
    "Cómo vender tu casa en Corpa: plusvalía municipal de solo el 16 %, bonificación en herencias y cómo fijar un precio realista en un pueblo pequeño.",

  respuestaDirecta:
    "Corpa es un pueblo de unos 830 habitantes a 13 km de Alcalá de Henares, en la campiña. En un mercado tan pequeño no hay estadística oficial de precios, así que el valor de tu casa se fija con ventas comparables reales de Corpa y alrededores. Su plusvalía municipal es de las más bajas de la zona, con un tipo del 16 %.",

  poblacion: poblacionINE(832, "Madrid"),

  contexto: [
    {
      titulo: "A 13 km de Alcalá",
      texto:
        "Según el ayuntamiento, Corpa está a 13 km de Alcalá de Henares y a 45 de Madrid, a 860 metros de altitud. La línea de autobús 271 (Alcalá-Pezuela-Pioz) para en el pueblo.",
    },
    {
      titulo: "Patrimonio y servicios",
      texto:
        "Conserva el Palacio de los Marqueses de Mondéjar, del siglo XVII. Tiene casita de niños, consultorio médico local y colegio rural agrupado.",
    },
  ],

  /**
   * Vivienda — verificado el 2026-12-10: INE, Censo de Población y
   * Viviendas 2021, explotación de la Comunidad de Madrid (datos abiertos,
   * «Viviendas familiares convencionales por tipo de vivienda. Municipios»):
   * total 413, principales 287, no principales 126. Datos redondeados a
   * múltiplos de 3 por secreto estadístico.
   */
  vivienda: {
    datos: [
      { etiqueta: "Viviendas familiares", valor: "413" },
      { etiqueta: "Residencia habitual", valor: "69 %" },
      { etiqueta: "Segunda residencia o vacías", valor: "31 %" },
    ],
    texto:
      "Unas siete de cada diez viviendas son residencia habitual. El resto son segundas residencias o casas vacías, algunas de las cuales pueden salir a la venta y competir con la tuya.",
    fuente: "INE, Censo de Población y Viviendas 2021 (Comunidad de Madrid)",
    periodo: "1 de enero de 2021",
    url: "https://datos.comunidad.madrid/dataset/censo_2021_viviendas_familiares_por_tipo",
  },

  compradores: [
    "Familias y parejas que buscan casa de pueblo a buen precio cerca de Alcalá.",
    "Compradores que teletrabajan y priorizan espacio y tranquilidad.",
  ],

  consejos: [
    "Con muy pocas ventas al año, el precio tiene que apoyarse en ventas reales de Corpa y pueblos parecidos.",
    "Ten a mano planos, licencias y cualquier ampliación legalizada.",
    "Destaca la tranquilidad, la parcela y los minutos en coche a Alcalá.",
  ],

  plusvalia: {
    tipoGravamen: {
      valor: 16,
      periodo: "vigente en 2026",
      fuente: "Ayuntamiento de Corpa",
      url: ORDENANZA,
    },
    coeficientes: `${COEFICIENTES_ESTATALES_AUTOMATICOS} En Corpa se presenta declaración en los 30 días hábiles siguientes a la venta y el ayuntamiento emite la liquidación.`,
    bonificacionHerencias:
      "En herencias a hijos, cónyuge o padres hay una bonificación del 30 % de la cuota, sin exigir que sea la vivienda habitual ni mantenerla. El plazo es de seis meses, ampliable a un año si se pide dentro de esos seis meses.",
    ordenanzaUrl: ORDENANZA,
  },

  faqs: [
    {
      pregunta: "¿Cuánto es la plusvalía municipal en Corpa?",
      respuesta:
        "El tipo de gravamen es del 16 %, de los más bajos del entorno de Alcalá, con los coeficientes máximos que fija el Estado. Si vendes con pérdidas, no se paga.",
    },
    {
      pregunta: "¿Cuánto vale una casa en Corpa?",
      respuesta:
        "No hay estadística oficial de precios para un pueblo de este tamaño. Lo calculamos comparando con ventas reales recientes de Corpa y alrededores, según metros, parcela y estado.",
    },
  ],

  vecinos: ["anchuelo", "santorcaz", "pezuela-de-las-torres", "valverde-de-alcala"],

  pendiente: ["Localizar la publicación en BOCM de la ordenanza (fecha de entrada en vigor)", "Revisar con Anderson"],
};
