import type { MunicipioSEO } from "./tipos";
import { COEFICIENTES_ESTATALES_AUTOMATICOS, poblacionINE } from "./comun";

const BOCM_2022 = "https://www.bocm.es/boletin/CM_Orden_BOCM/2022/04/18/BOCM-20220418-97.PDF";
const BOCM_TIPO = "https://www.bocm.es/boletin/CM_Orden_BOCM/2011/12/26/BOCM-20111226-71.PDF";

/**
 * Fuentes verificadas el 2026-11-26:
 * - Sin estadística MIVAU (< 25.000 hab.): no se publica precio.
 * - Plusvalía: tipo 30 % (BOCM 26-12-2011); coeficientes máximos estatales
 *   automáticos (art. 5.4, BOCM 18-04-2022; tablas 2026 en BOCM 14-01-2026 y
 *   27-02-2026); gestión por declaración. Bonificación en herencias y plazos
 *   del art. 10.5: NO CONFIRMADOS → no se publican (los plazos se citan los
 *   generales del art. 110.2 TRLRHL).
 * - Población INE 1-1-2025: 18.687.
 * - Contexto: solo autobús (231, 232, 271, 272, 275, 320, N200); consultorios
 *   en Villalbilla, Los Hueros y Zulema; urgencias 24 h en Torres de la
 *   Alameda; hospital Príncipe de Asturias; yacimiento Complutum primitiva.
 */
export const villalbilla: MunicipioSEO = {
  slug: "villalbilla",
  nombre: "Villalbilla",
  provincia: "Madrid",
  objetoVenta: "casa",
  publicado: false,
  revisado: "2026-11-26",

  seoTitulo: "Vender casa en Villalbilla: precio y plusvalía | Rehobot",
  seoDescripcion:
    "Cómo vender tu casa o chalet en Villalbilla y sus núcleos (Los Hueros, Zulema…): plusvalía municipal al 30 %, conexiones con Alcalá y cómo fijar un precio realista.",

  respuestaDirecta:
    "Villalbilla es un municipio de unos 18.700 habitantes junto a Alcalá de Henares, repartido entre el casco, Los Hueros y varias urbanizaciones como Zulema y El Viso. Al no llegar a 25.000 habitantes no hay estadística oficial de precios, así que el valor de tu casa se fija con ventas comparables reales de tu misma zona. La plusvalía municipal tiene un tipo del 30 %, el máximo legal.",

  poblacion: poblacionINE(18687, "Madrid"),

  contexto: [
    {
      titulo: "Varios núcleos, precios distintos",
      texto:
        "Villalbilla no es un solo pueblo: el casco, Los Hueros y urbanizaciones como Zulema o El Viso tienen tipos de vivienda y compradores distintos. Comparar tu casa con ventas de otro núcleo lleva a precios equivocados.",
    },
    {
      titulo: "Unida a Alcalá por autobús",
      texto:
        "No tiene tren. Las líneas 272, 231 (Zulema y El Viso), 232, 271 y 275 conectan con Alcalá de Henares, y la 320 con Arganda; hay además un nocturno, el N200. El hospital de referencia es el Príncipe de Asturias de Alcalá.",
    },
    {
      titulo: "Servicios en cada núcleo",
      texto:
        "Hay consultorios médicos en Villalbilla, Los Hueros y Zulema, y urgencias 24 horas en Torres de la Alameda. En su término está el yacimiento de la Complutum primitiva, origen romano de Alcalá.",
    },
  ],

  compradores: [
    "Familias de Alcalá y del Corredor que buscan chalet o adosado con parcela a pocos minutos de la ciudad.",
    "Compradores que teletrabajan o se mueven en coche y priorizan espacio y tranquilidad.",
  ],

  consejos: [
    "Compara solo con ventas de tu mismo núcleo y tipo de vivienda: un chalet en una urbanización y una casa en el casco no se valoran igual.",
    "Ten a mano planos, licencias y cualquier ampliación legalizada (porches, piscina, buhardilla): el banco del comprador lo revisará.",
    "Indica en el anuncio los minutos en coche a Alcalá y a la A-2, y la parada de autobús más cercana.",
    "Prepara el certificado energético, la nota simple y el último recibo del IBI antes de anunciar.",
  ],

  plusvalia: {
    tipoGravamen: {
      valor: 30,
      periodo: "vigente en 2026",
      fuente: "Ayuntamiento de Villalbilla (BOCM)",
      url: BOCM_TIPO,
    },
    coeficientes: `${COEFICIENTES_ESTATALES_AUTOMATICOS} En Villalbilla se presenta declaración y el ayuntamiento emite la liquidación; con carácter general, el plazo es de 30 días hábiles en una compraventa y de seis meses en herencias.`,
    ordenanzaUrl: BOCM_2022,
  },

  faqs: [
    {
      pregunta: "¿Cuánto vale un chalet en Villalbilla?",
      respuesta:
        "No hay estadística oficial de precios para Villalbilla. El valor depende mucho del núcleo (casco, Los Hueros, Zulema, El Viso…), la parcela, los metros y el estado. Lo calculamos comparando con ventas reales recientes de tu misma zona, sin coste.",
    },
    {
      pregunta: "¿Cuánto es la plusvalía municipal en Villalbilla?",
      respuesta:
        "El tipo de gravamen es del 30 %, con los coeficientes máximos que fija el Estado. Si vendes por menos de lo que compraste, no se paga.",
    },
    {
      pregunta: "¿Cómo se va de Villalbilla a Alcalá sin coche?",
      respuesta:
        "En autobús interurbano: la línea 272 une Villalbilla con Alcalá, la 231 da servicio a Zulema y El Viso, y la 275 pasa por Los Santos de la Humosa. Hay además un autobús nocturno, el N200.",
    },
  ],

  vecinos: ["alcala-de-henares", "torres-de-la-alameda", "los-santos-de-la-humosa", "loeches"],

  pendiente: [
    "Plusvalía: confirmar si hay bonificación en herencias y los plazos del art. 10.5 (ordenanza base no localizada)",
    "Revisar con Anderson los núcleos y urbanizaciones que trabaja",
  ],
};
