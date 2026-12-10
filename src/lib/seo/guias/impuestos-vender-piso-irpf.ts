import type { Guia } from "./tipos";

/** Verificado 2026-12-10: LIRPF arts. 33.4.b, 35.1 y 35.2, 36, 38, 46,
 * 66.1 y 76 (escala del ahorro 19-21-23-27-30 %, redacción de la Ley 7/2024,
 * efectos desde 1-1-2025, sin cambios en 2026) y DT 9ª (abatimiento: 11,11 %
 * por año que exceda de dos hasta 31-12-1996, solo la parte generada hasta
 * 19-1-2006, límite acumulado de 400.000 € de valor de transmisión desde
 * 1-1-2015); TRLRHL arts. 104.5, 106, 107 y 110.2.a; AEAT Manual práctico
 * Renta 2025 (reglas generales de cálculo y ejemplo 1: el IIVTNU pagado por
 * el vendedor resta del valor de transmisión). */
export const impuestosVenderPisoIrpf: Guia = {
  slug: "impuestos-vender-piso-irpf",
  titulo: "Qué impuestos pagas al vender un piso (IRPF y plusvalía)",
  resumen:
    "Cómo se calcula la ganancia, cuánto pagas de IRPF con la escala de 2026, los coeficientes de abatimiento si compraste antes de 1995 y la plusvalía municipal.",
  seoTitulo: "Impuestos al vender un piso: IRPF y plusvalía en 2026",
  seoDescripcion:
    "Qué pagas al vender un piso: IRPF por la ganancia (del 19 % al 30 %), plusvalía municipal, abatimiento si compraste antes de 1995 y cuándo estás exento.",
  publicado: true,
  revisado: "2026-12-10",
  respuestaDirecta:
    "Al vender un piso pagas dos impuestos: el IRPF por la ganancia y la plusvalía municipal al ayuntamiento. La ganancia es lo que recibes al vender, menos los gastos de la venta, menos lo que te costó comprarlo con sus gastos. En 2026 esa ganancia tributa entre el 19 % y el 30 %. No pagas IRPF si tienes más de 65 años y vendes tu vivienda habitual, o si reinviertes en una nueva vivienda habitual.",
  secciones: [
    {
      titulo: "Cómo se calcula la ganancia",
      parrafos: [
        "Ganancia = (precio de venta − gastos de la venta) − (precio de compra + gastos de la compra + mejoras).",
        "Gastos de la compra: el impuesto que pagaste (ITP o IVA y AJD), notaría, registro y gestoría. Gastos de la venta: por ejemplo, la comisión de la agencia y la plusvalía municipal que pagues. Las mejoras son obras que aumentan el valor de la vivienda, como una reforma integral; las reparaciones normales no cuentan. Los intereses de la hipoteca no se suman nunca.",
        "Si el piso ha estado alquilado, al valor de compra hay que restarle las amortizaciones que se dedujeron en la renta por el alquiler.",
      ],
      aviso:
        "Ejemplo: compraste en 2010 por 150.000 € y pagaste 15.000 € de impuestos y gastos. Lo vendes en 2026 por 240.000 € con 15.000 € de gastos (agencia y plusvalía). Ganancia: (240.000 − 15.000) − (150.000 + 15.000) = 60.000 €.",
    },
    {
      titulo: "Cuánto pagas de IRPF en 2026",
      enlaces: [
        { texto: "Calcula cuánto te queda limpio al vender", href: "/calculadoras/gastos-venta-vivienda" },
      ],
      parrafos: [
        "La ganancia va a la base del ahorro, separada de tu sueldo, y paga por tramos:",
      ],
      lista: [
        "Hasta 6.000 €: 19 %.",
        "De 6.000 a 50.000 €: 21 %.",
        "De 50.000 a 200.000 €: 23 %.",
        "De 200.000 a 300.000 €: 27 %.",
        "Más de 300.000 €: 30 %.",
      ],
      aviso:
        "Con la ganancia de 60.000 € del ejemplo: 6.000 × 19 % + 44.000 × 21 % + 10.000 × 23 % = 1.140 + 9.240 + 2.300 = 12.680 € de IRPF. Se paga en la declaración de la renta del año siguiente a la venta.",
    },
    {
      titulo: "Si compraste antes de 1995: coeficientes de abatimiento",
      parrafos: [
        "Si tienes el piso desde antes del 31 de diciembre de 1994, una parte de la ganancia se reduce. Solo se reduce la parte generada hasta el 19 de enero de 2006, que se calcula en proporción a los días.",
        "A esa parte se le quita un 11,11 % por cada año de antigüedad (contada hasta el 31 de diciembre de 1996 y redondeada hacia arriba) que pase de dos. Si lo compraste antes de 1987, esa parte queda prácticamente sin tributar.",
        "Hay un límite: solo se aplica mientras la suma de lo que has vendido con abatimiento desde 2015 (contando esta venta) no supere 400.000 €.",
      ],
      aviso:
        "Ejemplo orientativo: piso comprado el 1 de enero de 1990 y vendido en diciembre de 2026 con 200.000 € de ganancia. Un 43 % de los días son anteriores al 20 de enero de 2006: unos 87.000 €. La antigüedad hasta 1996 es de 7 años, 5 por encima de dos: se reduce un 55,55 %, unos 48.000 €. Tributan unos 152.000 € en vez de 200.000 €.",
    },
    {
      titulo: "Cuándo no pagas IRPF por vender",
      enlaces: [
        { texto: "Exención por reinversión en vivienda habitual", href: "/guias/exencion-reinversion-vivienda-habitual" },
        { texto: "Vender la casa de padres mayores de 65", href: "/guias/vender-casa-padres-mayores" },
      ],
      lista: [
        "Si tienes más de 65 años (o una dependencia severa o gran dependencia) y vendes tu vivienda habitual.",
        "Si vendes tu vivienda habitual y reinviertes lo obtenido en otra vivienda habitual en dos años. Si reinviertes una parte, la exención es proporcional. Te lo contamos en nuestra guía de la exención por reinversión.",
        "Si tienes más de 65 años y destinas el dinero de la venta de otro inmueble a una renta vitalicia en seis meses, hasta 240.000 €.",
        "Si vendes por menos de lo que te costó (sumando gastos): no hay ganancia y no pagas IRPF por esta venta.",
      ],
    },
    {
      titulo: "La plusvalía municipal",
      enlaces: [
        { texto: "Calculadora de plusvalía municipal de tu ayuntamiento", href: "/calculadoras/plusvalia-municipal" },
      ],
      parrafos: [
        "Es un impuesto del ayuntamiento sobre el aumento de valor del suelo. En una venta la paga el vendedor, en los 30 días hábiles siguientes a la firma.",
        "Se calcula con el valor catastral del suelo y un coeficiente según los años que has tenido el piso, o con la ganancia real del suelo si te sale menos. Si vendes sin ganancia, no se paga. Cada ayuntamiento fija su tipo y sus bonificaciones.",
        "Puedes calcularla con el tipo de tu ayuntamiento en nuestra calculadora de plusvalía municipal. Y para saber cuánto dinero te quedará limpio tras impuestos, hipoteca y gastos, usa la calculadora de gastos de venta de vivienda.",
      ],
      aviso:
        "Lo que pagues de plusvalía municipal cuenta como gasto de la venta en el IRPF: reduce tu ganancia.",
    },
  ],
  faqs: [
    {
      pregunta: "¿Qué impuestos se pagan al vender un piso?",
      respuesta:
        "El IRPF por la ganancia, en la declaración de la renta del año siguiente, y la plusvalía municipal al ayuntamiento en 30 días hábiles desde la firma.",
    },
    {
      pregunta: "¿Cuánto se paga a Hacienda por vender un piso en 2026?",
      respuesta:
        "Depende de la ganancia, no del precio. Tributa al 19 % los primeros 6.000 €, al 21 % hasta 50.000 €, al 23 % hasta 200.000 €, al 27 % hasta 300.000 € y al 30 % por encima.",
    },
    {
      pregunta: "¿Qué gastos puedo restar al vender un piso?",
      respuesta:
        "Los de la compra (impuestos, notaría, registro, gestoría), las mejoras y los de la venta (por ejemplo, agencia y plusvalía municipal). Los intereses de la hipoteca no.",
    },
    {
      pregunta: "¿Si vendo mi casa con más de 65 años pago impuestos?",
      respuesta:
        "No pagas IRPF si es tu vivienda habitual. La plusvalía municipal sí se paga, salvo que no haya ganancia o tu ayuntamiento tenga alguna bonificación.",
    },
  ],
  fuentes: [
    { nombre: "Ley del IRPF (art. 35): valor de adquisición y de transmisión", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2006-20764#a35" },
    { nombre: "Ley del IRPF (art. 66): escala estatal del ahorro", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2006-20764#a66" },
    { nombre: "Ley del IRPF (art. 76): escala autonómica del ahorro", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2006-20764#a76" },
    { nombre: "Ley del IRPF (disposición transitoria 9ª): coeficientes de abatimiento", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2006-20764#dtnovena" },
    { nombre: "Ley del IRPF (arts. 33.4.b y 38): exenciones", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2006-20764#a33" },
    { nombre: "Ley de Haciendas Locales (arts. 104, 106, 107 y 110): plusvalía municipal", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2004-4214#a107" },
    { nombre: "Agencia Tributaria: reglas generales de cálculo de la ganancia (Manual Renta 2025)", url: "https://sede.agenciatributaria.gob.es/Sede/ayuda/manuales-videos-folletos/manuales-practicos/irpf-2025/c11-ganancias-perdidas-patrimoniales/determinacion-importe-ganancias-perdidas-patrimon-generales/derivadas-transmisiones-onerosas-lucrativas/reglas-generales-calculo.html" },
  ],
  relacionadas: ["exencion-reinversion-vivienda-habitual", "valor-referencia-catastro", "vender-piso-heredado", "vender-casa-padres-mayores"],
  enlazarCalculadora: true,
};
