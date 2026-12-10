/**
 * Modelo de datos de las páginas "Vender piso en [municipio]".
 *
 * Reglas (ver brief SEO §4):
 * - Toda cifra lleva fuente, periodo y URL del documento ORIGINAL
 *   (Ministerio, Notariado, INE, ordenanza fiscal…), nunca de un blog.
 * - Nada inventado: si no hay dato, el campo se deja sin rellenar y la
 *   sección no se pinta.
 * - Se revisa cada trimestre: actualizar `revisado` al tocar los datos.
 */

export interface DatoConFuente {
  /** Valor numérico tal cual en la fuente. */
  valor: number;
  /** Periodo al que se refiere: "3T 2026", "2025", "octubre 2026"… */
  periodo: string;
  /** Nombre de la fuente tal y como se mostrará: "Ministerio de Vivienda". */
  fuente: string;
  /** URL del documento original. */
  url: string;
}

export interface ParrafoConTitulo {
  titulo: string;
  texto: string;
}

export interface PreguntaFrecuente {
  pregunta: string;
  respuesta: string;
}

export interface MunicipioSEO {
  slug: string;
  nombre: string;
  provincia: "Madrid" | "Guadalajara";
  /**
   * Cómo llamar a la vivienda en titulares: "piso" (por defecto) o "casa" en
   * municipios donde predominan chalets y urbanizaciones.
   */
  objetoVenta?: "piso" | "casa";
  /** Solo los publicados generan página, entran en el sitemap y se enlazan. */
  publicado: boolean;
  /** Fecha (YYYY-MM-DD) de la última revisión de datos y textos. */
  revisado: string;

  /** Title de Google (≤ 60 caracteres aprox.). */
  seoTitulo: string;
  /** Meta description (≤ 155 caracteres aprox.). */
  seoDescripcion: string;

  /**
   * Primer párrafo: respuesta directa a "¿cuánto vale y cómo vendo mi piso en
   * X?". Es lo que citan Google y los buscadores con IA.
   */
  respuestaDirecta: string;

  poblacion?: DatoConFuente;

  precio?: {
    /** €/m² de referencia principal. */
    m2: DatoConFuente;
    /** Qué mide la cifra principal (por defecto "Precio medio de referencia"). */
    etiqueta?: string;
    /** Variación interanual en %, misma fuente que m2. */
    variacionAnualPct?: DatoConFuente;
    /** Segunda referencia (p. ej. Notariado frente a tasación). */
    complementario?: DatoConFuente & { etiqueta: string };
    /** Explicación corta de qué mide la cifra. */
    nota?: string;
  };

  /** Contexto local que cambia de verdad entre municipios. */
  contexto: ParrafoConTitulo[];

  /**
   * Cómo es el parque de viviendas (Censo INE / Catastro): cifras con fuente
   * y una lectura de qué significa para vender. Si no hay dato oficial, se omite.
   */
  vivienda?: {
    /** 2-4 cifras cortas: { etiqueta: "Viviendas en edificios de 3 o más", valor: "78 %" }. */
    datos: { etiqueta: string; valor: string }[];
    /** Qué significa para quien vende (1-2 frases). */
    texto: string;
    fuente: string;
    periodo: string;
    url: string;
  };

  /** Barrios, zonas y urbanizaciones con nombre propio y qué las distingue. */
  zonas?: ParrafoConTitulo[];

  /** Quién compra aquí y qué valora. */
  compradores: string[];

  /** Errores de precio y plazos típicos en este municipio. */
  consejos: string[];

  plusvalia?: {
    tipoGravamen: DatoConFuente;
    /** Texto corto sobre coeficientes del método objetivo. */
    coeficientes: string;
    /** Bonificación en herencias, si la hay. */
    bonificacionHerencias?: string;
    /** URL de la ordenanza fiscal vigente. */
    ordenanzaUrl: string;
  };

  faqs: PreguntaFrecuente[];

  /** Slugs de municipios cercanos para enlazar. */
  vecinos: string[];

  /**
   * Notas internas para revisar con el agente antes de publicar. No se
   * muestran en la web.
   */
  pendiente?: string[];
}
