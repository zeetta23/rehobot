import type { Metadata } from "next";
import Link from "next/link";
import { ValoracionForm } from "@/components/forms/ValoracionForm";
import { BloqueConfianza } from "@/components/public/BloqueConfianza";
import { obtenerConfiguracion } from "@/lib/firestore/configuracion";
import {
  MUNICIPIOS_CORREDOR_SEO,
  ZONAS_TRABAJO,
  slugMunicipio,
} from "@/lib/seo/corredor";
import { obtenerMunicipio } from "@/lib/seo/municipios";
import { guiasVisibles } from "@/lib/seo/guias";
import {
  MIVAU_FUENTE,
  MIVAU_PERIODO,
  MIVAU_PERIODO_ANTERIOR,
  MIVAU_URL,
  PRECIOS_CORREDOR,
  variacionAnual,
} from "@/lib/seo/precios-mivau";

const APP_URL =
  process.env.NEXT_PUBLIC_APP_URL || "https://rehobot-rose.vercel.app";

export const metadata: Metadata = {
  title: "Vender tu piso en el Corredor del Henares · Valoración gratis",
  description:
    "Precio del m² en Alcalá, Torrejón, Coslada, San Fernando, Guadalajara y Azuqueca, gastos de vender un piso y valoración gratuita de tu vivienda en el Corredor del Henares.",
  alternates: { canonical: "/vender" },
};

const HERO_BULLETS = [
  "Valoración gratis y sin compromiso",
  "Especialistas en el Corredor del Henares",
  "Honorarios solo al vender",
];

const PASOS = [
  {
    num: "01",
    titulo: "Solicita tu valoración",
    desc: "Rellena el formulario con los datos básicos de tu vivienda. Te contactamos en menos de 24 horas.",
  },
  {
    num: "02",
    titulo: "Visitamos tu casa",
    desc: "Concertamos una visita para conocer la vivienda, hacer reportaje fotográfico y darte un informe de mercado.",
  },
  {
    num: "03",
    titulo: "Publicamos y promocionamos",
    desc: "Aparece en nuestra web, en los principales portales y en nuestra base de compradores cualificados.",
  },
  {
    num: "04",
    titulo: "Gestionamos visitas y oferta",
    desc: "Filtramos compradores, organizamos visitas y te acompañamos durante la negociación hasta la firma ante notario.",
  },
];

/** Iconos de línea (24×24) para los beneficios. */
const ICONOS = {
  valoracion: (
    <>
      <path d="M3 12l9-9 9 9" />
      <path d="M5 10v10h14V10" />
      <path d="M10 20v-6h4v6" />
    </>
  ),
  fotos: (
    <>
      <path d="M4 7h3l2-3h6l2 3h3v13H4z" />
      <circle cx="12" cy="13" r="3.5" />
    </>
  ),
  difusion: (
    <>
      <path d="M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1z" />
      <path d="M16 8.5a5 5 0 0 1 0 7" />
      <path d="M19 5.5a9 9 0 0 1 0 13" />
    </>
  ),
  asesoria: (
    <>
      <path d="M12 3v18" />
      <path d="M5 7h14" />
      <path d="M5 7l-3 7a3 3 0 0 0 6 0z" />
      <path d="M19 7l-3 7a3 3 0 0 0 6 0z" />
      <path d="M8 21h8" />
    </>
  ),
  firma: (
    <>
      <path d="M14 4l6 6-9 9H5v-6z" />
      <path d="M12 6l6 6" />
      <path d="M3 21h18" />
    </>
  ),
  honorarios: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M15 8.5a4 4 0 1 0 0 7" />
      <path d="M7 11h6M7 13.5h6" />
    </>
  ),
};

const BENEFICIOS: { icono: keyof typeof ICONOS; titulo: string; texto: string }[] = [
  {
    icono: "valoracion",
    titulo: "Valoración gratis y sin compromiso",
    texto: "Un precio de salida explicado con ventas comparables de tu zona, no un número al aire.",
  },
  {
    icono: "fotos",
    titulo: "Reportaje fotográfico profesional",
    texto: "Fotos que hacen que tu anuncio destaque en la primera semana, cuando más se ve.",
  },
  {
    icono: "difusion",
    titulo: "Difusión en portales y redes",
    texto: "Tu vivienda en los principales portales inmobiliarios y en nuestras redes sociales.",
  },
  {
    icono: "asesoria",
    titulo: "Asesoramiento legal y fiscal",
    texto: "Plusvalía, IRPF y documentación: sabrás qué te queda limpio antes de firmar nada.",
  },
  {
    icono: "firma",
    titulo: "Acompañamiento hasta la firma",
    texto: "Filtramos compradores, organizamos las visitas y vamos contigo al notario.",
  },
  {
    icono: "honorarios",
    titulo: "Honorarios solo al vender",
    texto: "Si no se vende, no pagas. Y sabes desde el primer día cuánto será.",
  },
];

const GASTOS: { titulo: string; texto: string; enlace?: { href: string; texto: string } }[] = [
  {
    titulo: "Plusvalía municipal",
    texto:
      "La paga quien vende y grava la subida de valor del suelo. Cada ayuntamiento fija su tipo (hasta un 30 %). Si vendes por menos de lo que compraste, no se paga.",
    enlace: { href: "/calculadoras/plusvalia-municipal", texto: "Calcula la tuya" },
  },
  {
    titulo: "IRPF por la ganancia",
    texto:
      "Si ganas dinero con la venta, tributa en la renta del año siguiente entre el 19 % y el 30 %. No tributa si tienes más de 65 años y vendes tu vivienda habitual, ni si reinviertes lo obtenido en una nueva vivienda habitual.",
  },
  {
    titulo: "Notaría y registro",
    texto:
      "Por ley, la escritura de venta en el notario corresponde al vendedor y la primera copia al comprador, salvo que pactéis otra cosa. Si queda hipoteca, hay que cancelarla también en el Registro.",
  },
  {
    titulo: "Certificado energético",
    texto:
      "Es obligatorio para anunciar y vender la vivienda. Lo emite un técnico tras visitar la casa.",
  },
  {
    titulo: "IBI y comunidad",
    texto:
      "El IBI del año lo paga quien es propietario a 1 de enero, aunque es habitual repartirlo con el comprador. Necesitarás el certificado de la comunidad de que no hay deudas.",
  },
  {
    titulo: "Honorarios de la inmobiliaria",
    texto:
      "Con nosotros solo pagas si la vivienda se vende, y sabes desde el primer día cuánto será.",
  },
];

const FAQS = [
  {
    pregunta: "¿Cuánto vale el metro cuadrado en el Corredor del Henares?",
    respuesta: `Según el Ministerio de Vivienda (valor tasado, ${MIVAU_PERIODO}), va desde unos 2.100 €/m² en Azuqueca de Henares y Guadalajara hasta unos 3.300 €/m² en Coslada. En Alcalá de Henares fue de 2.942 €/m² y en Torrejón de Ardoz de 3.043 €/m². El precio de tu vivienda depende de la zona, la planta, el estado y los extras.`,
  },
  {
    pregunta: "¿Qué gastos tiene vender un piso?",
    respuesta:
      "Los principales son la plusvalía municipal, el IRPF si hay ganancia, la escritura en el notario (salvo pacto), la cancelación de la hipoteca si la hay, el certificado energético y los honorarios de la inmobiliaria. El IBI del año se suele repartir con el comprador.",
  },
  {
    pregunta: "¿Tengo que pagar a Hacienda si vendo mi casa?",
    respuesta:
      "Solo si ganas dinero con la venta. La ganancia (precio de venta menos lo que pagaste y los gastos) tributa en la declaración de la renta del año siguiente, entre el 19 % y el 30 %. Está exenta si tienes más de 65 años y es tu vivienda habitual, o si reinviertes el dinero en otra vivienda habitual.",
  },
  {
    pregunta: "¿Qué documentos necesito para vender?",
    respuesta:
      "La escritura de propiedad, el DNI, el certificado energético, el último recibo del IBI, el certificado de la comunidad de que no hay deudas y, si tienes hipoteca, el certificado de deuda pendiente del banco. Te ayudamos a reunirlos.",
  },
  {
    pregunta: "¿La valoración es gratis de verdad?",
    respuesta:
      "Sí. Visitamos la vivienda, la comparamos con otras de tu zona y te damos un precio de salida explicado, sin ningún compromiso de venderla con nosotros.",
  },
];

const fmtEuros = new Intl.NumberFormat("es-ES", {
  maximumFractionDigits: 0,
  useGrouping: "always",
});
const fmtPct = new Intl.NumberFormat("es-ES", {
  maximumFractionDigits: 1,
  signDisplay: "always",
});

function Kicker({ children }: { children: React.ReactNode }) {
  return (
    <p className="font-body text-xs uppercase tracking-[0.3em] text-gold">
      {children}
    </p>
  );
}

export default async function VenderPage() {
  const { empresa } = await obtenerConfiguracion();
  const whatsapp = (empresa.whatsappPrincipal || empresa.telefono || "+34 643 08 99 84").replace(/\D/g, "");
  const variaciones = PRECIOS_CORREDOR.map(variacionAnual);
  const minVar = Math.floor(Math.min(...variaciones));
  const maxVar = Math.floor(Math.max(...variaciones));

  // Solo municipios con página visible (en producción, los publicados).
  const zonas = ZONAS_TRABAJO.map((z) => {
    const municipios = z.municipios
      .map((nombre) => {
        const slug = slugMunicipio(nombre);
        return { nombre, slug, visible: Boolean(obtenerMunicipio(slug)) };
      })
      .filter((m) => m.visible)
      .sort((x, y) => x.nombre.localeCompare(y.nombre, "es"));
    return { zona: z.zona, provincia: z.provincia, municipios };
  }).filter((z) => z.municipios.length > 0);
  const totalMunicipios = MUNICIPIOS_CORREDOR_SEO.length;
  const guias = guiasVisibles();

  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({
      "@type": "Question",
      name: f.pregunta,
      acceptedAnswer: { "@type": "Answer", text: f.respuesta },
    })),
  };
  const breadcrumbLd = {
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
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqLd).replace(/</g, "\\u003c"),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbLd).replace(/</g, "\\u003c"),
        }}
      />

      {/* HERO con formulario integrado */}
      <section className="bg-navy text-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:py-24">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_460px] lg:items-start lg:gap-12">
            <div>
              <Kicker>Para propietarios</Kicker>
              <h1 className="mt-4 max-w-2xl font-display text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">
                Vende tu piso en el{" "}
                <span className="text-gold">Corredor del Henares</span>
              </h1>
              <p className="mt-6 max-w-xl font-body text-base leading-relaxed text-white/80 sm:text-lg">
                En el último año el valor tasado de la vivienda ha subido
                entre un {minVar}&nbsp;% y un {maxVar}&nbsp;% en los grandes municipios
                del Corredor, según el Ministerio de Vivienda. Te ayudamos a
                aprovecharlo con un precio de salida realista, que el banco
                del comprador pueda respaldar, y te acompañamos hasta la firma
                ante notario.
              </p>
              <ul className="mt-8 space-y-3">
                {HERO_BULLETS.map((b) => (
                  <li
                    key={b}
                    className="flex items-center gap-3 font-body text-base text-white/90"
                  >
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gold/20 text-gold">
                      ✓
                    </span>
                    {b}
                  </li>
                ))}
              </ul>
            </div>

            <div id="valoracion" className="scroll-mt-28">
              <ValoracionForm whatsapp={whatsapp} />
            </div>
          </div>
        </div>
      </section>

      <BloqueConfianza fondo="crema" />

      {/* PRECIOS DEL CORREDOR */}
      <section className="w-full mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <Kicker>Precio hoy</Kicker>
        <h2 className="mt-3 font-display text-3xl font-semibold text-navy sm:text-4xl">
          ¿Cuánto vale el m² en el Corredor del Henares?
        </h2>
        <p className="mt-4 max-w-3xl font-body text-sm leading-relaxed text-gray-text">
          Valor tasado medio de la vivienda libre en los municipios de más de
          25.000 habitantes. Es lo que valoran las sociedades de tasación para
          los bancos: una referencia más fiable que el precio de los anuncios.
        </p>

        <div className="mt-8 overflow-x-auto rounded-2xl border border-black/5">
          <table className="w-full min-w-[560px] text-left">
            <thead className="bg-navy text-white">
              <tr>
                <th className="px-5 py-3 font-body text-xs font-semibold uppercase tracking-widest">
                  Municipio
                </th>
                <th className="px-5 py-3 text-right font-body text-xs font-semibold uppercase tracking-widest">
                  €/m²
                </th>
                <th className="px-5 py-3 text-right font-body text-xs font-semibold uppercase tracking-widest">
                  En un año
                </th>
                <th className="hidden px-5 py-3 text-right font-body text-xs font-semibold uppercase tracking-widest sm:table-cell">
                  Tasaciones
                </th>
              </tr>
            </thead>
            <tbody>
              {PRECIOS_CORREDOR.map((p) => {
                const conPagina = Boolean(obtenerMunicipio(p.slug));
                return (
                  <tr
                    key={p.slug}
                    className="border-t border-black/5 odd:bg-white even:bg-cream/50"
                  >
                    <td className="px-5 py-3 font-body text-sm font-medium text-navy">
                      {conPagina ? (
                        <Link
                          href={`/vender-piso/${p.slug}`}
                          className="underline underline-offset-2 hover:text-gold"
                        >
                          {p.nombre}
                        </Link>
                      ) : (
                        p.nombre
                      )}
                    </td>
                    <td className="px-5 py-3 text-right font-display text-lg font-semibold text-navy">
                      {fmtEuros.format(p.m2)}
                    </td>
                    <td className="px-5 py-3 text-right font-body text-sm text-dark">
                      {fmtPct.format(variacionAnual(p))} %
                    </td>
                    <td className="hidden px-5 py-3 text-right font-body text-sm text-gray-text sm:table-cell">
                      {p.tasaciones}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        <p className="mt-4 font-body text-xs text-gray-text">
          Fuente:{" "}
          <a
            href={MIVAU_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2 hover:text-navy"
          >
            {MIVAU_FUENTE}
          </a>
          , {MIVAU_PERIODO}. Variación frente al {MIVAU_PERIODO_ANTERIOR},
          calculada por Rehobot. Los municipios más pequeños no tienen
          estadística oficial propia.
        </p>
      </section>

      {/* MUNICIPIOS */}
      <section className="bg-cream">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 py-20 sm:px-6 lg:grid-cols-[minmax(0,340px)_1fr] lg:gap-16">
          {/* Columna izquierda: titular y datos (fija al hacer scroll) */}
          <div className="lg:sticky lg:top-32 lg:self-start">
            <Kicker>Dónde trabajamos</Kicker>
            <h2 className="mt-3 font-display text-3xl font-semibold leading-tight text-navy sm:text-4xl">
              Vendemos pisos y casas en tu municipio
            </h2>
            <p className="mt-4 font-body text-sm leading-relaxed text-gray-text">
              Elige el tuyo para ver precios, la plusvalía de su ayuntamiento y
              lo que hay que saber antes de vender allí.
            </p>
            <dl className="mt-8 grid grid-cols-2 gap-4">
              <div className="rounded-2xl bg-navy p-5 text-white">
                <dt className="font-body text-[11px] uppercase tracking-widest text-white/60">
                  Municipios
                </dt>
                <dd className="mt-1 font-display text-4xl font-semibold text-gold">
                  {totalMunicipios}
                </dd>
              </div>
              <div className="rounded-2xl bg-white p-5 shadow-sm">
                <dt className="font-body text-[11px] uppercase tracking-widest text-gray-text">
                  Provincias
                </dt>
                <dd className="mt-1 font-display text-4xl font-semibold text-navy">
                  2
                </dd>
                <dd className="font-body text-xs text-gray-text">
                  Madrid y Guadalajara
                </dd>
              </div>
            </dl>
            <div className="mt-6 rounded-2xl border border-navy/10 bg-white p-5">
              <p className="font-body text-sm font-medium text-navy">
                ¿No ves tu municipio?
              </p>
              <p className="mt-1 font-body text-xs leading-relaxed text-gray-text">
                Trabajamos también en los pueblos de alrededor. Cuéntanos dónde
                está tu vivienda.
              </p>
              <a
                href="tel:+34643089984"
                className="mt-4 inline-flex rounded-full bg-gold px-5 py-2.5 font-body text-sm font-medium text-navy transition-colors hover:bg-gold-light"
              >
                Llamar +34 643 08 99 84
              </a>
            </div>
          </div>

          {/* Columna derecha: tarjetas por zona en mosaico */}
          <div className="gap-6 md:columns-2">
            {zonas.map((z) => (
              <article
                key={z.zona}
                className="mb-6 break-inside-avoid rounded-2xl bg-white p-6 shadow-sm ring-1 ring-black/5"
              >
                <header className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gold/15 text-gold">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" />
                        <circle cx="12" cy="9.5" r="2.5" />
                      </svg>
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-semibold leading-tight text-navy">
                        {z.zona}
                      </h3>
                      <p className="font-body text-[11px] uppercase tracking-widest text-gray-text">
                        {z.provincia} · {z.municipios.length} municipios
                      </p>
                    </div>
                  </div>
                </header>

                {/* Orden alfabético leído por columnas (como una agenda). */}
                <ul className="mt-5 gap-x-4 sm:columns-2">
                  {z.municipios.map((m) => (
                    <li key={m.slug} className="break-inside-avoid">
                      <Link
                        href={`/vender-piso/${m.slug}`}
                        title={`Vender piso en ${m.nombre}`}
                        className="-mx-2 block rounded-lg px-2 py-2 font-body text-sm text-navy transition-colors hover:bg-cream hover:text-gold"
                      >
                        {m.nombre}
                      </Link>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* BENEFICIOS */}
      <section className="bg-navy text-white">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-4 py-20 sm:px-6 lg:grid-cols-[minmax(0,340px)_1fr] lg:gap-16">
          <div>
            <Kicker>Por qué con Rehobot</Kicker>
            <h2 className="mt-3 font-display text-3xl font-semibold leading-tight sm:text-4xl">
              Lo que incluye nuestro servicio
            </h2>
            <p className="mt-4 font-body text-sm leading-relaxed text-white/70">
              Todo lo necesario para vender tu vivienda al precio correcto, con
              una sola persona de referencia de principio a fin.
            </p>
            <a
              href="#valoracion"
              className="mt-8 inline-flex rounded-full bg-gold px-6 py-3 font-body text-sm font-medium text-navy transition-colors hover:bg-gold-light"
            >
              Pedir valoración gratis
            </a>
          </div>
          <ul className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
            {BENEFICIOS.map((b) => (
              <li key={b.titulo} className="bg-navy p-6 sm:p-7">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-gold/15 text-gold">
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    {ICONOS[b.icono]}
                  </svg>
                </span>
                <h3 className="mt-5 font-display text-lg font-semibold leading-snug">
                  {b.titulo}
                </h3>
                <p className="mt-2 font-body text-sm leading-relaxed text-white/70">
                  {b.texto}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* PROCESO */}
      <section className="bg-cream">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
          <Kicker>Proceso</Kicker>
          <h2 className="mt-3 font-display text-3xl font-semibold text-navy sm:text-4xl">
            Cómo trabajamos contigo
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {PASOS.map((p) => (
              <div key={p.num} className="rounded-2xl bg-white p-6 shadow-sm">
                <p className="font-display text-3xl font-semibold text-gold">
                  {p.num}
                </p>
                <h3 className="mt-3 font-display text-lg font-semibold text-navy">
                  {p.titulo}
                </h3>
                <p className="mt-3 font-body text-sm text-gray-text">
                  {p.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GASTOS */}
      <section className="w-full mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <Kicker>Sin sorpresas</Kicker>
        <h2 className="mt-3 font-display text-3xl font-semibold text-navy sm:text-4xl">
          Qué gastos tiene vender un piso
        </h2>
        <Link
          href="/calculadoras/gastos-venta-vivienda"
          className="mt-5 inline-flex rounded-full bg-navy px-5 py-2.5 font-body text-sm font-medium text-white transition-colors hover:bg-navy-medium"
        >
          Calcula cuánto te queda limpio →
        </Link>
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {GASTOS.map((g) => (
            <div key={g.titulo} className="rounded-2xl border border-black/5 p-6">
              <h3 className="font-display text-lg font-semibold text-navy">
                {g.titulo}
              </h3>
              <p className="mt-3 font-body text-sm leading-relaxed text-dark">
                {g.texto}
              </p>
              {g.enlace && (
                <Link
                  href={g.enlace.href}
                  className="mt-4 inline-flex font-body text-sm font-medium text-navy underline underline-offset-2 hover:text-gold"
                >
                  {g.enlace.texto} →
                </Link>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* GUÍAS */}
      {guias.length > 0 && (
        <section className="w-full mx-auto max-w-7xl px-4 pb-20 sm:px-6">
          <Kicker>Según tu situación</Kicker>
          <h2 className="mt-3 font-display text-3xl font-semibold text-navy sm:text-4xl">
            Guías para vender
          </h2>
          <ul className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {guias.map((g) => (
              <li key={g.slug}>
                <Link
                  href={`/guias/${g.slug}`}
                  className="flex h-full items-center justify-between gap-3 rounded-xl border border-black/5 bg-white px-5 py-4 font-body text-sm font-medium text-navy transition-colors hover:border-gold hover:text-gold"
                >
                  {g.titulo}
                  <span aria-hidden="true" className="text-gold">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* FAQ */}
      <section className="bg-cream">
        <div className="mx-auto max-w-3xl px-4 py-20 sm:px-6">
          <Kicker>Preguntas frecuentes</Kicker>
          <h2 className="mt-3 font-display text-3xl font-semibold text-navy">
            Dudas habituales al vender
          </h2>
          <div className="mt-8 divide-y divide-black/5 border-y border-black/5">
            {FAQS.map((f) => (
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
        </div>
      </section>

      {/* CTA final */}
      <section className="w-full mx-auto max-w-3xl px-6 py-16 text-center">
        <h2 className="font-display text-2xl font-semibold text-navy sm:text-3xl">
          ¿Cuánto vale tu piso?
        </h2>
        <p className="mt-3 font-body text-sm text-gray-text">
          Rellena el formulario en menos de un minuto y te llamamos en menos
          de 24 horas.
        </p>
        <a
          href="#valoracion"
          className="mt-6 inline-flex rounded-full bg-navy px-6 py-3 font-body text-sm font-medium text-white transition-colors hover:bg-navy-medium"
        >
          Solicitar valoración ↑
        </a>
      </section>
    </>
  );
}
