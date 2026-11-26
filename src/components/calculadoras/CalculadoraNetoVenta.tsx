"use client";

import { useState } from "react";
import Link from "next/link";
import { calcularNetoVenta, type SituacionIRPF } from "@/lib/calculadoras/neto-venta";
import { PLUSVALIA_MUNICIPIOS } from "@/lib/plusvalia/municipios";
import type { OpcionMunicipio } from "./CalculadoraPlusvalia";

const eur = new Intl.NumberFormat("es-ES", {
  style: "currency",
  currency: "EUR",
  maximumFractionDigits: 0,
  useGrouping: "always",
});

function hoyISO(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function num(v: string): number {
  const n = Number(v.replace(/\./g, "").replace(",", ".").replace(/[^\d.]/g, ""));
  return Number.isFinite(n) ? n : 0;
}

const campo =
  "mt-1 w-full rounded-lg border border-black/10 bg-white px-3 py-2.5 font-body text-sm text-dark outline-none focus:border-navy";
const etq = "font-body text-xs font-medium uppercase tracking-widest text-gray-text";

function Campo({
  label,
  value,
  onChange,
  placeholder,
  ayuda,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  ayuda?: string;
}) {
  return (
    <label>
      <span className={etq}>{label}</span>
      <input inputMode="decimal" value={value} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} className={campo} />
      {ayuda && <span className="mt-1 block font-body text-[11px] text-gray-text">{ayuda}</span>}
    </label>
  );
}

export function CalculadoraNetoVenta({ municipios }: { municipios: OpcionMunicipio[] }) {
  const [slug, setSlug] = useState("");
  const [precioVenta, setPrecioVenta] = useState("");
  const [precioCompra, setPrecioCompra] = useState("");
  const [gastosCompra, setGastosCompra] = useState("");
  const [fechaCompra, setFechaCompra] = useState("");
  const [fechaVenta, setFechaVenta] = useState(hoyISO());
  const [vcTotal, setVcTotal] = useState("");
  const [vcSuelo, setVcSuelo] = useState("");
  const [hipoteca, setHipoteca] = useState("");
  const [comision, setComision] = useState("");
  const [honorarios, setHonorarios] = useState("");
  const [otros, setOtros] = useState("");
  const [situacion, setSituacion] = useState<SituacionIRPF>("general");
  const [reinversion, setReinversion] = useState("");

  const config = slug ? PLUSVALIA_MUNICIPIOS[slug] : undefined;
  const listo = num(precioVenta) > 0 && num(precioCompra) > 0 && fechaCompra;
  const plusvaliaCompleta = config && num(vcTotal) > 0 && num(vcSuelo) > 0;

  const r = listo
    ? calcularNetoVenta(plusvaliaCompleta ? config : undefined, {
        precioVenta: num(precioVenta),
        precioCompra: num(precioCompra),
        gastosCompra: num(gastosCompra),
        fechaCompra: new Date(`${fechaCompra}T12:00:00`),
        fechaVenta: new Date(`${fechaVenta}T12:00:00`),
        valorCatastralTotal: num(vcTotal),
        valorCatastralSuelo: num(vcSuelo),
        hipotecaPendiente: num(hipoteca),
        comisionCancelacionPct: num(comision),
        honorariosPct: num(honorarios),
        otrosGastos: num(otros),
        situacion,
        importeReinversion: num(reinversion),
      })
    : null;

  const filas: [string, number | null][] = r
    ? [
        ["Hipoteca que se cancela", r.cancelacionHipoteca],
        ["Comisión por cancelar", r.comision],
        ["Honorarios de la inmobiliaria (con IVA)", r.honorarios],
        ["Plusvalía municipal", r.plusvalia],
        ["Otros gastos", r.otrosGastos],
      ]
    : [];

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_420px]">
      <form className="space-y-8 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-black/5 sm:p-8" onSubmit={(e) => e.preventDefault()}>
        <fieldset className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <legend className="mb-4 font-display text-lg font-semibold text-navy">1. La venta</legend>
          <Campo label="Precio de venta (€)" value={precioVenta} onChange={setPrecioVenta} placeholder="230.000" />
          <label>
            <span className={etq}>Fecha de venta</span>
            <input type="date" value={fechaVenta} onChange={(e) => setFechaVenta(e.target.value)} className={campo} />
          </label>
        </fieldset>

        <fieldset className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <legend className="mb-4 font-display text-lg font-semibold text-navy">2. Cuando la compraste</legend>
          <Campo label="Precio de compra (€)" value={precioCompra} onChange={setPrecioCompra} placeholder="150.000" />
          <label>
            <span className={etq}>Fecha de compra</span>
            <input type="date" value={fechaCompra} onChange={(e) => setFechaCompra(e.target.value)} className={campo} />
          </label>
          <Campo label="Gastos de la compra (€)" value={gastosCompra} onChange={setGastosCompra} placeholder="12.000" ayuda="Impuestos, notaría y registro que pagaste al comprar, y reformas importantes." />
        </fieldset>

        <fieldset className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <legend className="mb-4 font-display text-lg font-semibold text-navy">3. Plusvalía municipal</legend>
          <label className="sm:col-span-2">
            <span className={etq}>Municipio</span>
            <select value={slug} onChange={(e) => setSlug(e.target.value)} className={campo}>
              <option value="">Elige tu municipio</option>
              {municipios.map((m) => (
                <option key={m.slug} value={m.slug}>{m.nombre}</option>
              ))}
            </select>
          </label>
          <Campo label="Valor catastral total (€)" value={vcTotal} onChange={setVcTotal} placeholder="95.000" ayuda="Está en el recibo del IBI." />
          <Campo label="Valor catastral del suelo (€)" value={vcSuelo} onChange={setVcSuelo} placeholder="38.000" />
        </fieldset>

        <fieldset className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <legend className="mb-4 font-display text-lg font-semibold text-navy">4. Hipoteca y gastos de la venta</legend>
          <Campo label="Hipoteca pendiente (€)" value={hipoteca} onChange={setHipoteca} placeholder="0" />
          <Campo label="Comisión por cancelar (%)" value={comision} onChange={setComision} placeholder="0" ayuda="Mira tu escritura. Como máximo un 2 % en hipotecas fijas." />
          <Campo label="Honorarios inmobiliaria (%)" value={honorarios} onChange={setHonorarios} placeholder="3" ayuda="Sin IVA; la calculadora le suma el 21 %." />
          <Campo label="Otros gastos (€)" value={otros} onChange={setOtros} placeholder="500" ayuda="Certificado energético, cancelación registral…" />
        </fieldset>

        <fieldset>
          <legend className="mb-4 font-display text-lg font-semibold text-navy">5. Tu situación ante Hacienda</legend>
          <div className="space-y-2">
            {(
              [
                ["general", "Caso general (segunda vivienda, piso alquilado o vivienda habitual sin reinvertir)"],
                ["reinversion", "Es mi vivienda habitual y voy a comprar otra vivienda habitual"],
                ["mayor65", "Es mi vivienda habitual y tengo más de 65 años"],
              ] as [SituacionIRPF, string][]
            ).map(([valor, texto]) => (
              <label key={valor} className="flex cursor-pointer items-start gap-3 rounded-lg border border-black/10 p-3 font-body text-sm text-dark has-[:checked]:border-navy has-[:checked]:bg-cream">
                <input type="radio" name="situacion" value={valor} checked={situacion === valor} onChange={() => setSituacion(valor)} className="mt-0.5 accent-navy" />
                {texto}
              </label>
            ))}
          </div>
          {situacion === "reinversion" && (
            <div className="mt-4 max-w-xs">
              <Campo label="Cuánto pondrás en la nueva (€)" value={reinversion} onChange={setReinversion} placeholder="170.000" ayuda="Para la exención total: precio de venta menos hipoteca pendiente." />
            </div>
          )}
        </fieldset>
      </form>

      <aside className="lg:sticky lg:top-32 lg:self-start">
        <div className="rounded-2xl bg-navy p-6 text-white sm:p-8">
          <p className="font-body text-xs uppercase tracking-[0.3em] text-gold">Resultado</p>
          {!r ? (
            <p className="mt-4 font-body text-sm leading-relaxed text-white/70">
              Rellena al menos el precio de venta, el de compra y la fecha de compra.
            </p>
          ) : (
            <>
              <p className="mt-4 font-body text-sm text-white/70">Te quedará limpio, aproximadamente</p>
              <p className="mt-1 font-display text-5xl font-semibold text-gold">{eur.format(r.netoFinal)}</p>
              <dl className="mt-6 space-y-2.5 border-t border-white/10 pt-5 font-body text-sm">
                <div className="flex justify-between gap-4"><dt className="text-white/60">Precio de venta</dt><dd>{eur.format(num(precioVenta))}</dd></div>
                {filas.map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-4">
                    <dt className="text-white/60">{k}</dt>
                    <dd>{v === null ? "—" : `− ${eur.format(v)}`}</dd>
                  </div>
                ))}
                <div className="flex justify-between gap-4 border-t border-white/10 pt-2.5 font-medium">
                  <dt>Recibes el día de la firma</dt><dd>{eur.format(r.enMano)}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-white/60">IRPF (en la renta del año siguiente)</dt>
                  <dd>− {eur.format(r.irpf)}</dd>
                </div>
              </dl>
              <p className="mt-5 font-body text-[11px] leading-relaxed text-white/50">
                Ganancia a efectos de IRPF: {eur.format(r.ganancia)}
                {r.exencionPct > 0 && ` · exenta en un ${Math.round(r.exencionPct * 100)} %`}
                {r.plusvalia === null && " · Plusvalía no calculada: elige municipio y valores catastrales."}
              </p>
            </>
          )}
        </div>
        <div className="mt-4 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-black/5">
          <p className="font-body text-sm font-medium text-navy">¿Lo revisamos con tu caso real?</p>
          <p className="mt-1 font-body text-xs leading-relaxed text-gray-text">Te damos el precio de venta realista y las cuentas completas, gratis.</p>
          <Link href="/vender#valoracion" className="mt-4 inline-flex rounded-full bg-gold px-5 py-2.5 font-body text-sm font-medium text-navy hover:bg-gold-light">
            Pedir valoración
          </Link>
        </div>
      </aside>
    </div>
  );
}
