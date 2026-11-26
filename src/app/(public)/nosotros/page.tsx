import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Quiénes somos",
  description:
    "Rehobot Real Estate, inmobiliaria del Corredor del Henares dirigida por Anderson Valente. Trato directo, transparencia y compromiso para vender o comprar tu casa.",
  alternates: { canonical: "/nosotros" },
};

const VALORES = [
  {
    titulo: "Cercanía",
    desc: "Conocemos a las familias y los barrios. No somos un call center, somos vecinos.",
  },
  {
    titulo: "Transparencia",
    desc: "Tasaciones reales, contratos claros y honorarios sin sorpresas. Tu dinero, tus reglas.",
  },
  {
    titulo: "Compromiso",
    desc: "No te dejamos solo después de la firma. Te seguimos acompañando.",
  },
];

// Solo personas reales. Cuando tengamos foto y trayectoria, se añaden aquí.
const EQUIPO = [
  {
    nombre: "Anderson Valente",
    iniciales: "AV",
    cargo: "Fundador",
    zona: "Corredor del Henares",
  },
];

export default function NosotrosPage() {
  return (
    <>
      {/* HERO */}
      <section className="bg-navy text-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:py-28">
          <p className="font-body text-xs uppercase tracking-[0.3em] text-gold">
            Nosotros
          </p>
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">
            Inmobiliaria de barrio,{" "}
            <span className="text-gold">profesionalidad de gran ciudad</span>
          </h1>
          <p className="mt-6 max-w-2xl font-body text-base text-white/70 sm:text-lg">
            Ayudamos a familias del Corredor del Henares a vender su casa, o a
            encontrar la siguiente, en las mejores condiciones posibles.
          </p>
        </div>
      </section>

      {/* HISTORIA */}
      <section className="mx-auto grid max-w-7xl grid-cols-1 gap-12 px-6 py-24 lg:grid-cols-2">
        <div>
          <p className="font-body text-xs uppercase tracking-[0.3em] text-gold">
            Nuestra historia
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold text-navy">
            Cómo empezamos
          </h2>
        </div>
        <div className="space-y-4 font-body text-base leading-relaxed text-dark">
          <p>
            Rehobot Real Estate es una inmobiliaria del Corredor del Henares
            fundada por Anderson Valente con una idea sencilla: ofrecer un
            servicio cercano, transparente y profesional, donde el cliente
            sea el centro y no un número.
          </p>
          <p>
            Trabajamos en Alcalá de Henares, Torrejón de Ardoz, Coslada, San
            Fernando de Henares y los municipios de alrededor. Hablas siempre
            con la misma persona, desde la primera visita hasta la firma.
          </p>
        </div>
      </section>

      {/* VALORES */}
      <section className="bg-cream">
        <div className="mx-auto max-w-7xl px-6 py-24">
          <p className="font-body text-xs uppercase tracking-[0.3em] text-gold">
            Nuestros valores
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold text-navy sm:text-4xl">
            En qué creemos
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {VALORES.map((v) => (
              <div
                key={v.titulo}
                className="rounded-2xl bg-white p-8 shadow-sm"
              >
                <span className="block h-1.5 w-10 rounded-full bg-gold" />
                <h3 className="mt-6 font-display text-2xl font-semibold text-navy">
                  {v.titulo}
                </h3>
                <p className="mt-3 font-body text-sm text-gray-text">
                  {v.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EQUIPO */}
      <section className="w-full mx-auto max-w-7xl px-6 py-24">
        <p className="font-body text-xs uppercase tracking-[0.3em] text-gold">
          Quién va a atenderte
        </p>
        <h2 className="mt-3 font-display text-3xl font-semibold text-navy sm:text-4xl">
          Trato directo con el fundador
        </h2>
        <div className="mt-10 grid max-w-sm grid-cols-1 gap-6">
          {EQUIPO.map((m) => (
            <article
              key={m.nombre}
              className="overflow-hidden rounded-2xl bg-white shadow-sm"
            >
              <div className="flex aspect-[4/3] items-center justify-center bg-gradient-to-br from-navy/10 to-gold/20">
                <span className="font-display text-5xl font-semibold text-navy/40">
                  {m.iniciales}
                </span>
              </div>
              <div className="p-6">
                <h3 className="font-display text-lg font-semibold text-navy">
                  {m.nombre}
                </h3>
                <p className="font-body text-sm text-gold">{m.cargo}</p>
                <p className="mt-3 font-body text-xs text-gray-text">
                  Zona: {m.zona}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
