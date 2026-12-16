import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  CalculadoraPlusvalia,
  type OpcionMunicipio,
} from "@/components/calculadoras/CalculadoraPlusvalia";
import {
  SUELO_EJEMPLO,
  ejemploPlusvalia,
  faqsPlusvalia,
  municipiosConPlusvalia,
  nombreParaTitulo,
  obtenerMunicipioPlusvalia,
  textoTipo,
  tituloPlusvalia,
} from "@/lib/plusvalia/paginas";
import { ZONAS_TRABAJO, slugMunicipio } from "@/lib/seo/corredor";
import { obtenerMunicipio } from "@/lib/seo/municipios";
import { ValoracionForm } from "@/components/forms/ValoracionForm";
import { BloqueConfianza } from "@/components/public/BloqueConfianza";
import { PreciosNotariado } from "@/components/public/PreciosNotariado";
import { guiasParaPlusvalia } from "@/lib/seo/enlaces";
import { obtenerConfiguracion } from "@/lib/firestore/configuracion";

const APP_URL =
  process.env.NEXT_PUBLIC_APP_URL || "https://rehobot-rose.vercel.app";

export const dynamicParams = false;

export function generateStaticParams() {
  return municipiosConPlusvalia().map((m) => ({ municipio: m.slug }));
}

type Props = { params: Promise<{ municipio: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { municipio } = await params;
  const m = obtenerMunicipioPlusvalia(municipio);
  if (!m) return {};
  const titulo = tituloPlusvalia(m);
  const descripcion = `Plusvalía municipal en ${nombreParaTitulo(m)}: tipo del ${textoTipo(m.slug)}, coeficientes, bonificación en herencias, plazos y calculadora con los datos del ayuntamiento.`;
  return {
    title: { absolute: titulo },
    description: descripcion.slice(0, 160),
    alternates: { canonical: `/calculadoras/plusvalia-municipal/${m.slug}` },
  };
}

const eur = new Intl.NumberFormat("es-ES", {
  style: "currency",
  currency: "EUR",
  maximumFractionDigits: 0,
  useGrouping: "always",
});

export default async function PlusvaliaMunicipioPage({ params }: Props) {
  const { municipio } = await params;
  const m = obtenerMunicipioPlusvalia(municipio);
  if (!m || !m.plusvalia) notFound();

  const p = m.plusvalia;
  const url = `${APP_URL}/calculadoras/plusvalia-municipal/${m.slug}`;
  const ejemplo = ejemploPlusvalia(m.slug);
  const faqs = faqsPlusvalia(m);
  const conPlusvalia = new Set(municipiosConPlusvalia().map((x) => x.slug));
  const vecinos = m.vecinos.filter((s) => conPlusvalia.has(s));
  const conPaginaVenta = Boolean(obtenerMunicipio(m.slug));
  const { empresa } = await obtenerConfiguracion();
  const whatsapp = (empresa.whatsappPrincipal || empresa.telefono || "+34 643 08 99 84").replace(/\D/g, "");

  const opciones: OpcionMunicipio[] = ZONAS_TRABAJO.flatMap((z) =>
    z.municipios.map((nombre) => ({ nombre, slug: slugMunicipio(nombre), zona: z.zona })),
  )
    .filter((o) => conPlusvalia.has(o.slug))
    .map((o) => ({ ...o, conPagina: Boolean(obtenerMunicipio(o.slug)) }))
    .sort((a, b) => a.nombre.localeCompare(b.nombre, "es"));

  const respuesta = `En ${m.nombre} la plusvalía municipal tiene un tipo de gravamen del ${textoTipo(m.slug)}. La paga quien vende (o los herederos) y se calcula sobre el valor catastral del suelo y los años que has tenido la vivienda, o sobre la ganancia real si es menor. Si vendes por menos de lo que compraste, no se paga.`;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": url,
      url,
      name: tituloPlusvalia(m),
      inLanguage: "es-ES",
      dateModified: m.revisado,
      about: { "@type": "City", name: m.nombre },
      publisher: { "@id": `${APP_URL}/#organizacion` },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Inicio", item: `${APP_URL}/` },
        { "@type": "ListItem", position: 2, name: "Calculadora de plusvalía", item: `${APP_URL}/calculadoras/plusvalia-municipal` },
        { "@type": "ListItem", position: 3, name: `Plusvalía en ${m.nombre}`, item: url },
      ],
    },
    ...(faqs.length > 0
      ? [{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({
            "@type": "Question",
            name: f.pregunta,
            acceptedAnswer: { "@type": "Answer", text: f.respuesta },
          })),
        }]
      : []),
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />

      {!m.publicado && (
        <div className="bg-yellow-100 px-4 py-2 text-center font-body text-xs text-yellow-900">
          Borrador · se publica junto con la página de {m.nombre}
        </div>
      )}

      <section className="bg-navy text-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16">
          <nav aria-label="Migas de pan" className="font-body text-xs text-white/50">
            <Link href="/" className="hover:text-white">Inicio</Link> ›{" "}
            <Link href="/calculadoras/plusvalia-municipal" className="hover:text-white">Calculadora de plusvalía</Link> ›{" "}
            <span className="text-white/80">{m.nombre}</span>
          </nav>
          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-[1fr_260px] lg:items-end">
            <div>
              <p className="font-body text-xs uppercase tracking-[0.3em] text-gold">Plusvalía municipal 2026</p>
              <h1 className="mt-4 max-w-3xl font-display text-4xl font-semibold leading-tight sm:text-5xl">
                Plusvalía municipal en <span className="text-gold">{m.nombre}</span>
              </h1>
              <p className="mt-6 max-w-2xl font-body text-base leading-relaxed text-white/80 sm:text-lg">{respuesta}</p>
            </div>
            <div className="rounded-2xl bg-white/5 p-6 ring-1 ring-white/10">
              <p className="font-display text-5xl font-semibold text-gold">{textoTipo(m.slug).split(" según")[0]}</p>
              <p className="mt-2 font-body text-sm text-white/70">Tipo de gravamen del ayuntamiento</p>
              <a href={p.tipoGravamen.url} target="_blank" rel="noopener noreferrer" className="mt-3 block font-body text-xs text-white/50 underline underline-offset-2 hover:text-white">
                {p.tipoGravamen.fuente} · {p.tipoGravamen.periodo}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* CALCULADORA */}
      <section className="bg-cream">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
          <h2 className="font-display text-2xl font-semibold text-navy sm:text-3xl">Calcula tu plusvalía en {m.nombre}</h2>
          <p className="mt-2 mb-8 font-body text-sm text-gray-text">Con el tipo y los coeficientes que aplica el ayuntamiento. Los valores catastrales están en el recibo del IBI.</p>
          <CalculadoraPlusvalia municipios={opciones} municipioInicial={m.slug} />
        </div>
      </section>

      <div className="w-full mx-auto grid max-w-6xl grid-cols-1 gap-12 px-4 py-14 sm:px-6 lg:grid-cols-[1fr_300px]">
        <article className="min-w-0 space-y-12">
          {/* EJEMPLO */}
          <section>
            <h2 className="font-display text-2xl font-semibold text-navy sm:text-3xl">Ejemplo con los datos de {m.nombre}</h2>
            <p className="mt-3 font-body text-base leading-relaxed text-dark">
              Cuánto se pagaría por el método objetivo en una venta desde el 1 de diciembre de 2026, para una vivienda con un valor catastral del suelo de {eur.format(SUELO_EJEMPLO)}, según los años que la hayas tenido:
            </p>
            <div className="mt-5 overflow-x-auto rounded-2xl border border-black/5">
              <table className="w-full min-w-[420px] text-left">
                <thead className="bg-navy text-white">
                  <tr>
                    <th className="px-5 py-3 font-body text-xs font-semibold uppercase tracking-widest">Años con la vivienda</th>
                    <th className="px-5 py-3 text-right font-body text-xs font-semibold uppercase tracking-widest">Coeficiente</th>
                    <th className="px-5 py-3 text-right font-body text-xs font-semibold uppercase tracking-widest">Tipo</th>
                    <th className="px-5 py-3 text-right font-body text-xs font-semibold uppercase tracking-widest">Plusvalía</th>
                  </tr>
                </thead>
                <tbody>
                  {ejemplo.map((e) => (
                    <tr key={e.anios} className="border-t border-black/5 odd:bg-white even:bg-cream/50">
                      <td className="px-5 py-3 font-body text-sm text-navy">{e.anios === 20 ? "20 o más" : e.anios}</td>
                      <td className="px-5 py-3 text-right font-body text-sm">{e.coeficiente.toLocaleString("es-ES")}</td>
                      <td className="px-5 py-3 text-right font-body text-sm">{e.tipo.toLocaleString("es-ES")} %</td>
                      <td className="px-5 py-3 text-right font-display text-lg font-semibold text-navy">{eur.format(e.cuota)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 font-body text-xs text-gray-text">
              Si la ganancia real (precio de venta menos precio de compra, en la parte que corresponde al suelo) da un importe menor, se paga ese.
            </p>
          </section>

          {/* CÓMO FUNCIONA EN ESTE MUNICIPIO */}
          <section>
            <h2 className="font-display text-2xl font-semibold text-navy sm:text-3xl">Coeficientes, plazos y forma de pago</h2>
            <p className="mt-4 font-body text-base leading-relaxed text-dark">{p.coeficientes}</p>
          </section>

          <section>
            <h2 className="font-display text-2xl font-semibold text-navy sm:text-3xl">Plusvalía en herencias</h2>
            <p className="mt-4 font-body text-base leading-relaxed text-dark">
              {p.bonificacionHerencias ??
                `No hemos podido confirmar en la ordenanza publicada si ${m.nombre} aplica alguna bonificación en herencias. Consúltanos tu caso o pregunta en el ayuntamiento antes de presentar la declaración.`}
            </p>
            <div className="mt-6 rounded-2xl bg-cream p-6 ring-1 ring-gold/30">
              <p className="font-display text-lg font-semibold text-navy">¿Has heredado una vivienda en {m.nombre}?</p>
              <p className="mt-2 font-body text-sm leading-relaxed text-dark">
                Te ayudamos a saber cuánto vale, qué impuestos te tocan y qué hacer si sois varios herederos. Sin compromiso.
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <Link href="/guias/vender-piso-heredado" className="inline-flex rounded-full bg-navy px-5 py-2.5 font-body text-sm font-medium text-white hover:bg-navy-medium">
                  Guía: vender un piso heredado
                </Link>
                <Link href="#valoracion" className="inline-flex rounded-full border border-navy/15 px-5 py-2.5 font-body text-sm font-medium text-navy hover:border-navy">
                  Valorar la vivienda
                </Link>
              </div>
            </div>
          </section>

          {faqs.length > 0 && (
            <section>
              <h2 className="font-display text-2xl font-semibold text-navy sm:text-3xl">Preguntas frecuentes</h2>
              <div className="mt-6 divide-y divide-black/5 border-y border-black/5">
                {faqs.map((f) => (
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

          <p className="font-body text-xs leading-relaxed text-gray-text">
            Fuente: <a href={p.ordenanzaUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">ordenanza fiscal de {m.nombre}</a>. Datos revisados el {new Date(m.revisado).toLocaleDateString("es-ES", { day: "numeric", month: "long", year: "numeric" })}. Información orientativa; no sustituye el asesoramiento fiscal de tu caso.
          </p>
        </article>

        <aside className="space-y-6 lg:sticky lg:top-32 lg:self-start">
          <div className="rounded-2xl bg-navy p-6 text-white">
            <p className="font-display text-lg font-semibold">¿Vas a vender en {m.nombre}?</p>
            <p className="mt-2 font-body text-sm leading-relaxed text-white/70">Mira cuánto vale tu vivienda y cómo venderla al precio correcto.</p>
            <Link href={conPaginaVenta ? `/vender-piso/${m.slug}` : "/vender"} className="mt-5 inline-flex rounded-full bg-gold px-5 py-2.5 font-body text-sm font-medium text-navy hover:bg-gold-light">
              {conPaginaVenta ? `Vender piso en ${m.nombre}` : "Vender tu vivienda"}
            </Link>
          </div>
          <Link href="/calculadoras/gastos-venta-vivienda" className="block rounded-2xl bg-white p-5 shadow-sm ring-1 ring-black/5 transition-shadow hover:shadow-md">
            <p className="font-body text-sm font-medium text-navy">¿Cuánto te queda limpio al vender? →</p>
            <p className="mt-1 font-body text-xs text-gray-text">Plusvalía, IRPF, hipoteca y gastos en un solo cálculo.</p>
          </Link>
          <div>
            <p className="font-body text-xs font-semibold uppercase tracking-widest text-navy">Guías relacionadas</p>
            <ul className="mt-3 space-y-2">
              {guiasParaPlusvalia().map((e) => (
                <li key={e.href}>
                  <Link href={e.href} className="font-body text-sm text-dark hover:text-gold">
                    {e.texto}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          {vecinos.length > 0 && (
            <div>
              <p className="font-body text-xs font-semibold uppercase tracking-widest text-navy">Plusvalía en municipios cercanos</p>
              <ul className="mt-3 space-y-2">
                {vecinos.map((s) => (
                  <li key={s}>
                    <Link href={`/calculadoras/plusvalia-municipal/${s}`} className="font-body text-sm text-dark hover:text-gold">
                      {opciones.find((o) => o.slug === s)?.nombre ?? s}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </div>

      <PreciosNotariado slug={m.slug} nombre={m.nombre} />

      {/* VALORACIÓN EN LA MISMA PÁGINA */}
      <section className="bg-navy text-white">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1fr_460px] lg:items-center">
          <div>
            <p className="font-body text-xs uppercase tracking-[0.3em] text-gold">Antes de vender</p>
            <h2 className="mt-4 font-display text-3xl font-semibold leading-tight sm:text-4xl">
              Calcula la plusvalía con el precio real de tu vivienda en {m.nombre}
            </h2>
            <p className="mt-5 max-w-xl font-body text-base leading-relaxed text-white/75">
              La plusvalía por el método real depende de a cuánto vendas. Te decimos
              cuánto vale tu vivienda y cuánto te quedará limpio después de impuestos.
              Sin compromiso.
            </p>
          </div>
          <div id="valoracion" className="scroll-mt-28">
            <ValoracionForm municipioInicial={m.nombre} whatsapp={whatsapp} />
          </div>
        </div>
      </section>

      <BloqueConfianza fondo="crema" />
    </>
  );
}
