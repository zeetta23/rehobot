/**
 * Modelo de las guías por situación (/guias/[slug]).
 *
 * Reglas:
 * - Cada afirmación legal o fiscal se apoya en una fuente oficial (BOE, AEAT,
 *   BOCM, DOCM…) listada en `fuentes`. Nada de blogs.
 * - Primer párrafo = respuesta directa (lo que citan Google y los buscadores
 *   con IA).
 * - Se revisan cada año (cambian tipos y bonificaciones autonómicas).
 */

export interface SeccionGuia {
  titulo: string;
  /** Párrafos de texto plano. */
  parrafos?: string[];
  /** Lista de puntos (pasos, requisitos…). */
  lista?: string[];
  /** Si la lista es una secuencia de pasos, se numera. */
  pasos?: boolean;
  /** Recuadro destacado (aviso, consejo). */
  aviso?: string;
  /** Enlaces internos al final de la sección (calculadoras, otras guías…). */
  enlaces?: { texto: string; href: string }[];
}

export interface FuenteGuia {
  nombre: string;
  url: string;
}

export interface Guia {
  slug: string;
  /** Título visible (H1). */
  titulo: string;
  /** Texto corto para tarjetas y enlaces. */
  resumen: string;
  seoTitulo: string;
  seoDescripcion: string;
  publicado: boolean;
  revisado: string;
  respuestaDirecta: string;
  secciones: SeccionGuia[];
  faqs: { pregunta: string; respuesta: string }[];
  fuentes: FuenteGuia[];
  /** Slugs de otras guías relacionadas. */
  relacionadas: string[];
  /** Si conviene enlazar a la calculadora de plusvalía. */
  enlazarCalculadora?: boolean;
  pendiente?: string[];
}
