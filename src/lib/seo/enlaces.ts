/**
 * Enlaces cruzados entre municipios, plusvalías y guías. Así cada página
 * lleva a las demás que le pueden servir al mismo propietario, y Google
 * entiende cómo se relacionan.
 */
import { obtenerGuia } from "@/lib/seo/guias";
import { obtenerMunicipio } from "@/lib/seo/municipios";
import { tienePaginaPlusvalia } from "@/lib/plusvalia/paginas";

/** Guías que sirven a casi cualquiera que vende, por orden de interés. */
const GUIAS_PARA_VENDER = [
  "vender-piso-heredado",
  "vender-para-comprar-otra-vivienda",
  "vender-piso-divorcio",
  "vender-piso-con-hipoteca",
  "impuestos-vender-piso-irpf",
  "vender-casa-padres-mayores",
  "cuanto-tarda-en-venderse-un-piso",
  "documentos-para-vender-un-piso",
];

/** Guías más ligadas a la plusvalía y los impuestos. */
const GUIAS_PARA_PLUSVALIA = [
  "vender-piso-heredado",
  "vender-piso-proindiviso-herederos",
  "impuestos-vender-piso-irpf",
  "exencion-reinversion-vivienda-habitual",
  "valor-referencia-catastro",
];

/** Municipios con más compraventas: los que se enlazan desde las guías. */
const MUNICIPIOS_PRINCIPALES = [
  "alcala-de-henares",
  "torrejon-de-ardoz",
  "coslada",
  "san-fernando-de-henares",
  "guadalajara",
  "azuqueca-de-henares",
  "mejorada-del-campo",
  "paracuellos-de-jarama",
];

/** Situación que se preselecciona en el valorador según la guía. */
const SITUACION_POR_GUIA: Record<string, string> = {
  "vender-piso-heredado": "herencia",
  "vender-piso-proindiviso-herederos": "herencia",
  "vender-casa-padres-mayores": "herencia",
  "vender-piso-divorcio": "divorcio",
  "vender-para-comprar-otra-vivienda": "comprar-otra",
  "exencion-reinversion-vivienda-habitual": "comprar-otra",
  "vender-piso-con-inquilino": "alquilada",
};

export interface Enlace {
  href: string;
  texto: string;
}

function guias(slugs: string[], excluir?: string): Enlace[] {
  return slugs
    .filter((s) => s !== excluir)
    .map((s) => obtenerGuia(s))
    .filter((g): g is NonNullable<typeof g> => Boolean(g))
    .map((g) => ({ href: `/guias/${g.slug}`, texto: g.titulo }));
}

export function guiasParaVender(): Enlace[] {
  return guias(GUIAS_PARA_VENDER);
}

export function guiasParaPlusvalia(): Enlace[] {
  return guias(GUIAS_PARA_PLUSVALIA);
}

/** Páginas de vender piso de los municipios grandes (solo las que existen). */
export function municipiosPrincipales(): Enlace[] {
  return MUNICIPIOS_PRINCIPALES.map((s) => obtenerMunicipio(s))
    .filter((m): m is NonNullable<typeof m> => Boolean(m))
    .map((m) => ({ href: `/vender-piso/${m.slug}`, texto: `Vender piso en ${m.nombre}` }));
}

/** Plusvalía de los municipios grandes (solo las que tienen página). */
export function plusvaliasPrincipales(): Enlace[] {
  return MUNICIPIOS_PRINCIPALES.filter((s) => tienePaginaPlusvalia(s))
    .map((s) => obtenerMunicipio(s))
    .filter((m): m is NonNullable<typeof m> => Boolean(m))
    .map((m) => ({
      href: `/calculadoras/plusvalia-municipal/${m.slug}`,
      texto: `Plusvalía en ${m.nombre}`,
    }));
}

export function situacionDeGuia(slug: string): string | undefined {
  return SITUACION_POR_GUIA[slug];
}
