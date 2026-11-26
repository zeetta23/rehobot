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
  publicado: false,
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
