import type { MunicipioSEO } from "./tipos";
import { COEFICIENTES_ESTATALES_AUTOMATICOS, poblacionINE } from "./comun";

const ORDENANZA =
  "https://www.ayto-velilla.es/wp-content/uploads/ordenanza-3-plusvalia-mod-09012023.pdf";
const BOCM_2022 =
  "https://www.bocm.es/boletin/CM_Orden_BOCM/2022/06/17/BOCM-20220617-110.PDF";

/**
 * Fuentes verificadas el 2026-11-26:
 * - Sin estadística MIVAU (< 25.000 hab.): no se publica precio.
 * - Plusvalía: Ordenanza nº 3 (consolidado municipal 09-01-2023; modificación
 *   BOCM nº 143, 17-06-2022): tipo 25 %; coeficientes máximos estatales
 *   automáticos (art. 6.4); SIN bonificación en herencias; declaración
 *   30 días hábiles / 6 meses herencias (art. 9).
 * - Población INE 1-1-2025: 14.468.
 * - Contexto: 15 km de Madrid por R-3; buses 341, 284, 280, 282, 285; parte
 *   del término en el Parque Regional del Sureste (Ley 6/1994); sin Cercanías
 *   ni Metro.
 */
export const velillaDeSanAntonio: MunicipioSEO = {
  slug: "velilla-de-san-antonio",
  nombre: "Velilla de San Antonio",
  provincia: "Madrid",
  publicado: true,
  revisado: "2026-11-26",

  seoTitulo: "Vender piso en Velilla de San Antonio | Rehobot",
  seoDescripcion:
    "Cómo vender tu piso en Velilla de San Antonio: plusvalía municipal al 25 %, sin bonificación en herencias, a quién le interesa comprar aquí y cómo fijar el precio.",

  respuestaDirecta:
    "Velilla de San Antonio es un municipio de unos 14.500 habitantes a 15 km de Madrid por la R-3, conectado por autobús con Madrid, Coslada y San Fernando. No hay estadística oficial de precios para municipios de este tamaño, así que el valor de tu piso se fija con ventas comparables reales. La plusvalía municipal tiene un tipo del 25 % y, a diferencia de otros pueblos, no hay bonificación en herencias.",

  poblacion: poblacionINE(14468, "Madrid"),

  contexto: [
    {
      titulo: "A 15 km de Madrid, sin tren",
      texto:
        "Velilla está a 15 km de Madrid por la R-3. No tiene Cercanías ni Metro: se conecta por autobús, con la línea 341 hacia Madrid (Pavones) por Mejorada, la 284 hacia Avenida de América y las 280, 282 y 285 hacia Coslada y San Fernando.",
    },
    {
      titulo: "Entorno natural",
      texto:
        "Parte de su término está dentro del Parque Regional del Sureste y tiene las lagunas de Velilla. Para compradores que vienen de Madrid o Coslada, el entorno tranquilo es un argumento de peso.",
    },
    {
      titulo: "Sin estadística oficial de precios",
      texto:
        "El Ministerio solo publica valores de tasación de municipios de más de 25.000 habitantes. En Velilla el precio hay que apoyarlo en ventas reales del municipio y de Mejorada del Campo.",
    },
  ],

  /*
   * Vivienda — Dirección General del Catastro, estadística trimestral urbana
   * 3T 2026 (fichero Urbana_T03_2026, municipio INE 28167; metodología en
   * catastro.hacienda.gob.es/documentos/estadisticas/metodologia_trimestrales.pdf).
   * Verificado el 2026-12-10. "Uso residencial" = columna RESIDENCIAL. Los % de
   * antigüedad son sobre todos los inmuebles urbanos con año de construcción
   * (incluye también garajes, trasteros, locales y naves), sin solares ni
   * registros sin dato.
   */
  vivienda: {
    datos: [
      { etiqueta: "Inmuebles de uso residencial", valor: "5.390" },
      { etiqueta: "Inmuebles urbanos construidos desde 2000", valor: "50 %" },
      { etiqueta: "Inmuebles urbanos anteriores a 1980", valor: "6 %" },
    ],
    texto:
      "Velilla creció sobre todo en los años 90 y 2000: solo un 6 % de sus inmuebles es anterior a 1980. Casi todo es relativamente reciente, así que lo que diferencia una vivienda de otra es la zona, la planta, el garaje y el estado.",
    fuente: "Dirección General del Catastro",
    periodo: "3T 2026",
    url: "https://www.catastro.hacienda.gob.es/documentos/estadisticas/trimestralesurbana/Urbana_T03_2026.xls",
  },

  /*
   * Zonas — verificado el 2026-12-10:
   * - Sectores: Nomenclátor de la Comunidad de Madrid 2025
   *   (https://gestiona3.madrid.org/iestadis/fijas/estructu/general/territorio/descarga/nomenme25.pdf).
   * - Sector XXIII «Velilla Urbanizaciones»: Ayuntamiento (ayto-velilla.es,
   *   9-12-2020 «pasarela que une estas urbanizaciones con el núcleo» y
   *   4-8-2023 zona forestal); estatutos Junta de Compensación BOCM 22-09-2012.
   */
  zonas: [
    {
      titulo: "Casco antiguo",
      texto:
        "El centro del pueblo, con el Ayuntamiento y los servicios principales. Aquí está la vivienda más antigua de Velilla.",
    },
    {
      titulo: "Velilla Urbanizaciones (Sector XXIII)",
      texto:
        "Zona residencial más reciente, unida al núcleo del pueblo por una pasarela peatonal. El Ayuntamiento ha ido completando parques y una zona forestal.",
    },
  ],

  compradores: [
    "Familias de Coslada, San Fernando y el este de Madrid que buscan más metros y tranquilidad sin alejarse demasiado.",
    "Compradores que se mueven en coche por la R-3 o la M-50.",
  ],

  consejos: [
    "Destaca en el anuncio el tiempo a Madrid por la R-3 y las líneas de autobús cercanas: sin tren, es la primera duda del comprador.",
    "Apoya el precio en ventas reales de Velilla y Mejorada, no en precios de Coslada o San Fernando, que tienen Metro.",
    "Si has heredado la vivienda, recuerda que en Velilla no hay bonificación de la plusvalía en herencias: inclúyela en tus cuentas.",
    "Prepara el certificado energético, la nota simple, el IBI y el certificado de la comunidad antes de anunciar.",
  ],

  plusvalia: {
    tipoGravamen: {
      valor: 25,
      periodo: "vigente en 2026",
      fuente: "Ayuntamiento de Velilla de San Antonio (BOCM)",
      url: BOCM_2022,
    },
    coeficientes: `${COEFICIENTES_ESTATALES_AUTOMATICOS} En Velilla se presenta declaración en los 30 días hábiles siguientes a la venta y el ayuntamiento emite la liquidación.`,
    bonificacionHerencias:
      "La ordenanza de Velilla no recoge ninguna bonificación para herencias: los herederos pagan la plusvalía completa. El plazo para declararla es de seis meses desde el fallecimiento, ampliable a un año si se pide dentro de esos seis meses.",
    ordenanzaUrl: ORDENANZA,
  },

  faqs: [
    {
      pregunta: "¿Cuánto es la plusvalía municipal en Velilla de San Antonio?",
      respuesta:
        "El tipo de gravamen es del 25 %, con los coeficientes máximos que fija el Estado. Se presenta declaración en 30 días hábiles desde la venta y el ayuntamiento emite la liquidación. Si vendes con pérdidas, no se paga.",
    },
    {
      pregunta: "¿Hay bonificación de la plusvalía en herencias en Velilla?",
      respuesta:
        "No. A diferencia de otros municipios del Corredor, la ordenanza de Velilla no prevé bonificación en herencias, así que los herederos pagan la plusvalía completa.",
    },
    {
      pregunta: "¿Cómo se va de Velilla a Madrid sin coche?",
      respuesta:
        "En autobús interurbano: la línea 341 va a Madrid (Pavones) pasando por Mejorada del Campo y la 284 a Avenida de América. Las líneas 280, 282 y 285 conectan con Coslada y San Fernando, donde hay Metro y Cercanías.",
    },
  ],

  vecinos: ["mejorada-del-campo", "loeches", "san-fernando-de-henares", "coslada"],

  pendiente: [
    "Revisar con Anderson «Quién compra» y los consejos",
    "Confirmar que la ordenanza no ha cambiado después del consolidado de 09-01-2023",
  ],
};
