import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ValoracionForm } from "@/components/forms/ValoracionForm";
import { BloqueConfianza } from "@/components/public/BloqueConfianza";
import { PreciosNotariado } from "@/components/public/PreciosNotariado";
import { guiasParaVender } from "@/lib/seo/enlaces";
import { obtenerConfiguracion } from "@/lib/firestore/configuracion";
import { PLUSVALIA_MUNICIPIOS } from "@/lib/plusvalia/municipios";
import { faqsSinPlusvalia, textoTipo, tienePaginaPlusvalia } from "@/lib/plusvalia/paginas";
import {
  municipiosVisibles,
  obtenerMunicipio,
  type DatoConFuente,
} from "@/lib/seo/municipios";

const APP_URL =
  process.env.NEXT_PUBLIC_APP_URL || "https://rehobot-rose.vercel.app";

// Solo existen las páginas de municipios con ficha; cualquier otro slug → 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return municipiosVisibles().map((m) => ({ municipio: m.slug }));
}

type Props = { params: Promise<{ municipio: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { municipio: slug } = await params;
  const m = obtenerMunicipio(slug);
  if (!m) return {};
  return {
    title: { absolute: m.seoTitulo },
    description: m.seoDescripcion,
    alternates: { canonical: `/vender-piso/${m.slug}` },
    robots: m.publicado ? undefined : { index: false, follow: false },
    openGraph: {
      title: m.seoTitulo,
      description: m.seoDescripcion,
      url: `${APP_URL}/vender-piso/${m.slug}`,
      type: "article",
      locale: "es_ES",
      siteName: "Rehobot Real Estate",
    },
  };
}

// "always": en español los números de 4 cifras no llevan punto por defecto
// (2942); para precios queremos 2.942.
const fmtEuros = new Intl.NumberFormat("es-ES", {
  maximumFractionDigits: 0,
  useGrouping: "always",
});
const fmtPct = new Intl.NumberFormat("es-ES", {
  maximumFractionDigits: 1,
  signDisplay: "always",
});
const fmtFecha = new Intl.DateTimeFormat("es-ES", {
  day: "numeric",
  month: "long",
  year: "numeric",
});

function Fuente({ dato }: { dato: DatoConFuente }) {
  return (
    <span className="font-body text-xs text-gray-text">
      Fuente:{" "}
      <a
        href={dato.url}
        target="_blank"
        rel="noopener noreferrer"
        className="underline underline-offset-2 hover:text-navy"
      >
        {dato.fuente}
      </a>{" "}
      · {dato.periodo}
    </span>
  );
}

function Kicker({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-body text-xs uppercase tracking-[0.3em] text-gold">
      {children}
    </p>
  );
}

function JsonLd({ data }: { data: unknown }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

export default async function VenderPisoMunicipioPage({ params }: Props) {
  const { municipio: slug } = await params;
  const m = obtenerMunicipio(slug);
  if (!m) notFound();

  const { empresa } = await obtenerConfiguracion();
  const telefono = empresa.telefono || "+34 643 08 99 84";
  const whatsapp = (empresa.whatsappPrincipal || telefono).replace(/\D/g, "");
  const paginaPlusvalia = tienePaginaPlusvalia(m.slug);
  // Las preguntas de plusvalía/herencias viven en su página propia.
  const faqs = faqsSinPlusvalia(m);
  const objeto = m.objetoVenta ?? "piso";
  const textoWhatsapp = `Hola, quiero vender mi ${objeto} en ${m.nombre}. ¿Podemos hablar?`;
  const urlPagina = `${APP_URL}/vender-piso/${m.slug}`;
  // Solo enlazamos vecinos que tienen página visible (si no, serían 404).
  const vecinos = m.vecinos
    .map((s) => obtenerMunicipio(s))
    .filter((v): v is NonNullable<typeof v> => Boolean(v));

  const breadcrumb = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Inicio", item: `${APP_URL}/` },
      {
        "@type": "ListItem",
        position: 2,
        name: "Vender tu casa",
        item: `${APP_URL}/vender`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: `Vender piso en ${m.nombre}`,
        item: urlPagina,
      },
    ],
  };

  const faqLd =
    faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({
            "@type": "Question",
            name: f.pregunta,
            acceptedAnswer: { "@type": "Answer", text: f.respuesta },
          })),
        }
      : null;

  const paginaLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": urlPagina,
    url: urlPagina,
    name: m.seoTitulo,
    description: m.seoDescripcion,
    inLanguage: "es-ES",
    dateModified: m.revisado,
    about: {
      "@type": "City",
      name: m.nombre,
      containedInPlace: {
        "@type": "AdministrativeArea",
        name: `Provincia de ${m.provincia}`,
      },
    },
    author: {
      "@type": "Person",
      name: "Anderson Valente",
      worksFor: { "@id": `${APP_URL}/#organizacion` },
    },
    publisher: { "@id": `${APP_URL}/#organizacion` },
  };

  return (
    <>
      <JsonLd data={breadcrumb} />
      <JsonLd data={paginaLd} />
      {faqLd && <JsonLd data={faqLd} />}

      {!m.publicado && (
        <div className="bg-yellow-100 px-4 py-2 text-center font-body text-xs text-yellow-900">
          Borrador · solo visible en local · no indexable
          {m.pendiente && m.pendiente.length > 0 && (
            <> · Pendiente: {m.pendiente.join(" · ")}</>
          )}
        </div>
      )}

      {/* HERO + FORMULARIO */}
      <section className="bg-navy text-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:py-20">
          <nav
            aria-label="Migas de pan"
            className="font-body text-xs text-white/50"
          >
            <Link href="/" className="hover:text-white">
              Inicio
            </Link>{" "}
            ›{" "}
            <Link href="/vender" className="hover:text-white">
              Vender tu casa
            </Link>{" "}
            › <span className="text-white/80">{m.nombre}</span>
          </nav>
          <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_460px] lg:items-start lg:gap-12">
            <div>
              <Kicker>Vender piso en {m.nombre}</Kicker>
              <h1 className="mt-4 max-w-2xl font-display text-4xl font-semibold leading-tight sm:text-5xl">
                Vender tu {objeto} en{" "}
                <span className="text-gold">{m.nombre}</span>: precio real y
                cómo lo hacemos
              </h1>
              <p className="mt-6 max-w-xl font-body text-base leading-relaxed text-white/80 sm:text-lg">
                {m.respuestaDirecta}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={`tel:${telefono.replace(/\s+/g, "")}`}
                  className="inline-flex rounded-full bg-gold px-6 py-3 font-body text-sm font-medium text-navy transition-colors hover:bg-gold-light"
                >
                  Llamar {telefono}
                </a>
                <a
                  href={`https://wa.me/${whatsapp}?text=${encodeURIComponent(textoWhatsapp)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex rounded-full border border-white/25 px-6 py-3 font-body text-sm font-medium text-white transition-colors hover:border-white"
                >
                  Escribir por WhatsApp
                </a>
              </div>
            </div>
            <div id="valoracion">
              <ValoracionForm municipioInicial={m.nombre} whatsapp={whatsapp} />
            </div>
          </div>
        </div>
      </section>

      {/* PRECIO HOY */}
      {m.precio && (
        <section className="border-b border-black/5 bg-cream">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
            <Kicker>Precio hoy</Kicker>
            <h2 className="mt-3 font-display text-3xl font-semibold text-navy sm:text-4xl">
              ¿Cuánto vale un piso en {m.nombre}?
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="rounded-2xl bg-white p-6 shadow-sm">
                <p className="font-display text-4xl font-semibold text-navy">
                  {fmtEuros.format(m.precio.m2.valor)} €/m²
                </p>
                <p className="mt-2 font-body text-sm text-dark">
                  {m.precio.etiqueta ?? "Precio medio de referencia"}
                </p>
                <div className="mt-3">
                  <Fuente dato={m.precio.m2} />
                </div>
              </div>
              {m.precio.variacionAnualPct && (
                <div className="rounded-2xl bg-white p-6 shadow-sm">
                  <p className="font-display text-4xl font-semibold text-navy">
                    {fmtPct.format(m.precio.variacionAnualPct.valor)} %
                  </p>
                  <p className="mt-2 font-body text-sm text-dark">
                    Variación en un año
                  </p>
                  <div className="mt-3">
                    <Fuente dato={m.precio.variacionAnualPct} />
                  </div>
                </div>
              )}
              {m.precio.complementario && (
                <div className="rounded-2xl bg-white p-6 shadow-sm">
                  <p className="font-display text-4xl font-semibold text-navy">
                    {fmtEuros.format(m.precio.complementario.valor)} €/m²
                  </p>
                  <p className="mt-2 font-body text-sm text-dark">
                    {m.precio.complementario.etiqueta}
                  </p>
                  <div className="mt-3">
                    <Fuente dato={m.precio.complementario} />
                  </div>
                </div>
              )}
            </div>
            {m.precio.nota && (
              <p className="mt-6 max-w-3xl font-body text-sm text-gray-text">
                {m.precio.nota}
              </p>
            )}
            <p className="mt-4 max-w-3xl font-body text-sm text-dark">
              Una media no es el precio de tu {objeto}: planta, orientación,
              estado, ascensor y calle cambian mucho el resultado.{" "}
              <a
                href="#valoracion"
                className="font-medium text-navy underline underline-offset-2"
              >
                Pídenos una valoración de tu vivienda concreta
              </a>
              .
            </p>
          </div>
        </section>
      )}

      <PreciosNotariado slug={m.slug} nombre={m.nombre} />

      <BloqueConfianza />

      {/* CONTEXTO LOCAL */}
      {m.contexto.length > 0 && (
        <section className="w-full mx-auto max-w-7xl px-4 py-16 sm:px-6">
          <Kicker>El mercado en {m.nombre}</Kicker>
          <h2 className="mt-3 font-display text-3xl font-semibold text-navy sm:text-4xl">
            Lo que hay que saber antes de vender
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {m.contexto.map((c) => (
              <div
                key={c.titulo}
                className="rounded-2xl border border-black/5 p-6"
              >
                <h3 className="font-display text-xl font-semibold text-navy">
                  {c.titulo}
                </h3>
                <p className="mt-3 font-body text-sm leading-relaxed text-dark">
                  {c.texto}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* VIVIENDA Y ZONAS */}
      {(m.vivienda || (m.zonas && m.zonas.length > 0)) && (
        <section className="w-full mx-auto max-w-7xl px-4 pb-16 sm:px-6">
          {m.vivienda && (
            <div>
              <Kicker>Las viviendas de {m.nombre}</Kicker>
              <h2 className="mt-3 font-display text-3xl font-semibold text-navy sm:text-4xl">
                Cómo es la vivienda en {m.nombre}
              </h2>
              <dl className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
                {m.vivienda.datos.map((d) => (
                  <div key={d.etiqueta} className="rounded-2xl bg-cream p-5">
                    <dd className="font-display text-3xl font-semibold text-navy">{d.valor}</dd>
                    <dt className="mt-1 font-body text-xs leading-snug text-gray-text">{d.etiqueta}</dt>
                  </div>
                ))}
              </dl>
              <p className="mt-6 max-w-3xl font-body text-base leading-relaxed text-dark">{m.vivienda.texto}</p>
              <p className="mt-2 font-body text-xs text-gray-text">
                Fuente:{" "}
                <a href={m.vivienda.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
                  {m.vivienda.fuente}
                </a>{" "}
                ({m.vivienda.periodo}).
              </p>
            </div>
          )}
          {m.zonas && m.zonas.length > 0 && (
            <div className={m.vivienda ? "mt-16" : ""}>
              <Kicker>Zonas de {m.nombre}</Kicker>
              <h2 className="mt-3 font-display text-3xl font-semibold text-navy sm:text-4xl">
                Barrios y urbanizaciones de {m.nombre}
              </h2>
              <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {m.zonas.map((z) => (
                  <div key={z.titulo} className="rounded-2xl border border-black/5 p-6">
                    <h3 className="font-display text-lg font-semibold text-navy">{z.titulo}</h3>
                    <p className="mt-2 font-body text-sm leading-relaxed text-dark">{z.texto}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>
      )}

      {/* COMPRADORES + CONSEJOS */}
      {(m.compradores.length > 0 || m.consejos.length > 0) && (
        <section className="bg-cream">
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2">
            {m.compradores.length > 0 && (
              <div>
                <Kicker>Quién compra</Kicker>
                <h2 className="mt-3 font-display text-2xl font-semibold text-navy sm:text-3xl">
                  Quién busca piso en {m.nombre}
                </h2>
                <ul className="mt-6 space-y-3">
                  {m.compradores.map((t) => (
                    <li
                      key={t}
                      className="flex gap-3 font-body text-sm leading-relaxed text-dark"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {m.consejos.length > 0 && (
              <div>
                <Kicker>Plazos y precio</Kicker>
                <h2 className="mt-3 font-display text-2xl font-semibold text-navy sm:text-3xl">
                  Errores que alargan la venta
                </h2>
                <ul className="mt-6 space-y-3">
                  {m.consejos.map((t) => (
                    <li
                      key={t}
                      className="flex gap-3 font-body text-sm leading-relaxed text-dark"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </section>
      )}

      {/* PLUSVALÍA: resumen + enlace a su página propia */}
      {m.plusvalia && paginaPlusvalia && (
        <section className="w-full mx-auto max-w-7xl px-4 py-12 sm:px-6">
          <div className="flex flex-col gap-6 rounded-2xl border border-black/5 bg-white p-6 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div className="flex items-center gap-6">
              <p className="shrink-0 font-display text-4xl font-semibold text-gold">
                {textoTipo(m.slug).split(" según")[0]}
              </p>
              <div>
                <h2 className="font-display text-xl font-semibold text-navy">
                  Plusvalía municipal en {m.nombre}
                </h2>
                <p className="mt-1 font-body text-sm text-gray-text">
                  Tipo del ayuntamiento{textoTipo(m.slug).includes("según") ? ", según los años que hayas tenido la vivienda" : ""}.
                  {" "}Coeficientes, herencias, plazos y calculadora en su página.
                </p>
              </div>
            </div>
            <Link
              href={`/calculadoras/plusvalia-municipal/${m.slug}`}
              className="inline-flex shrink-0 justify-center rounded-full bg-navy px-6 py-3 font-body text-sm font-medium text-white transition-colors hover:bg-navy-medium"
            >
              Calcular mi plusvalía →
            </Link>
          </div>
        </section>
      )}

      {/* PLUSVALÍA completa (solo si no tiene página propia) */}
      {m.plusvalia && !paginaPlusvalia && (
        <section className="w-full mx-auto max-w-7xl px-4 py-16 sm:px-6">
          <Kicker>Impuestos</Kicker>
          <h2 className="mt-3 font-display text-3xl font-semibold text-navy sm:text-4xl">
            Plusvalía municipal en {m.nombre}
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-[280px_1fr]">
            <div className="rounded-2xl bg-navy p-6 text-white">
              <p className="font-display text-5xl font-semibold text-gold">
                {fmtEuros.format(m.plusvalia.tipoGravamen.valor)} %
              </p>
              <p className="mt-2 font-body text-sm text-white/80">
                Tipo de gravamen del ayuntamiento
              </p>
              <p className="mt-3 font-body text-xs text-white/60">
                Fuente:{" "}
                <a
                  href={m.plusvalia.tipoGravamen.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-2 hover:text-white"
                >
                  {m.plusvalia.tipoGravamen.fuente}
                </a>{" "}
                · {m.plusvalia.tipoGravamen.periodo}
              </p>
            </div>
            <div className="space-y-4 font-body text-sm leading-relaxed text-dark">
              <p>
                La plusvalía municipal la paga quien vende (o los herederos)
                y grava la subida de valor del suelo mientras tuviste la
                vivienda. Hay dos formas de calcularla y se paga la más
                barata: la <strong>objetiva</strong> (valor catastral del
                suelo × coeficiente según los años que la has tenido × tipo
                del ayuntamiento) y la <strong>real</strong> (diferencia
                entre lo que pagaste y lo que vendes, en proporción al
                suelo). Si vendes por menos de lo que compraste, no se paga.
              </p>
              <p>{m.plusvalia.coeficientes}</p>
              {m.plusvalia.bonificacionHerencias && (
                <p>{m.plusvalia.bonificacionHerencias}</p>
              )}
              {PLUSVALIA_MUNICIPIOS[m.slug] && (
                <p>
                  <Link
                    href={`/calculadoras/plusvalia-municipal?municipio=${m.slug}`}
                    className="inline-flex rounded-full bg-navy px-5 py-2.5 font-body text-sm font-medium text-white transition-colors hover:bg-navy-medium"
                  >
                    Calcula tu plusvalía en {m.nombre} →
                  </Link>
                </p>
              )}
              <p>
                <a
                  href={m.plusvalia.ordenanzaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-navy underline underline-offset-2"
                >
                  Ver la ordenanza fiscal del ayuntamiento
                </a>
              </p>
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="bg-navy text-white">
        <div className="mx-auto max-w-4xl px-4 py-16 text-center sm:px-6">
          <h2 className="font-display text-3xl font-semibold sm:text-4xl">
            ¿Quieres saber cuánto vale tu {objeto} en {m.nombre}?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl font-body text-base text-white/70">
            Te damos un precio de salida realista, explicado con ventas
            comparables de tu zona. Sin compromiso.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a
              href="#valoracion"
              className="inline-flex rounded-full bg-gold px-6 py-3 font-body text-sm font-medium text-navy transition-colors hover:bg-gold-light"
            >
              Pedir valoración
            </a>
            <a
              href={`https://wa.me/${whatsapp}?text=${encodeURIComponent(textoWhatsapp)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex rounded-full border border-white/25 px-6 py-3 font-body text-sm font-medium text-white transition-colors hover:border-white"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* FAQ */}
      {faqs.length > 0 && (
        <section className="w-full mx-auto max-w-3xl px-4 py-16 sm:px-6">
          <Kicker>Preguntas frecuentes</Kicker>
          <h2 className="mt-3 font-display text-3xl font-semibold text-navy">
            Vender en {m.nombre}: dudas habituales
          </h2>
          <div className="mt-8 divide-y divide-black/5 border-y border-black/5">
            {faqs.map((f) => (
              <details key={f.pregunta} className="group py-5">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-4 font-body text-base font-medium text-navy">
                  {f.pregunta}
                  <span className="mt-0.5 text-gold transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 font-body text-sm leading-relaxed text-dark">
                  {f.respuesta}
                </p>
              </details>
            ))}
          </div>
        </section>
      )}

      {/* AUTOR + ENLACES */}
      <section className="border-t border-black/5 bg-cream">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-12 sm:px-6 md:grid-cols-3">
          <div className="flex items-start gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-navy font-display text-lg font-semibold text-gold">
              AV
            </div>
            <div>
              <p className="font-body text-sm font-semibold text-navy">
                Anderson Valente
              </p>
              <p className="font-body text-xs text-gray-text">
                Fundador de Rehobot Real Estate ·{" "}
                <Link href="/nosotros" className="underline underline-offset-2">
                  Quiénes somos
                </Link>
              </p>
              <p className="mt-2 font-body text-xs text-gray-text">
                Datos revisados el {fmtFecha.format(new Date(m.revisado))}.
              </p>
            </div>
          </div>
          <div>
            <p className="font-body text-xs font-semibold uppercase tracking-widest text-navy">
              También te puede interesar
            </p>
            <ul className="mt-3 flex flex-wrap gap-2">
              <li>
                <Link
                  href="/vender"
                  className="inline-flex rounded-full border border-navy/15 bg-white px-4 py-2 font-body text-xs text-navy hover:border-navy"
                >
                  Cómo vendemos tu casa
                </Link>
              </li>
              {vecinos.map((v) => (
                <li key={v.slug}>
                  <Link
                    href={`/vender-piso/${v.slug}`}
                    className="inline-flex rounded-full border border-navy/15 bg-white px-4 py-2 font-body text-xs text-navy hover:border-navy"
                  >
                    Vender piso en {v.nombre}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="font-body text-xs font-semibold uppercase tracking-widest text-navy">
              Guías según tu caso
            </p>
            <ul className="mt-3 space-y-2">
              {guiasParaVender().map((e) => (
                <li key={e.href}>
                  <Link href={e.href} className="font-body text-sm text-dark hover:text-gold">
                    {e.texto}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
