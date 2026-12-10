import type { Guia } from "./tipos";

/** Verificado 2026-12-10: LIRPF arts. 33.4.b, 38.1 y 38.3 (texto consolidado
 * BOE a 25-11-2026); RIRPF arts. 41 (apartados 1, 3, 4 y 5), 41 bis
 * (apartado 3 en la redacción de la DF 3ª.1 del RDL 29/2026, vigente desde
 * 8-10-2026; el RDL 26/2026 fue derogado por el Congreso) y 42;
 * AEAT Manual práctico Renta 2025, «Otros requisitos y condiciones para la
 * aplicación de la exención» (financiación ajena de la nueva vivienda,
 * plazo de fecha a fecha, epígrafe F2 y anexo C.2, complementaria con
 * intereses de demora, arras no son adquisición). */
export const exencionReinversionViviendaHabitual: Guia = {
  slug: "exencion-reinversion-vivienda-habitual",
  titulo: "Exención por reinversión al vender tu vivienda habitual",
  resumen:
    "Cuánto tiempo tienes para reinvertir, cómo se calcula si reinviertes solo una parte, qué pasa con la hipoteca y por qué la segunda vivienda no tiene esta exención.",
  seoTitulo: "Exención por reinversión en vivienda habitual (2026)",
  seoDescripcion:
    "Plazo de 2 años para reinvertir, reinversión parcial, hipoteca, cómo se declara y qué pasa si no reinviertes. La segunda vivienda no tiene exención.",
  publicado: true,
  revisado: "2026-12-10",
  respuestaDirecta:
    "Si vendes tu vivienda habitual y destinas lo obtenido a comprar otra vivienda habitual, la ganancia no paga IRPF. Tienes dos años desde la venta para reinvertir, y también cuenta una vivienda que hayas comprado en los dos años anteriores. Si reinviertes solo una parte, la exención es proporcional. La venta de una segunda vivienda no tiene esta exención.",
  secciones: [
    {
      titulo: "Requisitos, uno a uno",
      lista: [
        "La vivienda que vendes tiene que ser tu vivienda habitual: en la fecha de venta o en algún momento de los dos años anteriores.",
        "Como regla general, es habitual si has vivido en ella al menos tres años seguidos. Cuenta antes si te mudas por causas que lo obligan: matrimonio, separación, traslado o cambio de trabajo, primer empleo u otras parecidas.",
        "Lo que compras también tiene que ser tu nueva vivienda habitual, y tienes que vivir en ella en los 12 meses siguientes a la compra.",
        "Plazo: dos años desde la venta, contados de fecha a fecha. Puedes reinvertir de una vez o en varios pagos dentro de ese plazo.",
        "También vale al revés: si compraste la nueva vivienda en los dos años anteriores a la venta, lo que obtengas de la venta puede destinarse a pagarla.",
        "Rehabilitar la nueva vivienda también cuenta como reinversión, si las obras cumplen los requisitos del reglamento.",
      ],
      aviso:
        "Firmar unas arras no es comprar. Para Hacienda, la compra se produce con la entrega de la vivienda, que normalmente es la firma de la escritura. Si el plazo de dos años está a punto de vencer, no basta con haber firmado arras.",
    },
    {
      titulo: "Si reinviertes solo una parte",
      parrafos: [
        "Lo que tienes que reinvertir es el importe total obtenido en la venta, no solo la ganancia. Si reinviertes menos, solo queda exenta la parte de la ganancia proporcional a lo que reinviertes.",
        "Si la vivienda que vendes tenía hipoteca, el importe obtenido es el precio de venta menos lo que quedaba por pagar del préstamo. Usar el dinero para cancelar esa hipoteca no hace que la reinversión sea parcial.",
      ],
      aviso:
        "Ejemplo: vendes por 250.000 € y cancelas 50.000 € de hipoteca. El importe obtenido es 200.000 €. Tu ganancia es de 80.000 €. Si la nueva vivienda cuesta 150.000 €, reinviertes el 75 % (150.000 de 200.000): quedan exentos 60.000 € y tributan 20.000 €.",
    },
    {
      titulo: "¿Y si la nueva casa la pago con hipoteca?",
      parrafos: [
        "No pasa nada. Hacienda no exige que reinviertas exactamente el mismo dinero de la venta. Cuenta el precio de compra completo de la nueva vivienda, tanto si lo pagas con tus ahorros como si lo financias con un préstamo o te subrogas en la hipoteca del vendedor.",
        "Ojo si compraste tu vivienda antes de 2013 y sigues aplicando la antigua deducción por vivienda: Hacienda no permite aplicar la deducción y la exención por reinversión sobre las mismas cantidades. Hay que elegir.",
      ],
    },
    {
      titulo: "Cómo se declara y qué pasa si no reinviertes a tiempo",
      pasos: true,
      lista: [
        "Declara la venta en la renta del año en que vendes, en el apartado de ganancias por transmisión de inmuebles (apartado F2).",
        "Si reinviertes ese mismo año, o ya habías comprado en los dos años anteriores, aplicas la exención directamente.",
        "Si vas a reinvertir en los años siguientes, indica en esa declaración tu intención de reinvertir (anexo C.2).",
        "Si al final no reinviertes, o reinviertes menos, presenta una declaración complementaria del año de la venta con la parte que no queda exenta, más intereses de demora.",
        "El plazo para esa complementaria acaba cuando termina la campaña de la renta del año en que incumples (por ejemplo, el año en que vencen los dos años).",
      ],
    },
    {
      titulo: "Segunda vivienda y mayores de 65 años",
      lista: [
        "La segunda vivienda, el piso alquilado o la casa del pueblo no tienen exención por reinversión. Aunque compres otra vivienda con el dinero, la ganancia tributa en el IRPF.",
        "Si tienes más de 65 años (o una dependencia severa o gran dependencia) y vendes tu vivienda habitual, la ganancia está exenta aunque no compres nada. No necesitas reinvertir.",
        "Desde el 8 de octubre de 2026, si te mudaste a una residencia o a casa de un familiar por tu edad o dependencia, tu antigua casa sigue contando como vivienda habitual al venderla.",
        "Con más de 65 años, la ganancia de vender otros inmuebles (también una segunda vivienda) queda exenta si en seis meses destinas el dinero a una renta vitalicia asegurada a tu favor, con un máximo de 240.000 €.",
      ],
    },
  ],
  faqs: [
    {
      pregunta: "¿Cuánto tiempo tienes para reinvertir la venta de una vivienda?",
      respuesta:
        "Dos años desde la fecha de venta, contados de fecha a fecha. También cuenta una vivienda habitual comprada en los dos años anteriores a la venta.",
    },
    {
      pregunta: "¿La venta de una segunda vivienda tiene exención por reinversión?",
      respuesta:
        "No. La exención por reinversión solo existe para la vivienda habitual. La única vía para una segunda vivienda es la renta vitalicia para mayores de 65 años, con un máximo de 240.000 €.",
    },
    {
      pregunta: "¿Tengo que reinvertir todo el precio o solo la ganancia?",
      respuesta:
        "Todo el importe obtenido, descontando la hipoteca pendiente que cancelas con la venta. Si reinviertes menos, la exención es proporcional.",
    },
    {
      pregunta: "¿Qué pasa si no compro la nueva casa en dos años?",
      respuesta:
        "Pierdes la exención de la parte no reinvertida. Tienes que presentar una complementaria de la renta del año de la venta, con intereses de demora.",
    },
    {
      pregunta: "¿Puedo pagar la nueva vivienda con hipoteca y aplicar la exención?",
      respuesta:
        "Sí. Cuenta el precio de la nueva vivienda aunque lo financies con un préstamo. No hace falta usar el mismo dinero de la venta.",
    },
  ],
  fuentes: [
    { nombre: "Ley del IRPF (art. 38): reinversión en vivienda habitual y rentas vitalicias", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2006-20764#a38" },
    { nombre: "Ley del IRPF (art. 33.4.b): exención para mayores de 65 años", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2006-20764#a33" },
    { nombre: "Reglamento del IRPF (art. 41): requisitos de la reinversión", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2007-6820#a41" },
    { nombre: "Reglamento del IRPF (art. 41 bis): concepto de vivienda habitual", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2007-6820#a41bis" },
    { nombre: "Reglamento del IRPF (art. 42): renta vitalicia", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2007-6820#a42" },
    { nombre: "Real Decreto-ley 29/2026 (DF 3ª): vivienda habitual de mayores", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2026-20823" },
    { nombre: "Agencia Tributaria: requisitos de la exención por reinversión (Manual Renta 2025)", url: "https://sede.agenciatributaria.gob.es/Sede/ayuda/manuales-videos-folletos/manuales-practicos/irpf-2025/c11-ganancias-perdidas-patrimoniales/ganancias-excluidas-gravamen-supuestos-reinversion/transmision-vivienda-habitual-reinversion-importe/requisitos-condiciones-aplicacion-exencion/otros-requisitos-condiciones-aplicacion-exencion.html" },
  ],
  relacionadas: ["vender-para-comprar-otra-vivienda", "impuestos-vender-piso-irpf", "vender-piso-con-hipoteca", "vender-casa-padres-mayores"],
  enlazarCalculadora: true,
};
