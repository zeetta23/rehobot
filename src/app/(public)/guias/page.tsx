import type { Metadata } from "next";
import Link from "next/link";
import { guiasVisibles } from "@/lib/seo/guias";

export const metadata: Metadata = {
  title: "Guías para vender tu casa según tu situación",
  description:
    "Herencia, divorcio, piso con inquilino u ocupado, hipoteca pendiente, vender para comprar… Guías claras con lo que tienes que saber y pagar en cada caso.",
  alternates: { canonical: "/guias" },
};

export default function GuiasPage() {
  const guias = guiasVisibles();

  return (
    <>
      <section className="bg-navy text-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16">
          <p className="font-body text-xs uppercase tracking-[0.3em] text-gold">
            Guías para propietarios
          </p>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-semibold leading-tight sm:text-5xl">
            Vender tu casa según tu situación
          </h1>
          <p className="mt-6 max-w-2xl font-body text-base leading-relaxed text-white/75 sm:text-lg">
            Cada venta es distinta. Te explicamos los pasos, los impuestos y los
            plazos de cada caso, con la ley en la mano.
          </p>
        </div>
      </section>

      <section className="bg-cream">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
          {guias.length === 0 ? (
            <p className="font-body text-sm text-gray-text">Próximamente.</p>
          ) : (
            <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {guias.map((g) => (
                <li key={g.slug}>
                  <Link
                    href={`/guias/${g.slug}`}
                    className="group flex h-full flex-col rounded-2xl bg-white p-6 shadow-sm ring-1 ring-black/5 transition-shadow hover:shadow-md"
                  >
                    <h2 className="font-display text-xl font-semibold leading-snug text-navy group-hover:text-gold">
                      {g.titulo}
                    </h2>
                    <p className="mt-3 flex-1 font-body text-sm leading-relaxed text-gray-text">
                      {g.resumen}
                    </p>
                    <span className="mt-5 font-body text-sm font-medium text-navy">
                      Leer guía →
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </>
  );
}
