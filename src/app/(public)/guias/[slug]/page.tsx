import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { guiasVisibles, obtenerGuia } from "@/lib/seo/guias";
import { ValoracionForm } from "@/components/forms/ValoracionForm";
import { BloqueConfianza } from "@/components/public/BloqueConfianza";
import { obtenerConfiguracion } from "@/lib/firestore/configuracion";
import {
  municipiosPrincipales,
  plusvaliasPrincipales,
  situacionDeGuia,
} from "@/lib/seo/enlaces";

const APP_URL =
  process.env.NEXT_PUBLIC_APP_URL || "https://rehobot-rose.vercel.app";

export const dynamicParams = false;

export function generateStaticParams() {
  return guiasVisibles().map((g) => ({ slug: g.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const g = obtenerGuia(slug);
  if (!g) return {};
  return {
    title: { absolute: g.seoTitulo },
    description: g.seoDescripcion,
    alternates: { canonical: `/guias/${g.slug}` },
    robots: g.publicado ? undefined : { index: false, follow: false },
    openGraph: {
      title: g.seoTitulo,
      description: g.seoDescripcion,
      url: `${APP_URL}/guias/${g.slug}`,
      type: "article",
      locale: "es_ES",
      siteName: "Rehobot Real Estate",
    },
  };
}

const fmtFecha = new Intl.DateTimeFormat("es-ES", {
  day: "numeric",
  month: "long",
  year: "numeric",
});

export default async function GuiaPage({ params }: Props) {
  const { slug } = await params;
  const g = obtenerGuia(slug);
  if (!g) notFound();

  const url = `${APP_URL}/guias/${g.slug}`;
  const { empresa } = await obtenerConfiguracion();
  const whatsapp = (empresa.whatsappPrincipal || empresa.telefono || "+34 643 08 99 84").replace(/\D/g, "");
  const enlacesMunicipio = g.enlazarCalculadora ? plusvaliasPrincipales() : municipiosPrincipales();
  const relacionadas = g.relacionadas
    .map((s) => obtenerGuia(s))
    .filter((x): x is NonNullable<typeof x> => Boolean(x));

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: g.titulo,
      description: g.seoDescripcion,
      url,
      inLanguage: "es-ES",
      dateModified: g.revisado,
      author: {
        "@type": "Person",
        name: "Anderson Valente",
        worksFor: { "@id": `${APP_URL}/#organizacion` },
      },
      publisher: { "@id": `${APP_URL}/#organizacion` },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Inicio", item: `${APP_URL}/` },
        { "@type": "ListItem", position: 2, name: "Guías", item: `${APP_URL}/guias` },
        { "@type": "ListItem", position: 3, name: g.titulo, item: url },
      ],
    },
    ...(g.faqs.length > 0
      ? [
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: g.faqs.map((f) => ({
              "@type": "Question",
              name: f.pregunta,
              acceptedAnswer: { "@type": "Answer", text: f.respuesta },
            })),
          },
        ]
      : []),
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      {!g.publicado && (
        <div className="bg-yellow-100 px-4 py-2 text-center font-body text-xs text-yellow-900">
          Borrador · solo visible en local · no indexable
          {g.pendiente && g.pendiente.length > 0 && <> · Pendiente: {g.pendiente.join(" · ")}</>}
        </div>
      )}

      {/* CABECERA */}
      <section className="bg-navy text-white">
        <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
          <nav aria-label="Migas de pan" className="font-body text-xs text-white/50">
            <Link href="/" className="hover:text-white">Inicio</Link> ›{" "}
            <Link href="/guias" className="hover:text-white">Guías</Link> ›{" "}
            <span className="text-white/80">{g.titulo}</span>
          </nav>
          <p className="mt-8 font-body text-xs uppercase tracking-[0.3em] text-gold">
            Guía para propietarios
          </p>
          <h1 className="mt-4 font-display text-4xl font-semibold leading-tight sm:text-5xl">
            {g.titulo}
          </h1>
          <p className="mt-6 font-body text-base leading-relaxed text-white/80 sm:text-lg">
            {g.respuestaDirecta}
          </p>
          <p className="mt-6 font-body text-xs text-white/50">
            Por Anderson Valente · Revisada el {fmtFecha.format(new Date(g.revisado))}
          </p>
        </div>
      </section>

      {/* CONTENIDO */}
      <div className="w-full mx-auto grid max-w-6xl grid-cols-1 gap-12 px-4 py-14 sm:px-6 lg:grid-cols-[1fr_300px]">
        <article className="min-w-0">
          {g.secciones.map((s, i) => (
            <section key={s.titulo} id={`s${i + 1}`} className="scroll-mt-28 border-b border-black/5 py-8 first:pt-0 last:border-0">
              <h2 className="font-display text-2xl font-semibold text-navy sm:text-3xl">
                {s.titulo}
              </h2>
              {s.parrafos?.map((p) => (
                <p key={p.slice(0, 40)} className="mt-4 font-body text-base leading-relaxed text-dark">
                  {p}
                </p>
              ))}
              {s.lista && (
                s.pasos ? (
                  <ol className="mt-5 space-y-3">
                    {s.lista.map((item, j) => (
                      <li key={item.slice(0, 40)} className="flex gap-4 font-body text-base leading-relaxed text-dark">
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gold font-body text-sm font-semibold text-navy">
                          {j + 1}
                        </span>
                        <span className="pt-0.5">{item}</span>
                      </li>
                    ))}
                  </ol>
                ) : (
                  <ul className="mt-5 space-y-2.5">
                    {s.lista.map((item) => (
                      <li key={item.slice(0, 40)} className="flex gap-3 font-body text-base leading-relaxed text-dark">
                        <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                        {item}
                      </li>
                    ))}
                  </ul>
                )
              )}
              {s.aviso && (
                <div className="mt-6 rounded-xl border-l-4 border-gold bg-cream p-5 font-body text-sm leading-relaxed text-dark">
                  {s.aviso}
                </div>
              )}
              {s.enlaces && s.enlaces.length > 0 && (
                <ul className="mt-5 space-y-1.5">
                  {s.enlaces.map((e) => (
                    <li key={e.href}>
                      <Link href={e.href} className="font-body text-sm font-medium text-navy underline underline-offset-2 hover:text-gold">
                        {e.texto} →
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}

          {/* FAQ */}
          {g.faqs.length > 0 && (
            <section className="pt-10">
              <h2 className="font-display text-2xl font-semibold text-navy sm:text-3xl">
                Preguntas frecuentes
              </h2>
              <div className="mt-6 divide-y divide-black/5 border-y border-black/5">
                {g.faqs.map((f) => (
                  <details key={f.pregunta} className="group py-5">
                    <summary className="flex cursor-pointer list-none items-start justify-between gap-4 font-body text-base font-medium text-navy">
                      {f.pregunta}
                      <span className="mt-0.5 text-gold transition-transform group-open:rotate-45">+</span>
                    </summary>
                    <p className="mt-3 font-body text-sm leading-relaxed text-dark">{f.respuesta}</p>
                  </details>
                ))}
              </div>
            </section>
          )}

          {/* FUENTES */}
          <section className="pt-10">
            <h2 className="font-body text-xs font-semibold uppercase tracking-widest text-gray-text">
              Fuentes oficiales
            </h2>
            <ul className="mt-3 space-y-1.5">
              {g.fuentes.map((f) => (
                <li key={f.url} className="font-body text-sm">
                  <a href={f.url} target="_blank" rel="noopener noreferrer" className="text-navy underline underline-offset-2 hover:text-gold">
                    {f.nombre}
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-6 font-body text-xs leading-relaxed text-gray-text">
              Esta guía es informativa y no sustituye el asesoramiento fiscal o
              jurídico de tu caso concreto.
            </p>
          </section>
        </article>

        {/* LATERAL */}
        <aside className="space-y-6 lg:sticky lg:top-32 lg:self-start">
          <nav aria-label="Índice" className="rounded-2xl bg-cream p-5">
            <p className="font-body text-xs font-semibold uppercase tracking-widest text-navy">
              En esta guía
            </p>
            <ol className="mt-3 space-y-2">
              {g.secciones.map((s, i) => (
                <li key={s.titulo}>
                  <a href={`#s${i + 1}`} className="font-body text-sm text-dark hover:text-gold">
                    {s.titulo}
                  </a>
                </li>
              ))}
            </ol>
          </nav>

          <div className="rounded-2xl bg-navy p-6 text-white">
            <p className="font-display text-lg font-semibold">¿Es tu caso?</p>
            <p className="mt-2 font-body text-sm leading-relaxed text-white/70">
              Te explicamos qué te tocaría pagar y cómo vender sin sorpresas. Sin compromiso.
            </p>
            <Link
              href="#valoracion"
              className="mt-5 inline-flex rounded-full bg-gold px-5 py-2.5 font-body text-sm font-medium text-navy hover:bg-gold-light"
            >
              Hablar con nosotros
            </Link>
          </div>

          {g.enlazarCalculadora && (
            <Link
              href="/calculadoras/plusvalia-municipal"
              className="block rounded-2xl bg-white p-5 shadow-sm ring-1 ring-black/5 transition-shadow hover:shadow-md"
            >
              <p className="font-body text-sm font-medium text-navy">Calculadora de plusvalía →</p>
              <p className="mt-1 font-body text-xs text-gray-text">
                Con el tipo de tu ayuntamiento, en 40 municipios.
              </p>
            </Link>
          )}

          {enlacesMunicipio.length > 0 && (
            <div>
              <p className="font-body text-xs font-semibold uppercase tracking-widest text-navy">
                En tu municipio
              </p>
              <ul className="mt-3 space-y-2">
                {enlacesMunicipio.map((e) => (
                  <li key={e.href}>
                    <Link href={e.href} className="font-body text-sm text-dark hover:text-gold">
                      {e.texto}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {relacionadas.length > 0 && (
            <div>
              <p className="font-body text-xs font-semibold uppercase tracking-widest text-navy">
                Otras guías
              </p>
              <ul className="mt-3 space-y-2">
                {relacionadas.map((r) => (
                  <li key={r.slug}>
                    <Link href={`/guias/${r.slug}`} className="font-body text-sm text-dark hover:text-gold">
                      {r.titulo}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </div>

      {/* VALORACIÓN EN LA MISMA PÁGINA */}
      <section className="bg-navy text-white">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1fr_460px] lg:items-center">
          <div>
            <p className="font-body text-xs uppercase tracking-[0.3em] text-gold">¿Es tu caso?</p>
            <h2 className="mt-4 font-display text-3xl font-semibold leading-tight sm:text-4xl">
              Te decimos cuánto vale tu vivienda y cómo venderla en tu situación
            </h2>
            <p className="mt-5 max-w-xl font-body text-base leading-relaxed text-white/75">
              Cuéntanos dónde está y en qué punto estás. Te llamamos, lo vemos contigo
              y te explicamos qué te tocaría pagar. Sin compromiso.
            </p>
          </div>
          <div id="valoracion" className="scroll-mt-28">
            <ValoracionForm situacionInicial={situacionDeGuia(g.slug)} whatsapp={whatsapp} />
          </div>
        </div>
      </section>

      <BloqueConfianza fondo="crema" />
    </>
  );
}
