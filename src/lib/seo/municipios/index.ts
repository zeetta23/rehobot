import type { MunicipioSEO } from "./tipos";
import { precioPortal } from "./comun";
import { ajalvir } from "./ajalvir";
import { alcalaDeHenares } from "./alcala-de-henares";
import { alovera } from "./alovera";
import { anchuelo } from "./anchuelo";
import { azuquecaDeHenares } from "./azuqueca-de-henares";
import { brihuega } from "./brihuega";
import { cabanillasDelCampo } from "./cabanillas-del-campo";
import { camarmaDeEsteruelas } from "./camarma-de-esteruelas";
import { chiloeches } from "./chiloeches";
import { cobena } from "./cobena";
import { corpa } from "./corpa";
import { coslada } from "./coslada";
import { daganzo } from "./daganzo";
import { fresnoDeTorote } from "./fresno-de-torote";
import { galapagos } from "./galapagos";
import { guadalajara } from "./guadalajara";
import { loeches } from "./loeches";
import { losSantosDeLaHumosa } from "./los-santos-de-la-humosa";
import { marchamalo } from "./marchamalo";
import { meco } from "./meco";
import { mejoradaDelCampo } from "./mejorada-del-campo";
import { nuevoBaztan } from "./nuevo-baztan";
import { olmedaDeLasFuentes } from "./olmeda-de-las-fuentes";
import { paracuellosDeJarama } from "./paracuellos-de-jarama";
import { pezuelaDeLasTorres } from "./pezuela-de-las-torres";
import { pioz } from "./pioz";
import { pozoDeGuadalajara } from "./pozo-de-guadalajara";
import { pozueloDelRey } from "./pozuelo-del-rey";
import { quer } from "./quer";
import { sanFernandoDeHenares } from "./san-fernando-de-henares";
import { santorcaz } from "./santorcaz";
import { torija } from "./torija";
import { torrejonDeArdoz } from "./torrejon-de-ardoz";
import { torrejonDelRey } from "./torrejon-del-rey";
import { torresDeLaAlameda } from "./torres-de-la-alameda";
import { tortolaDeHenares } from "./tortola-de-henares";
import { trijueque } from "./trijueque";
import { valdeavero } from "./valdeavero";
import { valdeaveruelo } from "./valdeaveruelo";
import { valverdeDeAlcala } from "./valverde-de-alcala";
import { velillaDeSanAntonio } from "./velilla-de-san-antonio";
import { villalbilla } from "./villalbilla";
import { villanuevaDeLaTorre } from "./villanueva-de-la-torre";
import { yebes } from "./yebes";
import { yunqueraDeHenares } from "./yunquera-de-henares";

export type { MunicipioSEO, DatoConFuente } from "./tipos";

/** Todos los municipios con ficha (publicados o en borrador). Un import por archivo. */
const FICHAS: MunicipioSEO[] = [
  ajalvir,
  alcalaDeHenares,
  alovera,
  anchuelo,
  azuquecaDeHenares,
  brihuega,
  cabanillasDelCampo,
  camarmaDeEsteruelas,
  chiloeches,
  cobena,
  corpa,
  coslada,
  daganzo,
  fresnoDeTorote,
  galapagos,
  guadalajara,
  loeches,
  losSantosDeLaHumosa,
  marchamalo,
  meco,
  mejoradaDelCampo,
  nuevoBaztan,
  olmedaDeLasFuentes,
  paracuellosDeJarama,
  pezuelaDeLasTorres,
  pioz,
  pozoDeGuadalajara,
  pozueloDelRey,
  quer,
  sanFernandoDeHenares,
  santorcaz,
  torija,
  torrejonDeArdoz,
  torrejonDelRey,
  torresDeLaAlameda,
  tortolaDeHenares,
  trijueque,
  valdeavero,
  valdeaveruelo,
  valverdeDeAlcala,
  velillaDeSanAntonio,
  villalbilla,
  villanuevaDeLaTorre,
  yebes,
  yunqueraDeHenares,
];

const fmtEuros = new Intl.NumberFormat("es-ES", {
  maximumFractionDigits: 0,
  useGrouping: "always",
});

/**
 * Completa las fichas sin precio oficial con el de portales y añade la cifra
 * a la pregunta "¿Cuánto vale…?".
 */
function completar(m: MunicipioSEO): MunicipioSEO {
  if (m.precio) return m;
  const precio = precioPortal(m.slug);
  if (!precio) return m;
  const frase =
    precio.etiqueta === "Precio medio de los anuncios"
      ? `Según Fotocasa, el precio medio de los anuncios de vivienda en venta en ${m.nombre} fue de ${fmtEuros.format(precio.m2.valor)} €/m² en ${precio.m2.periodo}.`
      : `RealAdvisor estima un precio medio de ${fmtEuros.format(precio.m2.valor)} €/m² en ${m.nombre} (${precio.m2.periodo}).`;
  return {
    ...m,
    precio,
    faqs: m.faqs.map((f) =>
      f.pregunta.startsWith("¿Cuánto vale")
        ? { ...f, respuesta: `${frase} ${f.respuesta}` }
        : f,
    ),
  };
}

const TODOS: MunicipioSEO[] = FICHAS.map(completar);

/**
 * En desarrollo (`npm run dev`) se ven también los borradores para poder
 * revisarlos; en producción solo los marcados como `publicado`.
 */
const VER_BORRADORES = process.env.NODE_ENV === "development";

export function municipiosVisibles(): MunicipioSEO[] {
  return TODOS.filter((m) => m.publicado || VER_BORRADORES);
}

export function municipiosPublicados(): MunicipioSEO[] {
  return TODOS.filter((m) => m.publicado);
}

/** Todas las fichas, publicadas o no (p. ej. para las páginas de plusvalía, que van por su cuenta). */
export function todosLosMunicipios(): MunicipioSEO[] {
  return TODOS;
}

export function obtenerMunicipio(slug: string): MunicipioSEO | undefined {
  return municipiosVisibles().find((m) => m.slug === slug);
}

/** Nombre de un municipio por slug aunque no tenga ficha (para enlaces). */
export function nombreMunicipio(slug: string): string | undefined {
  return TODOS.find((m) => m.slug === slug)?.nombre;
}
