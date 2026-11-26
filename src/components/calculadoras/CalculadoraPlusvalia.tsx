"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { calcularPlusvalia } from "@/lib/plusvalia/calcular";
import { PLUSVALIA_MUNICIPIOS } from "@/lib/plusvalia/municipios";

export interface OpcionMunicipio {
  slug: string;
  nombre: string;
  zona: string;
  /** Tiene página /vender-piso visible (si no, no se enlaza). */
  conPagina: boolean;
}

const fmtEuros = new Intl.NumberFormat("es-ES", {
  style: "currency",
  currency: "EUR",
  maximumFractionDigits: 0,
  useGrouping: "always",
});

function hoyISO(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function numero(v: string): number {
  // Acepta "150.000", "150000" o "150000,50".
  const limpio = v.replace(/\./g, "").replace(",", ".").replace(/[^\d.]/g, "");
  const n = Number(limpio);
  return Number.isFinite(n) ? n : 0;
}

const campo =
  "mt-1 w-full rounded-lg border border-black/10 bg-white px-3 py-2.5 font-body text-sm text-dark outline-none focus:border-navy";
const etiqueta = "font-body text-xs font-medium uppercase tracking-widest text-gray-text";

export function CalculadoraPlusvalia({
  municipios,
  municipioInicial,
}: {
  municipios: OpcionMunicipio[];
  municipioInicial?: string;
}) {
  const [slug, setSlug] = useState(
    municipioInicial && PLUSVALIA_MUNICIPIOS[municipioInicial] ? municipioInicial : "",
  );
  const [fechaCompra, setFechaCompra] = useState("");
  const [fechaVenta, setFechaVenta] = useState(hoyISO());
  const [precioCompra, setPrecioCompra] = useState("");
  const [precioVenta, setPrecioVenta] = useState("");
  const [vcTotal, setVcTotal] = useState("");
  const [vcSuelo, setVcSuelo] = useState("");

  const zonas = useMemo(() => {
    const m = new Map<string, OpcionMunicipio[]>();
    for (const o of municipios) m.set(o.zona, [...(m.get(o.zona) ?? []), o]);
    return [...m.entries()];
  }, [municipios]);

  const elegido = municipios.find((m) => m.slug === slug);
  const nombre = elegido?.nombre;
  const config = slug ? PLUSVALIA_MUNICIPIOS[slug] : undefined;

  const faltan: string[] = [];
  if (!config) faltan.push("municipio");
  if (!fechaCompra) faltan.push("fecha de compra");
  if (!numero(precioCompra)) faltan.push("precio de compra");
  if (!numero(precioVenta)) faltan.push("precio de venta");
  if (!numero(vcSuelo)) faltan.push("valor catastral del suelo");
  if (!numero(vcTotal)) faltan.push("valor catastral total");

  const fechasMal =
    fechaCompra && fechaVenta && new Date(fechaCompra) >= new Date(fechaVenta);
  const sueloMal = numero(vcSuelo) > numero(vcTotal) && numero(vcTotal) > 0;

  const resultado =
    config && faltan.length === 0 && !fechasMal && !sueloMal
      ? calcularPlusvalia(config, {
          fechaCompra: new Date(`${fechaCompra}T12:00:00`),
          fechaVenta: new Date(`${fechaVenta}T12:00:00`),
          precioCompra: numero(precioCompra),
          precioVenta: numero(precioVenta),
          valorCatastralTotal: numero(vcTotal),
          valorCatastralSuelo: numero(vcSuelo),
        })
      : null;

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_420px]">
      {/* FORMULARIO */}
      <form
        className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-black/5 sm:p-8"
        onSubmit={(e) => e.preventDefault()}
      >
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <label className="sm:col-span-2">
            <span className={etiqueta}>Municipio</span>
            <select value={slug} onChange={(e) => setSlug(e.target.value)} className={campo}>
              <option value="">Elige tu municipio</option>
              {zonas.map(([zona, lista]) => (
                <optgroup key={zona} label={zona}>
                  {lista.map((m) => (
                    <option key={m.slug} value={m.slug}>
                      {m.nombre}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
          </label>

          <label>
            <span className={etiqueta}>Fecha de compra (o herencia)</span>
            <input type="date" value={fechaCompra} onChange={(e) => setFechaCompra(e.target.value)} className={campo} />
          </label>
          <label>
            <span className={etiqueta}>Fecha de venta</span>
            <input type="date" value={fechaVenta} onChange={(e) => setFechaVenta(e.target.value)} className={campo} />
          </label>

          <label>
            <span className={etiqueta}>Precio de compra (€)</span>
            <input inputMode="numeric" placeholder="150.000" value={precioCompra} onChange={(e) => setPrecioCompra(e.target.value)} className={campo} />
          </label>
          <label>
            <span className={etiqueta}>Precio de venta (€)</span>
            <input inputMode="numeric" placeholder="230.000" value={precioVenta} onChange={(e) => setPrecioVenta(e.target.value)} className={campo} />
          </label>

          <label>
            <span className={etiqueta}>Valor catastral total (€)</span>
            <input inputMode="numeric" placeholder="95.000" value={vcTotal} onChange={(e) => setVcTotal(e.target.value)} className={campo} />
          </label>
          <label>
            <span className={etiqueta}>Valor catastral del suelo (€)</span>
            <input inputMode="numeric" placeholder="38.000" value={vcSuelo} onChange={(e) => setVcSuelo(e.target.value)} className={campo} />
          </label>
        </div>
        <p className="mt-5 rounded-xl bg-cream p-4 font-body text-xs leading-relaxed text-gray-text">
          <strong className="text-navy">¿Dónde encuentro los valores catastrales?</strong> En el
          recibo del IBI (la contribución) aparecen el valor catastral total y el del suelo. También
          puedes consultarlos con tu certificado digital en la Sede Electrónica del Catastro.
        </p>
      </form>

      {/* RESULTADO */}
      <aside className="lg:sticky lg:top-32 lg:self-start">
        <div className="rounded-2xl bg-navy p-6 text-white sm:p-8">
          <p className="font-body text-xs uppercase tracking-[0.3em] text-gold">Resultado</p>

          {!resultado && (
            <p className="mt-4 font-body text-sm leading-relaxed text-white/70">
              {fechasMal
                ? "La fecha de venta tiene que ser posterior a la de compra."
                : sueloMal
                  ? "El valor catastral del suelo no puede ser mayor que el total."
                  : `Rellena ${faltan.join(", ")} para ver cuánto pagarías.`}
            </p>
          )}

          {resultado && !resultado.sujeto && (
            <>
              <p className="mt-4 font-display text-4xl font-semibold text-gold">0 €</p>
              <p className="mt-3 font-body text-sm leading-relaxed text-white/80">{resultado.motivo}</p>
            </>
          )}

          {resultado && resultado.sujeto && (
            <>
              <p className="mt-4 font-body text-sm text-white/70">
                Plusvalía municipal aproximada en {nombre}
              </p>
              <p className="mt-1 font-display text-5xl font-semibold text-gold">
                {fmtEuros.format(resultado.cuota)}
              </p>
              <p className="mt-2 font-body text-xs text-white/60">
                Método {resultado.metodo === "objetivo" ? "objetivo" : "real"}, el más favorable para ti
                {resultado.cuotaMinimaAplicada ? " (se aplica la cuota mínima del ayuntamiento)" : ""}.
              </p>

              <dl className="mt-6 space-y-3 border-t border-white/10 pt-5 font-body text-sm">
                <div className="flex justify-between gap-4">
                  <dt className="text-white/60">Tiempo con la vivienda</dt>
                  <dd>
                    {resultado.anios > 0
                      ? `${resultado.anios} ${resultado.anios === 1 ? "año" : "años"}`
                      : `${resultado.meses} meses`}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-white/60">Tipo del ayuntamiento</dt>
                  <dd>{resultado.tipo.toLocaleString("es-ES")} %</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-white/60">Método objetivo</dt>
                  <dd className={resultado.metodo === "objetivo" ? "text-gold" : ""}>
                    {fmtEuros.format(resultado.objetivo.cuota)}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-white/60">Método real</dt>
                  <dd className={resultado.metodo === "real" ? "text-gold" : ""}>
                    {fmtEuros.format(resultado.real.cuota)}
                  </dd>
                </div>
              </dl>
              <p className="mt-5 font-body text-[11px] leading-relaxed text-white/50">
                Coeficiente aplicado: {resultado.coeficiente.toLocaleString("es-ES")} ({resultado.normaCoeficientes}).
              </p>
            </>
          )}
        </div>

        <div className="mt-4 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-black/5">
          <p className="font-body text-sm font-medium text-navy">
            ¿Quieres saber cuánto te quedará limpio?
          </p>
          <p className="mt-1 font-body text-xs leading-relaxed text-gray-text">
            Te calculamos plusvalía, IRPF y gastos con tu caso concreto, gratis.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <Link
              href="/vender#valoracion"
              className="inline-flex rounded-full bg-gold px-5 py-2.5 font-body text-sm font-medium text-navy hover:bg-gold-light"
            >
              Pedir valoración
            </Link>
            {elegido?.conPagina && (
              <Link
                href={`/vender-piso/${slug}`}
                className="inline-flex rounded-full border border-navy/15 px-5 py-2.5 font-body text-sm font-medium text-navy hover:border-navy"
              >
                Vender en {nombre}
              </Link>
            )}
          </div>
        </div>
      </aside>
    </div>
  );
}
