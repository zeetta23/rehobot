import { URL_NOTARIADO, preciosNotariado } from "@/lib/seo/notariado";

const eur = new Intl.NumberFormat("es-ES", { maximumFractionDigits: 0, useGrouping: "always" });

/** Vivienda tipo para traducir €/m² a un precio que se entienda. */
const METROS_EJEMPLO = 90;

/**
 * Precio real de escritura del municipio y por código postal. Si el municipio
 * no tiene datos copiados del Notariado, no pinta nada.
 */
export function PreciosNotariado({ slug, nombre }: { slug: string; nombre: string }) {
  const d = preciosNotariado(slug);
  if (!d) return null;

  const cps = [...(d.codigosPostales ?? [])].sort((a, b) => b.m2 - a.m2);
  const caro = cps[0];
  const barato = cps.at(-1);
  const hayRango = caro && barato && cps.length >= 2 && barato.m2 > 0;
  const diferenciaPct = hayRango ? Math.round((caro.m2 / barato.m2 - 1) * 100) : 0;
  const diferenciaEuros = hayRango ? (caro.m2 - barato.m2) * METROS_EJEMPLO : 0;

  return (
    <section className="border-b border-black/5 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <p className="font-body text-xs uppercase tracking-[0.3em] text-gold">Precio de escritura</p>
        <h2 className="mt-3 font-display text-3xl font-semibold text-navy sm:text-4xl">
          Lo que se paga de verdad en {nombre}
        </h2>
        <p className="mt-4 max-w-3xl font-body text-base leading-relaxed text-dark">
          No es lo que piden los anuncios, sino el precio que se firma ante notario:{" "}
          <strong>{eur.format(d.m2)} €/m²</strong> de media ({d.periodo}), unos{" "}
          {eur.format(d.m2 * METROS_EJEMPLO)} € por una vivienda de {METROS_EJEMPLO} m².
          {d.compraventas ? ` Sale de ${eur.format(d.compraventas)} compraventas firmadas ante notario.` : ""}
        </p>

        {cps.length > 0 && (
          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-[1fr_320px] lg:items-start">
            <div className="overflow-x-auto rounded-2xl border border-black/5">
              <table className="w-full min-w-[420px] text-left">
                <thead className="bg-navy text-white">
                  <tr>
                    <th className="px-5 py-3 font-body text-xs font-semibold uppercase tracking-widest">Código postal</th>
                    <th className="px-5 py-3 text-right font-body text-xs font-semibold uppercase tracking-widest">€/m²</th>
                    <th className="px-5 py-3 text-right font-body text-xs font-semibold uppercase tracking-widest">Vivienda de {METROS_EJEMPLO} m²</th>
                  </tr>
                </thead>
                <tbody>
                  {cps.map((c) => (
                    <tr key={c.cp} className="border-t border-black/5 odd:bg-white even:bg-cream/50">
                      <td className="px-5 py-3 font-body text-sm text-navy">
                        {c.cp}
                        {c.zona && <span className="text-gray-text"> · {c.zona}</span>}
                      </td>
                      <td className="px-5 py-3 text-right font-body text-sm">{eur.format(c.m2)}</td>
                      <td className="px-5 py-3 text-right font-display text-lg font-semibold text-navy">
                        {eur.format(c.m2 * METROS_EJEMPLO)} €
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {hayRango && (
              <div className="rounded-2xl bg-navy p-6 text-white">
                <p className="font-display text-4xl font-semibold text-gold">{diferenciaPct} %</p>
                <p className="mt-2 font-body text-sm leading-relaxed text-white/80">
                  de diferencia entre el código postal más caro ({caro.cp}) y el más barato ({barato.cp}).
                  En una vivienda de {METROS_EJEMPLO} m² son unos {eur.format(diferenciaEuros)} €
                  solo por la zona.
                </p>
                <a
                  href="#valoracion"
                  className="mt-5 inline-flex rounded-full bg-gold px-5 py-2.5 font-body text-sm font-medium text-navy hover:bg-gold-light"
                >
                  Valorar mi vivienda
                </a>
              </div>
            )}
          </div>
        )}

        <p className="mt-6 font-body text-xs text-gray-text">
          Fuente:{" "}
          <a href={URL_NOTARIADO} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-navy">
            Portal Estadístico del Notariado
          </a>{" "}
          · {d.periodo} · consultado el{" "}
          {new Date(d.consultado).toLocaleDateString("es-ES", { day: "numeric", month: "long", year: "numeric" })}.
        </p>
      </div>
    </section>
  );
}
