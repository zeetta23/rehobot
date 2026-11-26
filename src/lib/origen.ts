/**
 * Atribución de leads: de dónde viene cada contacto.
 *
 * Al llegar a la web guardamos en sessionStorage (solo dura mientras la
 * pestaña está abierta y no sale del navegador salvo que la persona envíe un
 * formulario) la primera página que vio y de qué web venía. Así, aunque
 * entre por /vender-piso/coslada desde Google y rellene el formulario en
 * /vender, el lead dirá "Fuente: Google · Entrada: /vender-piso/coslada".
 *
 * No usa cookies ni identificadores: es información de la propia visita,
 * necesaria para gestionar la solicitud que el usuario nos envía.
 */

const CLAVE = "rehobot:primera-visita";

export interface PrimeraVisita {
  /** Ruta + query de la primera página vista en la sesión. */
  entrada: string;
  /** Web externa desde la que llegó (null si directo o interno). */
  referer: string | null;
  utmSource: string | null;
  utmMedium: string | null;
  utmCampaign: string | null;
}

/** Llamar una vez al cargar cualquier página pública. Idempotente. */
export function registrarPrimeraVisita(): void {
  if (typeof window === "undefined") return;
  try {
    if (window.sessionStorage.getItem(CLAVE)) return;
    const url = new URL(window.location.href);
    const refererExterno = esExterno(document.referrer)
      ? document.referrer
      : null;
    const visita: PrimeraVisita = {
      entrada: url.pathname + url.search,
      referer: refererExterno,
      utmSource: url.searchParams.get("utm_source"),
      utmMedium: url.searchParams.get("utm_medium"),
      utmCampaign: url.searchParams.get("utm_campaign"),
    };
    window.sessionStorage.setItem(CLAVE, JSON.stringify(visita));
  } catch {
    // Navegación privada o almacenamiento bloqueado: seguimos sin atribución.
  }
}

export function leerPrimeraVisita(): PrimeraVisita | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.sessionStorage.getItem(CLAVE);
    return raw ? (JSON.parse(raw) as PrimeraVisita) : null;
  } catch {
    return null;
  }
}

function esExterno(referer: string): boolean {
  if (!referer) return false;
  try {
    return new URL(referer).host !== window.location.host;
  } catch {
    return false;
  }
}

/** Fuentes conocidas por dominio del referer, en lenguaje del dueño. */
const FUENTES: { patron: RegExp; nombre: string }[] = [
  { patron: /(^|\.)google\./, nombre: "Google" },
  { patron: /(^|\.)bing\.com$/, nombre: "Bing" },
  { patron: /(^|\.)duckduckgo\.com$/, nombre: "DuckDuckGo" },
  { patron: /(^|\.)(chatgpt\.com|openai\.com)$/, nombre: "ChatGPT" },
  { patron: /(^|\.)perplexity\.ai$/, nombre: "Perplexity" },
  { patron: /(^|\.)(facebook\.com|fb\.com|fb\.me)$/, nombre: "Facebook" },
  { patron: /(^|\.)instagram\.com$/, nombre: "Instagram" },
  { patron: /(^|\.)(t\.co|twitter\.com|x\.com)$/, nombre: "X/Twitter" },
  { patron: /(^|\.)linkedin\.com$/, nombre: "LinkedIn" },
  { patron: /(^|\.)(whatsapp\.com|wa\.me)$/, nombre: "WhatsApp" },
  { patron: /(^|\.)idealista\.com$/, nombre: "Idealista" },
  { patron: /(^|\.)fotocasa\.es$/, nombre: "Fotocasa" },
];

/**
 * Etiqueta legible de la fuente: "Google", "Facebook (anuncio)",
 * "Directo"… Las campañas con utm_source mandan sobre el referer.
 */
export function clasificarFuente(visita: PrimeraVisita | null): string | null {
  if (!visita) return null;

  if (visita.utmSource) {
    const medio = (visita.utmMedium || "").toLowerCase();
    const esPago = /cpc|ppc|paid|ads?$|social_paid/.test(medio);
    const nombre = nombreBonito(visita.utmSource);
    return esPago ? `${nombre} (anuncio)` : nombre;
  }

  if (!visita.referer) return "Directo";

  try {
    const host = new URL(visita.referer).hostname.replace(/^www\./, "");
    const conocida = FUENTES.find((f) => f.patron.test(host));
    return conocida ? conocida.nombre : host;
  } catch {
    return null;
  }
}

function nombreBonito(utmSource: string): string {
  const s = utmSource.trim().toLowerCase();
  const mapa: Record<string, string> = {
    google: "Google",
    facebook: "Facebook",
    fb: "Facebook",
    instagram: "Instagram",
    ig: "Instagram",
    meta: "Meta",
    whatsapp: "WhatsApp",
    buzoneo: "Buzoneo (QR)",
    qr: "Buzoneo (QR)",
    idealista: "Idealista",
  };
  return mapa[s] || utmSource;
}
