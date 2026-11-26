import type { Metadata } from "next";
import Link from "next/link";
import { CalculadoraNetoVenta } from "@/components/calculadoras/CalculadoraNetoVenta";
import type { OpcionMunicipio } from "@/components/calculadoras/CalculadoraPlusvalia";
import { PLUSVALIA_MUNICIPIOS } from "@/lib/plusvalia/municipios";
import { ZONAS_TRABAJO, slugMunicipio } from "@/lib/seo/corredor";
import { obtenerMunicipio } from "@/lib/seo/municipios";

export const metadata: Metadata = {
  title: "¿Cuánto me queda al vender mi piso? Calculadora de gastos",
  description:
    "Calcula el dinero que te queda al vender tu vivienda: plusvalía municipal, IRPF, hipoteca pendiente, honorarios y otros gastos. Con exención para mayores de 65 y por reinversión.",
  alternates: { canonical: "/calculadoras/gastos-venta-vivienda" },
};

const FAQS = [
  {
    pregunta: "¿Qué gastos tiene vender un piso?",
    respuesta:
      "La plusvalía municipal, el IRPF si hay ganancia, la cancelación de la hipoteca y su posible comisión, los honorarios de la inmobiliaria y otros menores como el certificado energético o la cancelación registral. La escritura de venta en el notario corresponde al vendedor salvo pacto.",
  },
  {
    pregunta: "¿Cuánto IRPF se paga al vender una vivienda?",
    respuesta:
      "La ganancia tributa en la base del ahorro: 19 % hasta 6.000 €, 21 % hasta 50.000 €, 23 % hasta 200.000 €, 27 % hasta 300.000 € y 30 % por encima. Está exenta si tienes más de 65 años y es tu vivienda habitual, o si reinviertes en otra vivienda habitual.",
  },
  {
    pregunta: "¿La plusvalía municipal se puede restar en el IRPF?",
    respuesta:
      "Sí. La plusvalía municipal y los demás gastos de la venta reducen el valor de transmisión, y los gastos e impuestos de la compra aumentan el de adquisición, así que la ganancia que tributa es menor.",
  },
];

export default function CalculadoraGastosPage() {
  const municipios: OpcionMunicipio[] = ZONAS_TRABAJO.flatMap((z) =>
    z.municipios.map((nombre) => ({ nombre, slug: slugMunicipio(nombre), zona: z.zona })),
  )
    .filter((m) => PLUSVALIA_MUNICIPIOS[m.slug])
    .map((m) => ({ ...m, conPagina: Boolean(obtenerMunicipio(m.slug)) }))
    .sort((a, b) => a.nombre.localeCompare(b.nombre, "es"));

  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({
      "@type": "Question",
      name: f.pregunta,
      acceptedAnswer: { "@type": "Answer", text: f.respuesta },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd).replace(/</g, "\\u003c") }} />
      <section className="bg-navy text-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16">
          <p className="font-body text-xs uppercase tracking-[0.3em] text-gold">Calculadora gratuita</p>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-semibold leading-tight sm:text-5xl">
            ¿Cuánto te queda al vender tu piso?
          </h1>
          <p className="mt-6 max-w-2xl font-body text-base leading-relaxed text-white/75 sm:text-lg">
            Del precio de venta a lo que te queda limpio: plusvalía municipal de
            tu ayuntamiento, IRPF, hipoteca y gastos, en un solo cálculo.
          </p>
        </div>
      </section>

      <section className="bg-cream">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16">
          <CalculadoraNetoVenta municipios={municipios} />
          <p className="mt-6 max-w-3xl font-body text-xs leading-relaxed text-gray-text">
            Cálculo orientativo. El IRPF supone que no tienes otras ganancias ni
            rendimientos del ahorro ese año; no incluye amortizaciones de pisos
            alquilados, bonificaciones de la plusvalía en herencias ni la
            reducción para inmuebles comprados antes de 1995. Para un cálculo
            exacto, consulta a tu asesor o pídenos que lo revisemos contigo.
          </p>
        </div>
      </section>

      <section className="w-full mx-auto max-w-3xl px-4 py-16 sm:px-6">
        <h2 className="font-display text-3xl font-semibold text-navy">Preguntas frecuentes</h2>
        <div className="mt-8 divide-y divide-black/5 border-y border-black/5">
          {FAQS.map((f) => (
            <details key={f.pregunta} className="group py-5">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-4 font-body text-base font-medium text-navy">
                {f.pregunta}
                <span className="mt-0.5 text-gold transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 font-body text-sm leading-relaxed text-dark">{f.respuesta}</p>
            </details>
          ))}
        </div>
        <p className="mt-8 font-body text-sm text-dark">
          Solo quieres la plusvalía:{" "}
          <Link href="/calculadoras/plusvalia-municipal" className="font-medium text-navy underline underline-offset-2">
            calculadora de plusvalía municipal
          </Link>
          .
        </p>
      </section>
    </>
  );
}
