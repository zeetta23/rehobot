import type { MunicipioSEO } from "./tipos";
import { poblacionINE } from "./comun";

/**
 * Fuentes verificadas el 2026-11-26:
 * - Sin estadística MIVAU: no se publica precio.
 * - Plusvalía: NO SE PUBLICA. No se ha localizado su ordenanza del IIVTNU
 *   (web municipal en mantenimiento, sede "temporalmente inactiva", sin
 *   publicación en BOCM encontrada).
 * - Población INE 1-1-2025: 2.561.
 * - Contexto: buses 251 y 256 (CRTM); M-113 por Ajalvir, Daganzo, Fresno,
 *   Serracines y Ribatejada; CEIP Centro Serracines; escuela infantil;
 *   consultorio de Serracines (C. S. Paracuellos).
 */
export const fresnoDeTorote: MunicipioSEO = {
  slug: "fresno-de-torote",
  nombre: "Fresno de Torote",
  provincia: "Madrid",
  objetoVenta: "casa",
  publicado: true,
  revisado: "2026-11-26",

  seoTitulo: "Vender casa en Fresno de Torote y Serracines | Rehobot",
  seoDescripcion:
    "Cómo vender tu casa en Fresno de Torote o Serracines: conexiones con Madrid, Torrejón y Alcalá, a quién le interesa comprar aquí y cómo fijar un precio realista.",

  respuestaDirecta:
    "Fresno de Torote, con su núcleo de Serracines, tiene unos 2.600 habitantes y está entre Daganzo y Valdeavero, en la M-113. No hay estadística oficial de precios para un municipio de este tamaño, así que el valor de tu casa se fija con ventas comparables reales de la zona. Te hacemos la valoración gratis.",

  poblacion: poblacionINE(2561, "Madrid"),

  contexto: [
    {
      titulo: "En la M-113",
      texto:
        "La M-113 atraviesa Ajalvir, Daganzo, Fresno de Torote, Serracines y Ribatejada. En autobús, la línea 251 conecta con Torrejón y Alcalá, y la 256 llega a Madrid (Canillejas) por Paracuellos.",
    },
    {
      titulo: "Servicios en Serracines",
      texto:
        "En Serracines están el colegio público, la escuela infantil y el consultorio médico, que depende del centro de salud de Paracuellos.",
    },
  ],

  /*
   * Vivienda — Dirección General del Catastro, estadística trimestral urbana
   * 3T 2026 (fichero Urbana_T03_2026, municipio INE 28057; metodología en
   * catastro.hacienda.gob.es/documentos/estadisticas/metodologia_trimestrales.pdf).
   * Verificado el 2026-12-10. "Uso residencial" = columna RESIDENCIAL. Los % de
   * antigüedad son sobre todos los inmuebles urbanos con año de construcción
   * (incluye también garajes, trasteros, locales y naves), sin solares ni
   * registros sin dato.
   */
  vivienda: {
    datos: [
      { etiqueta: "Inmuebles de uso residencial", valor: "1.192" },
      { etiqueta: "Inmuebles urbanos construidos desde 2000", valor: "49 %" },
      { etiqueta: "Inmuebles urbanos anteriores a 1980", valor: "6 %" },
    ],
    texto:
      "En Fresno de Torote casi la mitad de los inmuebles es de 2000 en adelante y apenas un 6 % es anterior a 1980. Es un mercado pequeño, repartido entre núcleos distintos que el comprador valora por separado.",
    fuente: "Dirección General del Catastro",
    periodo: "3T 2026",
    url: "https://www.catastro.hacienda.gob.es/documentos/estadisticas/trimestralesurbana/Urbana_T03_2026.xls",
  },

  /*
   * Zonas — verificado el 2026-12-10:
   * - Entidades Fresno de Torote, Serracines y Jardín de Serracines: Nomenclátor
   *   de la Comunidad de Madrid 2025 (https://gestiona3.madrid.org/iestadis/fijas/estructu/general/territorio/descarga/nomenme25.pdf).
   * - Jardín de Serracines: ordenanza de la tasa de agua (BOCM 01-10-2024,
   *   https://www.bocm.es/boletin/CM_Orden_BOCM/2024/10/01/BOCM-20241001-67.PDF):
   *   captaciones subterráneas; el Ayuntamiento asume la gestión en 2024 hasta
   *   la conexión con la red general (Canal de Isabel II).
   */
  zonas: [
    {
      titulo: "Fresno de Torote",
      texto:
        "El pueblo que da nombre al municipio, pequeño y tranquilo, con su casco antiguo.",
    },
    {
      titulo: "Serracines",
      texto:
        "Núcleo propio con su casco antiguo y zonas más nuevas. Aquí están el colegio, la escuela infantil y el consultorio del municipio.",
    },
    {
      titulo: "Jardín de Serracines",
      texto:
        "Urbanización separada de los dos pueblos. Se abastece de agua de pozos: desde 2024 la gestiona el Ayuntamiento, a la espera de conectarse a la red del Canal de Isabel II. Es algo por lo que el comprador preguntará.",
    },
  ],

  compradores: [
    "Familias de Torrejón, Daganzo o Paracuellos que buscan casa con parcela a un precio más bajo.",
    "Compradores que se mueven en coche y buscan tranquilidad.",
  ],

  consejos: [
    "Con pocas ventas al año, apoya el precio en ventas reales de Fresno, Serracines y pueblos cercanos.",
    "Ten a mano planos, licencias y cualquier ampliación legalizada: el banco del comprador lo revisará.",
    "Indica en el anuncio los minutos en coche a Torrejón, Alcalá y la R-2.",
  ],

  faqs: [
    {
      pregunta: "¿Cuánto vale una casa en Fresno de Torote?",
      respuesta:
        "No hay estadística oficial de precios para municipios de este tamaño. La valoramos comparando con ventas reales recientes de Fresno, Serracines y alrededores, según metros, parcela y estado.",
    },
    {
      pregunta: "¿Cómo se va de Fresno de Torote a Madrid?",
      respuesta:
        "En autobús con la línea 256 hasta Canillejas, pasando por Paracuellos y Barajas, o en coche por la M-113 y la R-2.",
    },
  ],

  vecinos: ["daganzo", "valdeavero", "camarma-de-esteruelas", "ajalvir"],

  pendiente: [
    "Plusvalía: localizar la ordenanza (pedirla al ayuntamiento; web y sede caídas)",
    "Revisar con Anderson",
  ],
};
