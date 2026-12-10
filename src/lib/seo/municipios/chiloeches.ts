import type { MunicipioSEO } from "./tipos";
import {
  COEFICIENTES_ESTATALES_AUTOMATICOS,
  CONTEXTO_ITP_GUADALAJARA,
  poblacionINE,
} from "./comun";

const ORDENANZA =
  "https://chiloeches.es/wp-content/uploads/ORDENANZA-FISCAL_18-IMPUESTO-SOBRE-EL-INCREMENTO-DEL-VALOR-DE-LOS-TERRENOS-DE-NATURALEZA-URBANA.pdf";

/**
 * Fuentes verificadas el 2026-11-26:
 * - Sin estadística MIVAU: no se publica precio.
 * - Plusvalía: Ordenanza fiscal nº 18 (consolidado; BOP nº 89, 10-05-2022):
 *   tipo 25 % (art. 11); coeficientes estatales automáticos (art. 10.3);
 *   bonificación 60 % herencias a familia directa sin condiciones (art. 7);
 *   autoliquidación, 30 días / 6 meses (art. 14).
 * - Población INE 1-1-2025: 4.117.
 * - Contexto (web municipal): urbanizaciones La Celada, El Mapa y Monte de
 *   los Santos; CEIP José Inglés e IES Peñalba (recibe alumnos de Pozo y
 *   Pioz); consultorio, urgencias en C. S. Manantiales; bus ASTRA
 *   Pozo-Chiloeches-Guadalajara.
 */
export const chiloeches: MunicipioSEO = {
  slug: "chiloeches",
  nombre: "Chiloeches",
  provincia: "Guadalajara",
  objetoVenta: "casa",
  publicado: true,
  revisado: "2026-11-26",

  seoTitulo: "Vender casa en Chiloeches y sus urbanizaciones | Rehobot",
  seoDescripcion:
    "Cómo vender tu casa en Chiloeches (La Celada, El Mapa, Monte de los Santos): plusvalía al 25 %, bonificación del 60 % en herencias y cómo fijar el precio.",

  respuestaDirecta:
    "Chiloeches es un municipio de unos 4.100 habitantes al sur de Guadalajara, con el pueblo y urbanizaciones como La Celada, El Mapa y Monte de los Santos. No hay estadística oficial de precios para un municipio de este tamaño, así que el valor de tu casa se fija con ventas comparables reales de tu misma zona. La plusvalía municipal tiene un tipo del 25 % y en herencias a familia directa se bonifica un 60 % sin más condiciones.",

  poblacion: poblacionINE(4117, "Guadalajara"),

  contexto: [
    {
      titulo: "Pueblo y urbanizaciones",
      texto:
        "Según el ayuntamiento, además del casco, Chiloeches tiene las urbanizaciones de La Celada, El Mapa y Monte de los Santos. Las casas de cada zona tienen parcelas, tipologías y precios distintos.",
    },
    {
      titulo: "Instituto propio",
      texto:
        "Tiene colegio público (José Inglés) y el IES Peñalba, con ESO y Bachillerato, que recibe también alumnos de Pozo de Guadalajara y Pioz. Es un punto a favor para familias con hijos mayores.",
    },
    {
      titulo: "Autobús a Guadalajara",
      texto:
        "La línea ASTRA Pozo-Chiloeches-Guadalajara une el pueblo con la capital. Las urgencias se atienden en el centro de salud Manantiales de Guadalajara.",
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
      { etiqueta: "Viviendas en el Catastro", valor: "2.028" },
      { etiqueta: "Unifamiliares (casas y chalets)", valor: "80 %" },
      { etiqueta: "Construidas desde el año 2000", valor: "70 %" },
      { etiqueta: "Anteriores a 1980", valor: "14 %" },
    ],
    texto:
      "Ocho de cada diez viviendas son unifamiliares y la mayoría son de 2000 en adelante. El comprador encontrará sobre todo chalets y adosados recientes, así que tu casa se compara por parcela, estado y zona.",
    fuente: "Dirección General del Catastro",
    periodo: "2019",
    url: "https://www.catastro.hacienda.gob.es/documentos/estadisticas/extenionocupacion/2019/aant_m19.xlsx",
  },

  /*
   * Zonas — fuentes verificadas el 2026-12-10:
   * - CNMC, resolución STP/DTSP/025/22 (6-10-2022), con informe municipal: Monte de
   *   los Santos, 779.062 m² en dos tramos separados por el AVE Madrid-Barcelona,
   *   558 + 248 parcelas unifamiliares, 714 empadronados, parte segunda residencia,
   *   Entidad Urbanística de Conservación: https://www.cnmc.es/sites/default/files/4371830.pdf
   * - CNMC, resolución STP/DTSP/026/22 (10-11-2022): El Mapa, ~25 ha, 319 parcelas,
   *   583 empadronados, 450 m en línea recta del casco con fuerte desnivel, acceso
   *   desde una rotonda de la CM-2004: https://www.cnmc.es/sites/default/files/4470111.pdf
   * - CEIP José Inglés, rutas escolares (El Mapa, La Celada): https://ceip-joseingles.centros.castillalamancha.es/servicios/rutas-de-transporte-escolar
   */
  zonas: [
    {
      titulo: "Chiloeches pueblo",
      texto:
        "El casco tiene el colegio José Inglés y el instituto Peñalba. Desde las urbanizaciones hay ruta escolar al colegio.",
    },
    {
      titulo: "Monte de los Santos",
      texto:
        "Es la urbanización más grande: unas 800 parcelas de chalé en dos fases separadas por la vía del AVE. Parte de las casas son segunda residencia, y la mantiene una entidad urbanística de conservación, así que el comprador preguntará por sus cuotas.",
    },
    {
      titulo: "El Mapa",
      texto:
        "Urbanización de chalés de unas 319 parcelas, a solo 450 metros del casco en línea recta, aunque por el desnivel el camino real es más largo. Se entra desde una rotonda de la CM-2004.",
    },
  ],

  compradores: [
    "Familias de Guadalajara y Alcalá que buscan chalet con parcela y colegio e instituto cerca.",
    "Compradores que teletrabajan o se mueven en coche y buscan espacio.",
  ],

  consejos: [
    "Compara con casas de tu misma urbanización: La Celada, El Mapa, Monte de los Santos y el casco no se valoran igual.",
    "Ten en regla licencias, ampliaciones y piscina: el banco del comprador lo revisará.",
    "Tu comprador pagará un 9 % de ITP (o un tipo reducido si cumple requisitos): tenlo en cuenta al fijar el precio.",
  ],

  plusvalia: {
    tipoGravamen: {
      valor: 25,
      periodo: "vigente en 2026",
      fuente: "Ayuntamiento de Chiloeches",
      url: ORDENANZA,
    },
    coeficientes: `${COEFICIENTES_ESTATALES_AUTOMATICOS} En Chiloeches se paga por autoliquidación en los 30 días hábiles siguientes a la venta.`,
    bonificacionHerencias:
      "En herencias a hijos, cónyuge o padres hay una bonificación del 60 % de la cuota, sin exigir que sea la vivienda habitual ni mantenerla. El plazo es de seis meses, ampliable a un año.",
    ordenanzaUrl: ORDENANZA,
  },

  faqs: [
    {
      pregunta: "¿Cuánto es la plusvalía municipal en Chiloeches?",
      respuesta:
        "El tipo de gravamen es del 25 %, con los coeficientes máximos que fija el Estado. Se paga por autoliquidación en 30 días hábiles.",
    },
    {
      pregunta: "¿Hay bonificación de la plusvalía en herencias en Chiloeches?",
      respuesta:
        "Sí, del 60 % para hijos, cónyuge y padres, sin condiciones de vivienda habitual ni de permanencia, así que puedes vender lo heredado sin perderla.",
    },
  ],

  vecinos: ["pozo-de-guadalajara", "pioz", "guadalajara", "yebes"],

  pendiente: ["Revisar con Anderson las urbanizaciones que trabaja"],
};
