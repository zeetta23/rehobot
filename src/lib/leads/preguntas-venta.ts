/**
 * Preguntas de cualificación del valorador. Las comparten el formulario, el
 * servidor (que solo acepta estos valores) y el aviso por email y el panel.
 */

export const PLAZOS_VENTA = [
  { valor: "ya", texto: "Lo antes posible" },
  { valor: "6-meses", texto: "En los próximos 6 meses" },
  { valor: "mas-adelante", texto: "Más adelante" },
  { valor: "solo-precio", texto: "Solo quiero saber el precio" },
] as const;

export const SITUACIONES_VENTA = [
  { valor: "comprar-otra", texto: "Vendo para comprar otra vivienda" },
  { valor: "herencia", texto: "Es una herencia" },
  { valor: "divorcio", texto: "Separación o divorcio" },
  { valor: "alquilada", texto: "Está alquilada o es una inversión" },
  { valor: "traslado", texto: "Me mudo por trabajo o familia" },
  { valor: "otra", texto: "Otra situación" },
] as const;

/** Solo se pregunta si vende para comprar otra. */
export const HIPOTECA_COMPRA = [
  { valor: "necesita", texto: "Tendré que pedir hipoteca" },
  { valor: "aprobada", texto: "Ya tengo hipoteca aprobada" },
  { valor: "contado", texto: "No, pagaré al contado" },
  { valor: "no-sabe", texto: "Todavía no lo sé" },
] as const;

type Opcion = { readonly valor: string; readonly texto: string };

/** Devuelve el valor si está en la lista; si no, null. */
export function valorValido(lista: readonly Opcion[], v: unknown): string | null {
  return lista.find((o) => o.valor === v)?.valor ?? null;
}

/** Texto legible de un valor guardado (para el email y el panel). */
export function textoOpcion(lista: readonly Opcion[], v: string | null | undefined): string | null {
  if (!v) return null;
  return lista.find((o) => o.valor === v)?.texto ?? v;
}
