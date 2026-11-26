import type { Metadata } from "next";
import Link from "next/link";
import {
  CalculadoraPlusvalia,
  type OpcionMunicipio,
} from "@/components/calculadoras/CalculadoraPlusvalia";
import { PLUSVALIA_MUNICIPIOS } from "@/lib/plusvalia/municipios";
import { municipiosConPlusvalia } from "@/lib/plusvalia/paginas";
import { ZONAS_TRABAJO, slugMunicipio } from "@/lib/seo/corredor";
import { obtenerMunicipio } from "@/lib/seo/municipios";

const APP_URL =
  process.env.NEXT_PUBLIC_APP_URL || "https://rehobot-rose.vercel.app";

export const metadata: Metadata = {
  title: "Calculadora de plusvalía municipal 2026 · Corredor del Henares",
  description:
    "Calcula gratis la plusvalía municipal de tu vivienda en Alcalá, Torrejón, Coslada, Guadalajara y otros 36 municipios del Corredor del Henares, con el tipo y los coeficientes de cada ayuntamiento.",
  alternates: { canonical: "/calculadoras/plusvalia-municipal" },
};

const SIN_DATOS = ["Loeches", "Anchuelo", "Fresno de Torote", "Torija", "Pioz"];

const FAQS = [
  {
    pregunta: "¿Quién paga la plusvalía municipal?",
    respuesta:
      "En una compraventa la paga quien vende, salvo que se pacte otra cosa. En una herencia, los herederos. Grava la subida de valor del suelo durante el tiempo que se ha tenido la vivienda.",
  },
  {
    pregunta: "¿Cómo se calcula la plusvalía municipal?",
    respuesta:
      "Hay dos métodos y se paga el más barato. El objetivo multiplica el valor catastral del suelo por un coeficiente que depende de los años de tenencia y por el tipo del ayuntamiento. El real aplica el tipo a la ganancia efectiva (precio de venta menos precio de compra) en la proporción que representa el suelo.",
  },
  {
    pregunta: "¿Tengo que pagar plusvalía si vendo con pérdidas?",
    respuesta:
      "No. Si vendes por un precio igual o inferior al de compra no hay incremento de valor y no se paga, aunque tendrás que acreditarlo ante el ayuntamiento con las escrituras.",
  },
  {
    pregunta: "¿Cambian los coeficientes de la plusvalía en diciembre de 2026?",
    respuesta:
      "Sí. Para las ventas desde el 1 de diciembre de 2026 se aplican los nuevos coeficientes máximos del Real Decreto-ley 29/2026. Los ayuntamientos que usan los coeficientes estatales los aplican automáticamente; la calculadora tiene en cuenta la fecha de venta que indiques.",
  },
  {
    pregunta: "¿Qué plazo hay para pagar la plusvalía?",
    respuesta:
      "Con carácter general, 30 días hábiles desde la firma de la escritura en una compraventa, y seis meses desde el fallecimiento en una herencia, ampliables a un año si se pide dentro de ese plazo.",
  },
];

type Props = { searchParams: Promise<{ municipio?: string }> };

export default async function CalculadoraPlusvaliaPage({ searchParams }: Props) {
  const { municipio } = await searchParams;
  const paginas = municipiosConPlusvalia()
    .map((m) => ({ slug: m.slug, nombre: m.nombre }))
    .sort((a, b) => a.nombre.localeCompare(b.nombre, "es"));

  const municipios: OpcionMunicipio[] = ZONAS_TRABAJO.flatMap((z) =>
    z.municipios
      .map((nombre) => ({ nombre, slug: slugMunicipio(nombre), zona: z.zona }))
      .filter((m) => PLUSVALIA_MUNICIPIOS[m.slug])
      .map((m) => ({ ...m, conPagina: Boolean(obtenerMunicipio(m.slug)) }))
      .sort((a, b) => a.nombre.localeCompare(b.nombre, "es")),
  );

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: "Calculadora de plusvalía municipal",
      url: `${APP_URL}/calculadoras/plusvalia-municipal`,
      applicationCategory: "FinanceApplication",
      operatingSystem: "Web",
      offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
      provider: { "@id": `${APP_URL}/#organizacion` },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: FAQS.map((f) => ({
        "@type": "Question",
        name: f.pregunta,
        acceptedAnswer: { "@type": "Answer", text: f.respuesta },
      })),
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <section className="bg-navy text-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16">
          <p className="font-body text-xs uppercase tracking-[0.3em] text-gold">
            Calculadora gratuita
          </p>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-semibold leading-tight sm:text-5xl">
            Calcula la plusvalía municipal de tu vivienda
          </h1>
          <p className="mt-6 max-w-2xl font-body text-base leading-relaxed text-white/75 sm:text-lg">
            Con el tipo y los coeficientes de tu ayuntamiento, actualizados a
            noviembre de 2026 e incluido el cambio de coeficientes del 1 de
            diciembre. {municipios.length} municipios del Corredor del Henares y
            Guadalajara.
          </p>
        </div>
      </section>

      <section className="bg-cream">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16">
          <CalculadoraPlusvalia municipios={municipios} municipioInicial={municipio} />
          <p className="mt-6 max-w-3xl font-body text-xs leading-relaxed text-gray-text">
            Cálculo orientativo. No incluye bonificaciones (por ejemplo, en
            herencias), reducciones temporales tras una revisión catastral ni
            los gastos que pueden sumarse al precio de compra en el método real.
            Para {SIN_DATOS.join(", ")} todavía no hemos podido confirmar la
            ordenanza vigente; consúltanos tu caso.
          </p>
        </div>
      </section>

      {paginas.length > 0 && (
        <section className="w-full mx-auto max-w-7xl px-4 pt-16 sm:px-6">
          <p className="font-body text-xs uppercase tracking-[0.3em] text-gold">Por municipio</p>
          <h2 className="mt-3 font-display text-3xl font-semibold text-navy">
            Plusvalía municipal en tu ayuntamiento
          </h2>
          <ul className="mt-6 gap-x-6 sm:columns-2 lg:columns-4">
            {paginas.map((p) => (
              <li key={p.slug} className="break-inside-avoid">
                <Link
                  href={`/calculadoras/plusvalia-municipal/${p.slug}`}
                  className="-mx-2 block rounded-lg px-2 py-1.5 font-body text-sm text-navy hover:bg-cream hover:text-gold"
                >
                  Plusvalía en {p.nombre}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="w-full mx-auto max-w-3xl px-4 py-16 sm:px-6">
        <p className="font-body text-xs uppercase tracking-[0.3em] text-gold">
          Preguntas frecuentes
        </p>
        <h2 className="mt-3 font-display text-3xl font-semibold text-navy">
          Lo básico de la plusvalía municipal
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
        <p className="mt-8 font-body text-sm text-dark">
          ¿Vas a vender?{" "}
          <Link href="/vender" className="font-medium text-navy underline underline-offset-2">
            Mira cómo te ayudamos a vender tu piso
          </Link>
          .
        </p>
      </section>
    </>
  );
}
