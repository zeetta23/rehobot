import { calcularPlusvalia } from "./calcular";
import { PLUSVALIA_MUNICIPIOS } from "./municipios";
import { todosLosMunicipios, type MunicipioSEO } from "@/lib/seo/municipios";

/**
 * Páginas /calculadoras/plusvalia-municipal/[municipio].
 *
 * Reparto de contenido para no competir con /vender-piso/[municipio]:
 * - Aquí va TODO lo del impuesto (tipo, coeficientes, herencias, plazos,
 *   ejemplo calculado, calculadora y las FAQ de plusvalía/herencias).
 * - En la página de vender solo queda un resumen y un enlace.
 */

/** Hay página de plusvalía si tenemos ordenanza confirmada y datos de cálculo. */
function tienePlusvalia(m: MunicipioSEO): boolean {
  return Boolean(m.plusvalia && PLUSVALIA_MUNICIPIOS[m.slug]);
}

/**
 * Las páginas de plusvalía se publican todas (fase 1), aunque la página de
 * vender del municipio siga en borrador: son datos de ordenanza, no texto
 * genérico, y no compiten con nada.
 */
export function municipiosConPlusvalia(): MunicipioSEO[] {
  return todosLosMunicipios().filter(tienePlusvalia);
}

export const municipiosPublicadosConPlusvalia = municipiosConPlusvalia;

export function obtenerMunicipioPlusvalia(slug: string): MunicipioSEO | undefined {
  return municipiosConPlusvalia().find((m) => m.slug === slug);
}

export function tienePaginaPlusvalia(slug: string): boolean {
  return Boolean(obtenerMunicipioPlusvalia(slug));
}

/** Nombres que Google confunde con otros municipios (visto en el research). */
const DESAMBIGUAR: Record<string, string> = {
  "pozuelo-del-rey": "Pozuelo del Rey (Madrid)",
  "valverde-de-alcala": "Valverde de Alcalá (Madrid)",
};

export function nombreParaTitulo(m: MunicipioSEO): string {
  return DESAMBIGUAR[m.slug] ?? m.nombre;
}

export function tituloPlusvalia(m: MunicipioSEO): string {
  const n = nombreParaTitulo(m);
  const largo = `Plusvalía municipal ${n} 2026: tipo y calculadora`;
  if (largo.length <= 60) return largo;
  const medio = `Plusvalía municipal ${n} 2026: calculadora`;
  return medio.length <= 60 ? medio : `Plusvalía municipal en ${n}`;
}

/** Preguntas que tratan de plusvalía o herencias (se mueven a la página de plusvalía). */
const RE_PLUSVALIA = /plusval|bonificaci|herenc|hered/i;

export function faqsPlusvalia(m: MunicipioSEO) {
  return m.faqs.filter((f) => RE_PLUSVALIA.test(f.pregunta));
}

export function faqsSinPlusvalia(m: MunicipioSEO) {
  return tienePlusvalia(m) ? m.faqs.filter((f) => !RE_PLUSVALIA.test(f.pregunta)) : m.faqs;
}

/** Tipo "30 %" o "30 % / 25 % / 18 % según los años". */
export function textoTipo(slug: string): string {
  const c = PLUSVALIA_MUNICIPIOS[slug];
  if (!c) return "";
  const f = (n: number) => n.toLocaleString("es-ES");
  if (typeof c.tipo === "number") return `${f(c.tipo)} %`;
  return c.tipo.map((t) => `${f(t.tipo)} %`).join(" / ") + " según los años de tenencia";
}

/** Fecha de las ventas del ejemplo: nuevos coeficientes del RDL 29/2026. */
export const FECHA_EJEMPLO = new Date(2026, 11, 1, 12);
export const SUELO_EJEMPLO = 40000;
export const ANIOS_EJEMPLO = [2, 5, 10, 15, 20] as const;

/**
 * Cuota por el método objetivo para un suelo de 40.000 € según los años de
 * tenencia, con el tipo y los coeficientes de ese ayuntamiento. Se usa una
 * ganancia real alta para que el ejemplo muestre el método objetivo.
 */
export function ejemploPlusvalia(slug: string) {
  const config = PLUSVALIA_MUNICIPIOS[slug];
  if (!config) return [];
  return ANIOS_EJEMPLO.map((anios) => {
    const compra = new Date(FECHA_EJEMPLO);
    compra.setFullYear(compra.getFullYear() - anios);
    const r = calcularPlusvalia(config, {
      fechaCompra: compra,
      fechaVenta: FECHA_EJEMPLO,
      precioCompra: 100000,
      precioVenta: 1000000,
      valorCatastralTotal: 100000,
      valorCatastralSuelo: SUELO_EJEMPLO,
    });
    return r.sujeto
      ? { anios, coeficiente: r.coeficiente, tipo: r.tipo, cuota: r.objetivo.cuota }
      : { anios, coeficiente: 0, tipo: 0, cuota: 0 };
  });
}
