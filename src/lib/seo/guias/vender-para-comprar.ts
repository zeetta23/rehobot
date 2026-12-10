import type { Guia } from "./tipos";

/** Verificado 2026-11-26: LIRPF arts. 33.4.b y 38.1/38.3, RIRPF arts. 41,
 * 41 bis (modificado por DF 3ª RDL 29/2026, vigente desde 8-10-2026) y 42,
 * AEAT Manual Renta 2025 (p. 953). */
export const venderParaComprar: Guia = {
  slug: "vender-para-comprar-otra-vivienda",
  titulo: "Vender tu casa para comprar otra",
  resumen:
    "Si reinviertes en tu nueva vivienda habitual, no pagas IRPF por la ganancia. Plazos, cuentas con hipoteca y qué hacer primero: vender o comprar.",
  seoTitulo: "Vender tu casa para comprar otra: reinversión y plazos",
  seoDescripcion:
    "Cómo vender tu vivienda habitual para comprar otra sin pagar IRPF por la ganancia: exención por reinversión, plazo de 2 años, qué pasa con la hipoteca y exención para mayores de 65.",
  publicado: true,
  revisado: "2026-11-26",
  respuestaDirecta:
    "Si vendes tu vivienda habitual y reinviertes lo obtenido en otra vivienda habitual en los dos años anteriores o posteriores a la venta, la ganancia no tributa en el IRPF. Si reinviertes solo una parte, la exención es proporcional. Si tienes más de 65 años, la ganancia por vender tu vivienda habitual está exenta aunque no compres otra.",
  secciones: [
    {
      titulo: "La exención por reinversión, en claro",
      lista: [
        "Tiene que ser tu vivienda habitual: la que lo era en la fecha de venta o en cualquier momento de los dos años anteriores.",
        "Reinviertes en tu nueva vivienda habitual dentro de los dos años siguientes a la venta, o cuentas lo que pagaste por una vivienda comprada en los dos años anteriores.",
        "Si reinviertes todo lo obtenido, toda la ganancia queda exenta; si reinviertes una parte, la exención es proporcional.",
        "Si no reinviertes el mismo año, indícalo en la declaración de la renta. Si al final no lo haces, tendrás que presentar una complementaria con intereses.",
      ],
    },
    {
      titulo: "Si tenías hipoteca en la casa que vendes",
      parrafos: [
        "Lo que cuenta como «importe obtenido» es el precio de venta menos lo que quedaba por pagar de la hipoteca. Hacienda aclara que usar parte del dinero para cancelar ese préstamo no convierte la reinversión en parcial.",
      ],
      aviso:
        "Ejemplo: vendes por 250.000 € y cancelas 90.000 € de hipoteca. Para la exención total tienes que reinvertir 160.000 € en tu nueva vivienda habitual, no los 250.000 €.",
    },
    {
      titulo: "Qué cuenta como vivienda habitual",
      parrafos: [
        "La regla general es haber vivido en ella al menos tres años de forma continuada. Cuenta antes si hay fallecimiento o un cambio de domicilio obligado: matrimonio, separación, traslado o cambio de trabajo y situaciones parecidas. La nueva vivienda hay que habitarla en los 12 meses siguientes a comprarla.",
        "Novedad de octubre de 2026: si tienes más de 65 años o una dependencia severa o gran dependencia y te mudaste a una residencia o a casa de un familiar, tu antigua casa sigue contando como vivienda habitual al venderla.",
      ],
    },
    {
      titulo: "Si tienes más de 65 años",
      lista: [
        "La ganancia por vender tu vivienda habitual está exenta del IRPF aunque no compres otra.",
        "Además, la ganancia por vender cualquier otro bien está exenta si en seis meses destinas el dinero a una renta vitalicia asegurada a tu favor, hasta 240.000 €.",
      ],
    },
    {
      titulo: "¿Vender primero o comprar primero?",
      parrafos: [
        "Vender primero te da seguridad sobre el dinero disponible, pero puedes necesitar una vivienda temporal. Comprar primero te permite mudarte sin prisas, pero necesitas financiar las dos operaciones a la vez. En los dos casos tienes margen fiscal: la reinversión vale dos años antes o dos años después de la venta.",
        "Nuestro consejo: fija el precio de venta con datos reales antes de comprometerte a comprar, para saber con qué dinero cuentas.",
      ],
    },
  ],
  faqs: [
    {
      pregunta: "¿Tengo que pagar a Hacienda si vendo mi casa y compro otra?",
      respuesta:
        "No, si reinviertes en tu nueva vivienda habitual todo lo obtenido en los dos años anteriores o posteriores a la venta. Si reinviertes menos, solo queda exenta la parte proporcional.",
    },
    {
      pregunta: "¿Cuánto tengo que reinvertir si tenía hipoteca?",
      respuesta:
        "El precio de venta menos lo que quedaba por pagar de la hipoteca que cancelas con la venta.",
    },
    {
      pregunta: "Tengo más de 65 años, ¿pago IRPF si vendo mi casa?",
      respuesta:
        "No, si es tu vivienda habitual. Y desde octubre de 2026, también si dejaste de vivir en ella para irte a una residencia o con un familiar por tu edad o dependencia.",
    },
  ],
  fuentes: [
    { nombre: "Ley del IRPF (arts. 33.4.b y 38)", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2006-20764#a38" },
    { nombre: "Reglamento del IRPF (arts. 41, 41 bis y 42)", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2007-6820#a41" },
    { nombre: "Real Decreto-ley 29/2026 (cambio en vivienda habitual de mayores)", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2026-20823" },
    { nombre: "Agencia Tributaria: Manual práctico de Renta 2025", url: "https://sede.agenciatributaria.gob.es/static_files/Sede/Biblioteca/Manual/Practicos/IRPF/IRPF-2025/ManualRenta2025Parte1_es_es.pdf" },
  ],
  relacionadas: ["exencion-reinversion-vivienda-habitual", "impuestos-vender-piso-irpf", "vender-piso-con-hipoteca", "vender-casa-padres-mayores"],
  enlazarCalculadora: true,
};
