import Link from "next/link";
import { obtenerConfiguracion } from "@/lib/firestore/configuracion";

/**
 * Lo que un propietario quiere saber antes de dejar sus datos: quién le
 * atiende, qué pasa después, a qué se compromete y qué se hace con sus datos.
 * Sin razón social ni CIF (decisión de Anderson).
 */
export async function BloqueConfianza({ fondo = "blanco" }: { fondo?: "blanco" | "crema" }) {
  const { empresa } = await obtenerConfiguracion();
  const telefono = empresa.telefono || "+34 643 08 99 84";

  const puntos = [
    {
      titulo: "Quién te atiende",
      texto: `Anderson Valente, fundador de Rehobot. Hablas siempre con la misma persona, con teléfono directo: ${telefono}. Nada de centralitas.`,
    },
    {
      titulo: "Qué pasa cuando nos escribes",
      texto:
        "Te llamamos en menos de 24 horas, te preguntamos por la vivienda y, si quieres, quedamos para verla y explicarte cómo la venderíamos.",
    },
    {
      titulo: "A qué te comprometes",
      texto:
        "A nada. Pedir una valoración o una opinión no te obliga a poner la vivienda a la venta con nosotros.",
    },
    {
      titulo: "Cuándo pagas",
      texto:
        "Los honorarios se pactan por escrito antes de empezar y solo se cobran si la vivienda se vende.",
    },
    {
      titulo: "Qué hacemos con tus datos",
      texto:
        "Solo los usamos para atender tu solicitud. No los cedemos a terceros y puedes pedir que los borremos cuando quieras.",
    },
  ];

  return (
    <section className={fondo === "crema" ? "bg-cream" : "bg-white"}>
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <p className="font-body text-xs uppercase tracking-[0.3em] text-gold">
          Antes de escribirnos
        </p>
        <h2 className="mt-3 font-display text-2xl font-semibold text-navy sm:text-3xl">
          Quién te atiende y qué pasa después
        </h2>
        <dl className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {puntos.map((p) => (
            <div key={p.titulo} className="border-t-2 border-gold pt-4">
              <dt className="font-body text-sm font-semibold text-navy">{p.titulo}</dt>
              <dd className="mt-2 font-body text-sm leading-relaxed text-dark">{p.texto}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-6 font-body text-xs text-gray-text">
          Más detalle en nuestra{" "}
          <Link href="/privacidad" className="underline underline-offset-2 hover:text-navy">
            política de privacidad
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
