import type { MunicipioSEO } from "./tipos";
import { COEFICIENTES_ESTATALES_AUTOMATICOS, poblacionINE } from "./comun";

const ORDENANZA =
  "https://www.mejoradadelcampo.es/documents/35012/e48c6f22-3f3a-3222-8dd0-d5bc6481986f?download=true";
const BOCM_2022 = "https://www.bocm.es/boletin/CM_Orden_BOCM/2022/05/25/BOCM-20220525-111.PDF";

/**
 * Fuentes verificadas el 2026-11-26:
 * - No aparece en la tabla MIVAU (aunque INE 2025 = 25.049 hab.): sin precio.
 * - Plusvalía: Ordenanza 1.04 (sección "Ordenanzas fiscales 2026") + BOCM
 *   25-05-2022: tipo 27 %; coeficientes máximos estatales automáticos (art.
 *   10.2); SIN bonificación en herencias; 30 días hábiles / 6 meses (art. 22).
 * - Contexto: sin Cercanías ni Metro; bus 341 Madrid (Pavones) cada 40 min
 *   con 5 expediciones exprés por la R-3; Hospital del Henares de referencia;
 *   parte del término en el Parque Regional del Sureste (Ley 6/1994).
 */
export const mejoradaDelCampo: MunicipioSEO = {
  slug: "mejorada-del-campo",
  nombre: "Mejorada del Campo",
  provincia: "Madrid",
  publicado: true,
  revisado: "2026-11-26",

  seoTitulo: "Vender piso en Mejorada del Campo | Rehobot",
  seoDescripcion:
    "Cómo vender tu piso en Mejorada del Campo: plusvalía municipal al 27 %, sin bonificación en herencias, conexiones con Madrid y cómo fijar un precio realista.",

  respuestaDirecta:
    "Mejorada del Campo tiene unos 25.000 habitantes y está al este de Madrid, conectada por autobús exprés por la R-3. No hay estadística oficial de precios publicada para el municipio, así que el valor de tu piso se fija con ventas comparables reales de Mejorada y alrededores. La plusvalía municipal tiene un tipo del 27 % y no hay bonificación en herencias.",

  poblacion: poblacionINE(25049, "Madrid"),

  contexto: [
    {
      titulo: "Conectada con Madrid por autobús",
      texto:
        "Mejorada no tiene tren ni Metro. La línea 341 une Mejorada y Velilla con Madrid (Pavones) cada 40 minutos, con expediciones exprés por la R-3. Para muchos compradores, vivir cerca de la parada es decisivo.",
    },
    {
      titulo: "Entre la ciudad y el campo",
      texto:
        "Parte de su término está dentro del Parque Regional del Sureste. Su hospital de referencia es el Hospital Universitario del Henares, en Coslada, a pocos minutos en coche.",
    },
    {
      titulo: "Sin estadística oficial de precios",
      texto:
        "El Ministerio no publica un valor tasado propio para Mejorada. El precio hay que apoyarlo en ventas reales del municipio y de Velilla, no en los precios de Coslada o San Fernando, que tienen Metro.",
    },
  ],

  /*
   * Vivienda — Dirección General del Catastro, estadística trimestral urbana
   * 3T 2026 (fichero Urbana_T03_2026, municipio INE 28084; metodología en
   * catastro.hacienda.gob.es/documentos/estadisticas/metodologia_trimestrales.pdf).
   * Verificado el 2026-12-10. "Uso residencial" = columna RESIDENCIAL. Los % de
   * antigüedad son sobre todos los inmuebles urbanos con año de construcción
   * (incluye también garajes, trasteros, locales y naves), sin solares ni
   * registros sin dato.
   */
  vivienda: {
    datos: [
      { etiqueta: "Inmuebles de uso residencial", valor: "9.369" },
      { etiqueta: "Inmuebles urbanos construidos desde 2000", valor: "39 %" },
      { etiqueta: "Inmuebles urbanos anteriores a 1980", valor: "28 %" },
    ],
    texto:
      "Mejorada mezcla mucha vivienda de los años 70 (más de uno de cada cuatro inmuebles es anterior a 1980) con otra construida desde el año 2000. El comprador compara con viviendas de la misma época, así que el estado y las reformas pesan mucho en el precio.",
    fuente: "Dirección General del Catastro",
    periodo: "3T 2026",
    url: "https://www.catastro.hacienda.gob.es/documentos/estadisticas/trimestralesurbana/Urbana_T03_2026.xls",
  },

  /*
   * Zonas — verificado el 2026-12-10:
   * - Entidades y sectores: Nomenclátor de la Comunidad de Madrid 2025
   *   (https://gestiona3.madrid.org/iestadis/fijas/estructu/general/territorio/descarga/nomenme25.pdf).
   * - Plaza de España y Ayuntamiento: ficha «Plazas de municipios madrileños»
   *   (comunidad.madrid/docs/assets/2023/11/27/mejorada.pdf).
   */
  zonas: [
    {
      titulo: "Casco antiguo",
      texto:
        "El centro tradicional, alrededor de la Plaza de España y el Ayuntamiento. Es la zona con más comercio y servicios a pie.",
    },
    {
      titulo: "Valdecelada, Huertos Familiares y La Raya de Velilla",
      texto:
        "Núcleos separados del pueblo que recoge el nomenclátor oficial. Para vender aquí pesan los accesos y la distancia a los servicios del centro.",
    },
  ],

  compradores: [
    "Familias de Coslada, San Fernando y el este de Madrid que buscan más metros por el mismo dinero.",
    "Compradores que se mueven en coche por la R-3, la M-50 o la M-45.",
  ],

  consejos: [
    "No tomes como referencia los precios de Coslada o San Fernando: sin Metro, el comprador espera un precio más bajo.",
    "Destaca la distancia a la parada del 341 y el tiempo a Madrid por la R-3.",
    "Si has heredado la vivienda, ten en cuenta que en Mejorada no hay bonificación de la plusvalía en herencias.",
    "Ten preparados el certificado energético, la nota simple, el IBI y el certificado de la comunidad antes de anunciar.",
  ],

  plusvalia: {
    tipoGravamen: {
      valor: 27,
      periodo: "vigente en 2026",
      fuente: "Ayuntamiento de Mejorada del Campo (BOCM)",
      url: BOCM_2022,
    },
    coeficientes: `${COEFICIENTES_ESTATALES_AUTOMATICOS} En una compraventa el plazo es de 30 días hábiles desde la escritura.`,
    bonificacionHerencias:
      "La ordenanza de Mejorada no recoge bonificación para herencias: los herederos pagan la plusvalía completa. En herencias el plazo es de seis meses desde el fallecimiento, ampliable a un año si se pide antes de que termine.",
    ordenanzaUrl: ORDENANZA,
  },

  faqs: [
    {
      pregunta: "¿Cuánto es la plusvalía municipal en Mejorada del Campo?",
      respuesta:
        "El tipo de gravamen es del 27 %, con los coeficientes máximos que fija el Estado. El plazo para presentarla en una compraventa es de 30 días hábiles. Si vendes con pérdidas, no se paga.",
    },
    {
      pregunta: "¿Hay bonificación de la plusvalía en herencias en Mejorada?",
      respuesta:
        "No. La ordenanza de Mejorada del Campo no prevé bonificación por herencia, así que los herederos pagan la plusvalía completa.",
    },
    {
      pregunta: "¿Cómo se va de Mejorada del Campo a Madrid?",
      respuesta:
        "En autobús, con la línea 341 hasta Pavones (Metro línea 9), que tiene expediciones exprés por la R-3, o en coche por la R-3, la M-50 o la M-45.",
    },
  ],

  vecinos: ["velilla-de-san-antonio", "coslada", "san-fernando-de-henares", "loeches"],

  pendiente: [
    "Confirmar si la compraventa es autoliquidación o declaración (textos 2022 y web difieren)",
    "Revisar con Anderson «Quién compra» y los consejos",
  ],
};
