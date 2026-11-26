"use client";

import { useEffect } from "react";
import Script from "next/script";
import { useCookieConsent } from "@/lib/cookies/consent";
import { GA_ID, eventoGA } from "@/lib/analytics/ga";

/**
 * Carga GA4 solo con consentimiento de cookies analíticas y en producción.
 * Las páginas vistas al navegar las cuenta GA4 solo (medición mejorada,
 * «cambios de página según el historial»). Aquí se añaden los clics en
 * teléfono y WhatsApp; los formularios se miden en `crearLead`.
 */
export function GoogleAnalytics() {
  const { consent, loaded } = useCookieConsent();
  const activo =
    loaded && Boolean(consent?.analiticas) && process.env.NODE_ENV === "production";

  // Si retira el consentimiento, GA deja de enviar datos en esta visita.
  useEffect(() => {
    if (!loaded) return;
    (window as unknown as Record<string, unknown>)[`ga-disable-${GA_ID}`] = !consent?.analiticas;
  }, [loaded, consent?.analiticas]);

  useEffect(() => {
    if (!activo) return;
    function alClic(e: MouseEvent) {
      const a = (e.target as Element | null)?.closest?.("a[href]");
      if (!a) return;
      const href = a.getAttribute("href") ?? "";
      const pagina = window.location.pathname;
      if (href.startsWith("tel:")) eventoGA("clic_telefono", { pagina });
      else if (/wa\.me|whatsapp\.com/i.test(href)) eventoGA("clic_whatsapp", { pagina });
    }
    document.addEventListener("click", alClic);
    return () => document.removeEventListener("click", alClic);
  }, [activo]);

  if (!activo) return null;

  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
      <Script id="ga4" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA_ID}', { anonymize_ip: true });`}
      </Script>
    </>
  );
}
