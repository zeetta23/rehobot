/**
 * Google Analytics 4. Solo se carga si el visitante acepta las cookies
 * analíticas (ver GoogleAnalytics.tsx). Sin consentimiento, `eventoGA` no
 * hace nada.
 */
export const GA_ID = "G-352KTXYLSN";

type Gtag = (...args: unknown[]) => void;

export function eventoGA(nombre: string, parametros: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;
  const gtag = (window as unknown as { gtag?: Gtag }).gtag;
  if (typeof gtag !== "function") return;
  if (window.location.pathname.startsWith("/admin")) return;
  gtag("event", nombre, parametros);
}
