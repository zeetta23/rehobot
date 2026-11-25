import {
  obtenerConfiguracion,
  urlRedSocial,
  type RedesSociales,
} from "@/lib/firestore/configuracion";
import { MUNICIPIOS_CORREDOR_SEO, provinciaDe } from "@/lib/seo/corredor";

const APP_URL =
  process.env.NEXT_PUBLIC_APP_URL || "https://rehobot-rose.vercel.app";

/**
 * Datos estructurados (schema.org) de la empresa, en todas las páginas
 * públicas. Ayudan a Google a entender quién es Rehobot, dónde trabaja y a
 * no confundirla con otras empresas con el mismo nombre (p. ej. la LLC de
 * Filadelfia).
 *
 * Pendiente cuando el dueño lo facilite: ficha de Google (añadir a sameAs),
 * número RAIN, razón social y foto del fundador.
 */
export async function OrganizacionJsonLd() {
  const { empresa, redesSociales } = await obtenerConfiguracion();

  const sameAs = (Object.keys(redesSociales) as (keyof RedesSociales)[])
    .map((red) => urlRedSocial(red, redesSociales[red]))
    .filter((url): url is string => Boolean(url));

  const telefono = empresa.telefono?.replace(/\s+/g, "") || undefined;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    "@id": `${APP_URL}/#organizacion`,
    name: "Rehobot Real Estate",
    alternateName: "Rehobot Real Estate · Corredor del Henares",
    description:
      "Inmobiliaria del Corredor del Henares especializada en la venta de viviendas en Alcalá de Henares, Torrejón de Ardoz, Coslada y municipios de alrededor.",
    url: APP_URL,
    logo: `${APP_URL}/logo.png`,
    image: `${APP_URL}/logo.png`,
    telephone: telefono,
    email: empresa.email || undefined,
    address: {
      "@type": "PostalAddress",
      addressRegion: "Madrid",
      addressCountry: "ES",
    },
    areaServed: MUNICIPIOS_CORREDOR_SEO.map((municipio) => ({
      "@type": "City",
      name: municipio,
      containedInPlace: {
        "@type": "AdministrativeArea",
        name: `Provincia de ${provinciaDe(municipio)}`,
      },
    })),
    founder: {
      "@type": "Person",
      name: "Anderson Valente",
    },
    sameAs: sameAs.length > 0 ? sameAs : undefined,
  };

  return (
    <script
      type="application/ld+json"
      // JSON generado por nosotros, sin datos de usuario.
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
      }}
    />
  );
}
