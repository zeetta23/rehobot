import type { MetadataRoute } from "next";
import { listarInmueblesPublicos } from "@/lib/firestore/inmuebles";
import { municipiosPublicados } from "@/lib/seo/municipios";
import { municipiosPublicadosConPlusvalia } from "@/lib/plusvalia/paginas";
import { guiasPublicadas } from "@/lib/seo/guias";

const APP_URL =
  process.env.NEXT_PUBLIC_APP_URL || "https://rehobot-rose.vercel.app";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const ahora = new Date();

  const paginasFijas: MetadataRoute.Sitemap = [
    {
      url: `${APP_URL}/`,
      lastModified: ahora,
      changeFrequency: "daily",
      priority: 1.0,
    },
    {
      url: `${APP_URL}/inmuebles`,
      lastModified: ahora,
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${APP_URL}/vender`,
      lastModified: ahora,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${APP_URL}/calculadoras/gastos-venta-vivienda`,
      lastModified: ahora,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${APP_URL}/calculadoras/plusvalia-municipal`,
      lastModified: ahora,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${APP_URL}/inversores`,
      lastModified: ahora,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${APP_URL}/nosotros`,
      lastModified: ahora,
      changeFrequency: "yearly",
      priority: 0.5,
    },
    {
      url: `${APP_URL}/contacto`,
      lastModified: ahora,
      changeFrequency: "yearly",
      priority: 0.5,
    },
    {
      url: `${APP_URL}/aviso-legal`,
      lastModified: ahora,
      changeFrequency: "yearly",
      priority: 0.2,
    },
    {
      url: `${APP_URL}/privacidad`,
      lastModified: ahora,
      changeFrequency: "yearly",
      priority: 0.2,
    },
    {
      url: `${APP_URL}/cookies`,
      lastModified: ahora,
      changeFrequency: "yearly",
      priority: 0.2,
    },
  ];

  // Páginas "Vender piso en [municipio]" (solo las publicadas)
  const paginasMunicipios: MetadataRoute.Sitemap = municipiosPublicados().map(
    (m) => ({
      url: `${APP_URL}/vender-piso/${m.slug}`,
      lastModified: new Date(m.revisado),
      changeFrequency: "monthly" as const,
      priority: 0.9,
    }),
  );

  // Plusvalía por municipio (todas, aunque su página de vender siga en borrador)
  const paginasPlusvalia: MetadataRoute.Sitemap = municipiosPublicadosConPlusvalia().map((m) => ({
    url: `${APP_URL}/calculadoras/plusvalia-municipal/${m.slug}`,
    lastModified: new Date(m.revisado),
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  // Guías por situación (solo las publicadas) y su índice
  const guias = guiasPublicadas();
  const paginasGuias: MetadataRoute.Sitemap =
    guias.length === 0
      ? []
      : [
          { url: `${APP_URL}/guias`, lastModified: ahora, changeFrequency: "monthly" as const, priority: 0.7 },
          ...guias.map((g) => ({
            url: `${APP_URL}/guias/${g.slug}`,
            lastModified: new Date(g.revisado),
            changeFrequency: "monthly" as const,
            priority: 0.8,
          })),
        ];

  // Inmuebles activos
  let paginasInmuebles: MetadataRoute.Sitemap = [];
  try {
    const inmuebles = await listarInmueblesPublicos();
    paginasInmuebles = inmuebles
      .filter((i) => i.slug)
      .map((i) => ({
        url: `${APP_URL}/inmueble/${i.slug}`,
        lastModified: new Date(i.fechaCreacionMs || Date.now()),
        changeFrequency: "weekly" as const,
        priority: 0.8,
      }));
  } catch {
    // Si Firestore no responde, devolvemos solo páginas fijas.
  }

  return [...paginasFijas, ...paginasMunicipios, ...paginasPlusvalia, ...paginasGuias, ...paginasInmuebles];
}
