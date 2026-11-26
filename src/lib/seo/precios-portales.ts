/**
 * Precios de portales para los municipios SIN estadística oficial (MIVAU solo
 * publica municipios de más de 25.000 habitantes).
 *
 * - Fotocasa: índice mensual de precios de OFERTA (anuncios) por municipio.
 *   Extraído el 2026-11-26 de la tabla "Histórico" de cada página.
 *   Excluidos los municipios en los que Fotocasa muestra en realidad la media
 *   provincial (Anchuelo, Corpa, Fresno de Torote, Santorcaz, Olmeda de las
 *   Fuentes, Valverde de Alcalá).
 *   También excluidos (muestra demasiado pequeña, variación anual > ±40 %):
 *   Daganzo (Fotocasa 3.989 €/m², +84,9 %), Pezuela, Trijueque, Yunquera y
 *   Torija.
 * - RealAdvisor: estimación por modelo (anuncios, ventas históricas,
 *   tasaciones y datos geoespaciales) para esos 11 municipios.
 * - `muestraPequena` queda para futuras actualizaciones (hoy ninguno).
 *
 * Actualizar cada trimestre. idealista bloquea el acceso automático: no usar.
 */

export interface PrecioPortal {
  slug: string;
  fuente: "fotocasa" | "realadvisor";
  m2: number;
  /** Mes del dato, tal y como lo publica la fuente. */
  periodo: string;
  anualPct?: number;
  muestraPequena: boolean;
  url: string;
}

export const PRECIOS_PORTALES: PrecioPortal[] = [
  { slug: "ajalvir", fuente: "fotocasa", m2: 2478, periodo: "noviembre de 2026", anualPct: -0.2, muestraPequena: false, url: "https://www.fotocasa.es/es/indice-precio-vivienda/ajalvir/todas-las-zonas" },
  { slug: "alovera", fuente: "fotocasa", m2: 2050, periodo: "noviembre de 2026", anualPct: 13.8, muestraPequena: false, url: "https://www.fotocasa.es/es/indice-precio-vivienda/alovera/todas-las-zonas" },
  { slug: "brihuega", fuente: "fotocasa", m2: 959, periodo: "octubre de 2026", anualPct: 15.2, muestraPequena: false, url: "https://www.fotocasa.es/es/indice-precio-vivienda/brihuega/todas-las-zonas" },
  { slug: "cabanillas-del-campo", fuente: "fotocasa", m2: 1727, periodo: "noviembre de 2026", anualPct: 11.3, muestraPequena: false, url: "https://www.fotocasa.es/es/indice-precio-vivienda/cabanillas-del-campo/todas-las-zonas" },
  { slug: "camarma-de-esteruelas", fuente: "fotocasa", m2: 2198, periodo: "noviembre de 2026", anualPct: 8.8, muestraPequena: false, url: "https://www.fotocasa.es/es/indice-precio-vivienda/camarma-de-esteruelas/todas-las-zonas" },
  { slug: "chiloeches", fuente: "fotocasa", m2: 1424, periodo: "noviembre de 2026", anualPct: 4.3, muestraPequena: false, url: "https://www.fotocasa.es/es/indice-precio-vivienda/chiloeches/todas-las-zonas" },
  { slug: "cobena", fuente: "fotocasa", m2: 2417, periodo: "noviembre de 2026", anualPct: 10.7, muestraPequena: false, url: "https://www.fotocasa.es/es/indice-precio-vivienda/cobena/todas-las-zonas" },
  { slug: "daganzo", fuente: "realadvisor", m2: 2551, periodo: "octubre de 2026", muestraPequena: false, url: "https://realadvisor.es/es/precios-viviendas/municipio-daganzo-de-arriba" },
  { slug: "galapagos", fuente: "fotocasa", m2: 1601, periodo: "noviembre de 2026", anualPct: 16.1, muestraPequena: false, url: "https://www.fotocasa.es/es/indice-precio-vivienda/galapagos/todas-las-zonas" },
  { slug: "loeches", fuente: "fotocasa", m2: 2035, periodo: "noviembre de 2026", anualPct: -5.4, muestraPequena: false, url: "https://www.fotocasa.es/es/indice-precio-vivienda/loeches/todas-las-zonas" },
  { slug: "los-santos-de-la-humosa", fuente: "fotocasa", m2: 1504, periodo: "noviembre de 2026", anualPct: 33.9, muestraPequena: false, url: "https://www.fotocasa.es/es/indice-precio-vivienda/los-santos-de-la-humosa/todas-las-zonas" },
  { slug: "marchamalo", fuente: "fotocasa", m2: 1632, periodo: "noviembre de 2026", anualPct: 0.9, muestraPequena: false, url: "https://www.fotocasa.es/es/indice-precio-vivienda/marchamalo/todas-las-zonas" },
  { slug: "meco", fuente: "fotocasa", m2: 2167, periodo: "noviembre de 2026", anualPct: -0.3, muestraPequena: false, url: "https://www.fotocasa.es/es/indice-precio-vivienda/meco/todas-las-zonas" },
  { slug: "mejorada-del-campo", fuente: "fotocasa", m2: 2226, periodo: "noviembre de 2026", anualPct: 11.5, muestraPequena: false, url: "https://www.fotocasa.es/es/indice-precio-vivienda/mejorada-del-campo/todas-las-zonas" },
  { slug: "nuevo-baztan", fuente: "fotocasa", m2: 1663, periodo: "noviembre de 2026", anualPct: 33.5, muestraPequena: false, url: "https://www.fotocasa.es/es/indice-precio-vivienda/nuevo-baztan/todas-las-zonas" },
  { slug: "paracuellos-de-jarama", fuente: "fotocasa", m2: 3310, periodo: "noviembre de 2026", anualPct: 19.2, muestraPequena: false, url: "https://www.fotocasa.es/es/indice-precio-vivienda/paracuellos-de-jarama/todas-las-zonas" },
  { slug: "pezuela-de-las-torres", fuente: "realadvisor", m2: 1376, periodo: "octubre de 2026", muestraPequena: false, url: "https://realadvisor.es/es/precios-viviendas/municipio-pezuela-de-las-torres" },
  { slug: "pioz", fuente: "fotocasa", m2: 1781, periodo: "noviembre de 2026", anualPct: 11.4, muestraPequena: false, url: "https://www.fotocasa.es/es/indice-precio-vivienda/pioz/todas-las-zonas" },
  { slug: "pozo-de-guadalajara", fuente: "fotocasa", m2: 1732, periodo: "noviembre de 2026", anualPct: -2.5, muestraPequena: false, url: "https://www.fotocasa.es/es/indice-precio-vivienda/pozo-de-guadalajara/todas-las-zonas" },
  { slug: "pozuelo-del-rey", fuente: "fotocasa", m2: 1789, periodo: "noviembre de 2026", anualPct: -8.9, muestraPequena: false, url: "https://www.fotocasa.es/es/indice-precio-vivienda/pozuelo-del-rey/todas-las-zonas" },
  { slug: "quer", fuente: "fotocasa", m2: 1326, periodo: "noviembre de 2026", anualPct: -13.9, muestraPequena: false, url: "https://www.fotocasa.es/es/indice-precio-vivienda/quer/todas-las-zonas" },
  { slug: "torija", fuente: "realadvisor", m2: 1307, periodo: "octubre de 2026", muestraPequena: false, url: "https://realadvisor.es/es/precios-viviendas/municipio-torija" },
  { slug: "torrejon-del-rey", fuente: "fotocasa", m2: 1676, periodo: "noviembre de 2026", anualPct: 17.2, muestraPequena: false, url: "https://www.fotocasa.es/es/indice-precio-vivienda/torrejon-del-rey/todas-las-zonas" },
  { slug: "torres-de-la-alameda", fuente: "fotocasa", m2: 1865, periodo: "noviembre de 2026", anualPct: 8.3, muestraPequena: false, url: "https://www.fotocasa.es/es/indice-precio-vivienda/torres-de-la-alameda/todas-las-zonas" },
  { slug: "tortola-de-henares", fuente: "fotocasa", m2: 1676, periodo: "noviembre de 2026", anualPct: 37.1, muestraPequena: false, url: "https://www.fotocasa.es/es/indice-precio-vivienda/tortola-de-henares/todas-las-zonas" },
  { slug: "trijueque", fuente: "realadvisor", m2: 1618, periodo: "octubre de 2026", muestraPequena: false, url: "https://realadvisor.es/es/precios-viviendas/municipio-trijueque" },
  { slug: "valdeavero", fuente: "fotocasa", m2: 1552, periodo: "noviembre de 2026", anualPct: 17.0, muestraPequena: false, url: "https://www.fotocasa.es/es/indice-precio-vivienda/valdeavero/todas-las-zonas" },
  { slug: "valdeaveruelo", fuente: "fotocasa", m2: 1154, periodo: "noviembre de 2026", anualPct: 11.9, muestraPequena: false, url: "https://www.fotocasa.es/es/indice-precio-vivienda/valdeaveruelo/todas-las-zonas" },
  { slug: "velilla-de-san-antonio", fuente: "fotocasa", m2: 1933, periodo: "noviembre de 2026", anualPct: -12.9, muestraPequena: false, url: "https://www.fotocasa.es/es/indice-precio-vivienda/velilla-de-san-antonio/todas-las-zonas" },
  { slug: "villalbilla", fuente: "fotocasa", m2: 2179, periodo: "noviembre de 2026", anualPct: -6.2, muestraPequena: false, url: "https://www.fotocasa.es/es/indice-precio-vivienda/villalbilla/todas-las-zonas" },
  { slug: "villanueva-de-la-torre", fuente: "fotocasa", m2: 1779, periodo: "noviembre de 2026", anualPct: -11.3, muestraPequena: false, url: "https://www.fotocasa.es/es/indice-precio-vivienda/villanueva-de-la-torre/todas-las-zonas" },
  { slug: "yebes", fuente: "fotocasa", m2: 1410, periodo: "noviembre de 2026", anualPct: -19.5, muestraPequena: false, url: "https://www.fotocasa.es/es/indice-precio-vivienda/yebes/todas-las-zonas" },
  { slug: "yunquera-de-henares", fuente: "realadvisor", m2: 1384, periodo: "octubre de 2026", muestraPequena: false, url: "https://realadvisor.es/es/precios-viviendas/municipio-yunquera-de-henares" },
  { slug: "anchuelo", fuente: "realadvisor", m2: 1635, periodo: "octubre de 2026", muestraPequena: false, url: "https://realadvisor.es/es/precios-viviendas/municipio-anchuelo" },
  { slug: "corpa", fuente: "realadvisor", m2: 1609, periodo: "octubre de 2026", muestraPequena: false, url: "https://realadvisor.es/es/precios-viviendas/municipio-corpa" },
  { slug: "fresno-de-torote", fuente: "realadvisor", m2: 2035, periodo: "octubre de 2026", muestraPequena: false, url: "https://realadvisor.es/es/precios-viviendas/municipio-fresno-de-torote" },
  { slug: "olmeda-de-las-fuentes", fuente: "realadvisor", m2: 1637, periodo: "octubre de 2026", muestraPequena: false, url: "https://realadvisor.es/es/precios-viviendas/municipio-olmeda-de-las-fuentes" },
  { slug: "santorcaz", fuente: "realadvisor", m2: 1609, periodo: "octubre de 2026", muestraPequena: false, url: "https://realadvisor.es/es/precios-viviendas/municipio-santorcaz" },
  { slug: "valverde-de-alcala", fuente: "realadvisor", m2: 2046, periodo: "octubre de 2026", muestraPequena: false, url: "https://realadvisor.es/es/precios-viviendas/municipio-valverde-de-alcala" },
];
