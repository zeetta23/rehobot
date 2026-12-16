"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { FirebaseError } from "firebase/app";
import {
  crearLead,
  obtenerOrigenDelBrowser,
} from "@/lib/firestore/leads";
import {
  PRECIOS_REFERENCIA,
  precioReferencia,
  rangoOrientativo,
} from "@/lib/seo/precio-referencia";
import {
  HIPOTECA_COMPRA,
  PLAZOS_VENTA,
  SITUACIONES_VENTA,
} from "@/lib/leads/preguntas-venta";

interface FormState {
  nombre: string;
  email: string;
  telefono: string;
  tipoInmuebleVender: string;
  municipio: string;
  /** Texto libre cuando el municipio no está en la lista. */
  otroMunicipio: string;
  metrosVender: string;
  plazoVenta: string;
  situacionVenta: string;
  hipotecaCompra: string;
  mensaje: string;
  aceptaPrivacidad: boolean;
}

const OTRO = "__otro__";

const INICIAL: FormState = {
  nombre: "",
  email: "",
  telefono: "",
  tipoInmuebleVender: "",
  municipio: "",
  otroMunicipio: "",
  metrosVender: "",
  plazoVenta: "",
  situacionVenta: "",
  hipotecaCompra: "",
  mensaje: "",
  aceptaPrivacidad: false,
};

/** El rango solo tiene sentido para viviendas (las referencias son de vivienda). */
const TIPOS_CON_RANGO = new Set(["piso", "chalet"]);

const eur = new Intl.NumberFormat("es-ES", {
  style: "currency",
  currency: "EUR",
  maximumFractionDigits: 0,
  useGrouping: "always",
});

const campo =
  "w-full rounded-lg border border-black/10 bg-white px-4 py-2.5 font-body text-sm outline-none focus:border-navy";

interface ValoracionFormProps {
  /** Rellena el municipio (p. ej. en /vender-piso/coslada). Se puede cambiar. */
  municipioInicial?: string;
  /** Rellena la situación (p. ej. "herencia" en la guía de piso heredado). */
  situacionInicial?: string;
  /** Número de WhatsApp (solo dígitos) para ofrecerlo como alternativa. */
  whatsapp?: string;
}

function estadoInicial(municipioInicial?: string, situacionInicial?: string): FormState {
  const base = { ...INICIAL, situacionVenta: situacionInicial ?? "" };
  if (!municipioInicial) return base;
  const ref = precioReferencia(municipioInicial);
  return ref
    ? { ...base, municipio: ref.nombre }
    : { ...base, municipio: OTRO, otroMunicipio: municipioInicial };
}

export function ValoracionForm({
  municipioInicial,
  situacionInicial,
  whatsapp,
}: ValoracionFormProps = {}) {
  const [form, setForm] = useState<FormState>(() =>
    estadoInicial(municipioInicial, situacionInicial),
  );
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [ok, setOk] = useState(false);

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  const zonas = useMemo(() => {
    const m = new Map<string, typeof PRECIOS_REFERENCIA>();
    for (const p of PRECIOS_REFERENCIA) m.set(p.zona, [...(m.get(p.zona) ?? []), p]);
    return [...m.entries()].map(([zona, lista]) => [
      zona,
      [...lista].sort((a, b) => a.nombre.localeCompare(b.nombre, "es")),
    ] as const);
  }, []);

  const municipioFinal = form.municipio === OTRO ? form.otroMunicipio.trim() : form.municipio;
  const metros = Number(form.metrosVender);
  const ref = form.municipio !== OTRO ? precioReferencia(form.municipio) : undefined;
  const rango =
    ref && metros >= 20 && metros <= 2000 && TIPOS_CON_RANGO.has(form.tipoInmuebleVender)
      ? rangoOrientativo(ref.m2, metros)
      : null;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (!municipioFinal) {
      setError("Indica en qué municipio está la vivienda.");
      return;
    }
    if (!form.aceptaPrivacidad) {
      setError("Debes aceptar la política de privacidad para continuar.");
      return;
    }

    setSubmitting(true);
    try {
      await crearLead({
        tipo: "valoracion_casa",
        nombre: form.nombre,
        email: form.email,
        telefono: form.telefono,
        tipoInmuebleVender: form.tipoInmuebleVender || null,
        municipio: municipioFinal || null,
        metrosVender: form.metrosVender ? Number(form.metrosVender) : null,
        mensaje: form.mensaje || null,
        plazoVenta: form.plazoVenta || null,
        situacionVenta: form.situacionVenta || null,
        hipotecaCompra:
          form.situacionVenta === "comprar-otra" ? form.hipotecaCompra || null : null,
        estimacion:
          rango && ref
            ? { min: rango.min, max: rango.max, m2Referencia: ref.m2, fuente: ref.fuente }
            : null,
        origen: obtenerOrigenDelBrowser("/vender"),
      });
      setOk(true);
      setForm(estadoInicial(municipioInicial, situacionInicial));
    } catch (err) {
      if (err instanceof FirebaseError) {
        setError(`No se pudo enviar el formulario (${err.code}).`);
      } else {
        setError("No se pudo enviar el formulario. Inténtalo más tarde.");
      }
    } finally {
      setSubmitting(false);
    }
  }

  if (ok) {
    return (
      <aside className="rounded-2xl bg-white p-8 text-dark shadow-2xl">
        <div className="text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-gold/20 text-3xl text-gold">
            ✓
          </div>
          <h2 className="mt-5 font-display text-2xl font-semibold text-navy">
            ¡Gracias!
          </h2>
          <p className="mt-3 font-body text-sm text-gray-text">
            Hemos recibido tu solicitud. Un agente te contactará en menos de 24
            horas para preparar la valoración exacta de tu vivienda.
          </p>
          <button
            onClick={() => setOk(false)}
            className="mt-6 font-body text-sm font-medium text-navy underline-offset-4 hover:underline"
          >
            Enviar otra solicitud
          </button>
        </div>
      </aside>
    );
  }

  return (
    <aside className="rounded-2xl bg-white p-6 text-dark shadow-2xl sm:p-8">
      <p className="font-body text-xs uppercase tracking-[0.3em] text-gold">
        Valoración gratis
      </p>
      <h2 className="mt-2 font-display text-2xl font-semibold text-navy">
        ¿Cuánto vale tu vivienda?
      </h2>

      <form onSubmit={handleSubmit} className="mt-5">
        {/* PASO 1: la vivienda */}
        <p className="font-body text-xs font-semibold uppercase tracking-widest text-navy">
          1 · Tu vivienda
        </p>
        <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <select
            required
            value={form.tipoInmuebleVender}
            onChange={(e) => update("tipoInmuebleVender", e.target.value)}
            className={campo}
          >
            <option value="">Tipo de inmueble *</option>
            <option value="piso">Piso</option>
            <option value="chalet">Casa o chalet</option>
            <option value="local">Local</option>
            <option value="garaje">Garaje</option>
          </select>
          <input
            type="number"
            min={1}
            required
            inputMode="numeric"
            placeholder="m² aproximados *"
            value={form.metrosVender}
            onChange={(e) => update("metrosVender", e.target.value)}
            className={campo}
          />
          <select
            required
            value={form.municipio}
            onChange={(e) => update("municipio", e.target.value)}
            className={`${campo} sm:col-span-2`}
          >
            <option value="">Municipio *</option>
            {zonas.map(([zona, lista]) => (
              <optgroup key={zona} label={zona}>
                {lista.map((p) => (
                  <option key={p.slug} value={p.nombre}>
                    {p.nombre}
                  </option>
                ))}
              </optgroup>
            ))}
            <option value={OTRO}>Otro municipio</option>
          </select>
          {form.municipio === OTRO && (
            <input
              type="text"
              required
              placeholder="Escribe tu municipio *"
              value={form.otroMunicipio}
              onChange={(e) => update("otroMunicipio", e.target.value)}
              className={`${campo} sm:col-span-2`}
            />
          )}
        </div>

        {/* RANGO ORIENTATIVO */}
        {rango && ref && (
          <div className="mt-4 rounded-xl bg-navy p-4 text-white">
            <p className="font-body text-[11px] uppercase tracking-widest text-gold">
              Precio orientativo
            </p>
            <p className="mt-1 font-display text-2xl font-semibold">
              {eur.format(rango.min)} – {eur.format(rango.max)}
            </p>
            <p className="mt-2 font-body text-[11px] leading-relaxed text-white/70">
              Calculado con {ref.m2.toLocaleString("es-ES")} €/m² de referencia en{" "}
              {ref.nombre} ({ref.fuente}). Es solo una media de la zona: planta,
              estado, reformas, orientación o extras pueden moverlo mucho.{" "}
              <strong className="text-white">
                Nuestros agentes te darán una valoración mucho más precisa
              </strong>{" "}
              tras ver tu vivienda y compararla con ventas reales cercanas.
            </p>
          </div>
        )}
        {ref === undefined && form.municipio === OTRO && (
          <p className="mt-3 font-body text-xs text-gray-text">
            No tenemos datos de referencia de ese municipio; te haremos la
            valoración directamente.
          </p>
        )}
        {ref && form.tipoInmuebleVender && !TIPOS_CON_RANGO.has(form.tipoInmuebleVender) && (
          <p className="mt-3 font-body text-xs text-gray-text">
            Para locales y garajes no damos rango automático: depende mucho de
            la ubicación concreta. Te lo valoramos nosotros.
          </p>
        )}

        {/* PLAZO Y SITUACIÓN: ayudan a preparar la llamada */}
        <div className="mt-3 grid grid-cols-1 gap-3">
          <select
            required
            value={form.plazoVenta}
            onChange={(e) => update("plazoVenta", e.target.value)}
            className={campo}
            aria-label="Cuándo quieres vender"
          >
            <option value="">¿Cuándo quieres vender? *</option>
            {PLAZOS_VENTA.map((o) => (
              <option key={o.valor} value={o.valor}>
                {o.texto}
              </option>
            ))}
          </select>
          <select
            value={form.situacionVenta}
            onChange={(e) => update("situacionVenta", e.target.value)}
            className={campo}
            aria-label="Tu situación"
          >
            <option value="">Tu situación (opcional)</option>
            {SITUACIONES_VENTA.map((o) => (
              <option key={o.valor} value={o.valor}>
                {o.texto}
              </option>
            ))}
          </select>
          {form.situacionVenta === "comprar-otra" && (
            <select
              value={form.hipotecaCompra}
              onChange={(e) => update("hipotecaCompra", e.target.value)}
              className={campo}
              aria-label="Hipoteca para la siguiente compra"
            >
              <option value="">¿Necesitarás hipoteca para comprar? (opcional)</option>
              {HIPOTECA_COMPRA.map((o) => (
                <option key={o.valor} value={o.valor}>
                  {o.texto}
                </option>
              ))}
            </select>
          )}
        </div>

        {/* PASO 2: contacto */}
        <p className="mt-6 font-body text-xs font-semibold uppercase tracking-widest text-navy">
          2 · Recibe la valoración exacta de un agente
        </p>
        <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <input
            type="text"
            placeholder="Nombre y apellidos *"
            required
            value={form.nombre}
            onChange={(e) => update("nombre", e.target.value)}
            className={`${campo} sm:col-span-2`}
          />
          <input
            type="email"
            placeholder="Email *"
            required
            value={form.email}
            onChange={(e) => update("email", e.target.value)}
            className={campo}
          />
          <input
            type="tel"
            placeholder="Teléfono *"
            required
            value={form.telefono}
            onChange={(e) => update("telefono", e.target.value)}
            className={campo}
          />
          <textarea
            rows={2}
            placeholder="Cuéntanos algo más: planta, estado, reformas… (opcional)"
            value={form.mensaje}
            onChange={(e) => update("mensaje", e.target.value)}
            className={`${campo} sm:col-span-2`}
          />
          <label className="flex items-start gap-2 font-body text-xs text-gray-text sm:col-span-2">
            <input
              type="checkbox"
              required
              checked={form.aceptaPrivacidad}
              onChange={(e) => update("aceptaPrivacidad", e.target.checked)}
              className="mt-0.5 accent-gold"
            />
            He leído y acepto la{" "}
            <Link href="/privacidad" className="underline">
              política de privacidad
            </Link>
          </label>

          {error && (
            <p className="rounded-lg bg-red-50 px-3 py-2 font-body text-sm text-red-700 sm:col-span-2">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="rounded-full bg-navy px-6 py-3 font-body text-sm font-medium text-white transition-colors hover:bg-navy-medium disabled:cursor-not-allowed disabled:opacity-60 sm:col-span-2"
          >
            {submitting ? "Enviando…" : "Quiero la valoración exacta"}
          </button>
          <p className="text-center font-body text-[11px] text-gray-text sm:col-span-2">
            Gratis y sin compromiso. Te contactamos en menos de 24 horas.
          </p>
          {whatsapp && (
            <a
              href={`https://wa.me/${whatsapp}?text=${encodeURIComponent(
                `Hola, quiero saber cuánto vale mi vivienda${municipioFinal ? ` en ${municipioFinal}` : ""}.`,
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-center font-body text-xs font-medium text-navy underline underline-offset-2 hover:text-gold sm:col-span-2"
            >
              ¿Prefieres WhatsApp? Escríbenos directamente
            </a>
          )}
        </div>
      </form>
    </aside>
  );
}
