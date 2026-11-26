import { ZONAS_TRABAJO, slugMunicipio } from "./corredor";
import { PRECIOS_CORREDOR, MIVAU_PERIODO } from "./precios-mivau";
import { PRECIOS_PORTALES } from "./precios-portales";

/**
 * Precio de referencia €/m² por municipio para el valorador orientativo.
 * Prioridad: MIVAU (valor tasado oficial) → Fotocasa (anuncios) → RealAdvisor
 * (estimación). Solo datos ya verificados y documentados en sus archivos.
 */
export interface PrecioReferencia {
  nombre: string;
  slug: string;
  zona: string;
  m2: number;
  /** Texto corto para mostrar: "valor tasado (Ministerio de Vivienda, 2.º trimestre 2026)". */
  fuente: string;
}

function referencia(slug: string): { m2: number; fuente: string } | undefined {
  const oficial = PRECIOS_CORREDOR.find((p) => p.slug === slug);
  if (oficial) {
    return {
      m2: oficial.m2,
      fuente: `valor tasado medio (Ministerio de Vivienda, ${MIVAU_PERIODO})`,
    };
  }
  const portal = PRECIOS_PORTALES.find((p) => p.slug === slug);
  if (portal) {
    return {
      m2: portal.m2,
      fuente:
        portal.fuente === "fotocasa"
          ? `precio medio de los anuncios (Fotocasa, ${portal.periodo})`
          : `estimación de RealAdvisor (${portal.periodo})`,
    };
  }
  return undefined;
}

export const PRECIOS_REFERENCIA: PrecioReferencia[] = ZONAS_TRABAJO.flatMap((z) =>
  z.municipios.flatMap((nombre) => {
    const slug = slugMunicipio(nombre);
    const r = referencia(slug);
    return r ? [{ nombre, slug, zona: z.zona, ...r }] : [];
  }),
);

/** Busca por nombre exacto (como se guarda en el lead) o por slug. */
export function precioReferencia(nombreOSlug: string): PrecioReferencia | undefined {
  const s = slugMunicipio(nombreOSlug);
  return PRECIOS_REFERENCIA.find((p) => p.slug === s);
}

/** Margen del rango orientativo a cada lado de la referencia. */
export const MARGEN_RANGO = 0.1;

/** Redondea a miles para no dar una falsa sensación de precisión. */
export function rangoOrientativo(m2Ref: number, metros: number): { min: number; max: number } {
  const base = m2Ref * metros;
  const r = (n: number) => Math.round(n / 1000) * 1000;
  return { min: r(base * (1 - MARGEN_RANGO)), max: r(base * (1 + MARGEN_RANGO)) };
}
