import type { Guia } from "./tipos";

/** Verificado 2026-11-26: LIRPF arts. 6.4, 35, 36; RISD arts. 67-68;
 * DLeg 1/2010 Madrid arts. 21.4 y 25.1; Ley 8/2013 CLM arts. 17 y 18.3;
 * LISD art. 20.2.c; TRLRHL arts. 106, 108.4 y 110; Ley Hipotecaria art. 20;
 * Código Civil arts. 400, 404, 1005, 1051 y 1062. */
export const venderPisoHeredado: Guia = {
  slug: "vender-piso-heredado",
  titulo: "Vender un piso heredado",
  resumen:
    "Qué hay que hacer antes de vender, qué impuestos se pagan (Sucesiones, plusvalía e IRPF) y qué pasa si los hermanos no se ponen de acuerdo.",
  seoTitulo: "Vender un piso heredado: pasos e impuestos en 2026",
  seoDescripcion:
    "Cómo vender un piso heredado en Madrid o Guadalajara: aceptar la herencia, Impuesto de Sucesiones, plusvalía municipal, IRPF al vender y qué hacer si un heredero no quiere vender.",
  publicado: true,
  revisado: "2026-11-26",
  respuestaDirecta:
    "Para vender un piso heredado primero hay que aceptar la herencia, pagar el Impuesto de Sucesiones y la plusvalía municipal en seis meses e inscribir el piso a nombre de los herederos. Al venderlo, solo se paga IRPF por la diferencia entre el precio de venta y el valor que se declaró en la herencia. En Madrid y Castilla-La Mancha, hijos, cónyuge y padres tienen bonificaciones muy altas en Sucesiones, pero algunas se pierden si vendes demasiado pronto.",
  secciones: [
    {
      titulo: "Los pasos antes de poder vender",
      pasos: true,
      lista: [
        "Aceptar la herencia ante notario, con el reparto de los bienes entre los herederos.",
        "Presentar el Impuesto de Sucesiones en seis meses desde el fallecimiento (se pueden pedir otros seis en los cinco primeros meses).",
        "Presentar la plusvalía municipal en el mismo plazo de seis meses, ampliable a un año si se pide.",
        "Inscribir el piso en el Registro de la Propiedad a nombre de los herederos: sin ese paso, el comprador no podrá inscribir su compra.",
        "Poner el piso a la venta con todos los herederos de acuerdo, o con el que se lo haya adjudicado.",
      ],
    },
    {
      titulo: "Impuesto de Sucesiones: Madrid frente a Guadalajara",
      lista: [
        "Comunidad de Madrid: hijos, nietos, cónyuge y padres tienen una bonificación del 99 % de la cuota, si se declara en plazo.",
        "Castilla-La Mancha (Guadalajara): la bonificación depende de la base liquidable: 100 % por debajo de 175.000 €, 95 % hasta 225.000 €, 90 % hasta 275.000 €, 85 % hasta 300.000 € y 80 % por encima.",
      ],
      aviso:
        "Ojo con vender pronto la vivienda habitual del fallecido: además de la bonificación, se aplica una reducción del 95 % sobre su valor que exige mantenerla 5 años en Madrid (hasta 123.000 € por heredero) y 10 años en Castilla-La Mancha (hasta 122.606,47 €). Si vendes antes, la pierdes. Haz los números antes de poner el piso a la venta.",
    },
    {
      titulo: "Plusvalía municipal",
      parrafos: [
        "La paga el heredero. Muchos ayuntamientos bonifican hasta un 95 % en herencias a hijos, cónyuge y padres, pero cada uno pone sus condiciones: en algunos hay que mantener la vivienda varios años y en otros no. En cada página de municipio te explicamos las de tu ayuntamiento.",
      ],
    },
    {
      titulo: "IRPF al vender el piso heredado",
      parrafos: [
        "La herencia en sí no paga IRPF, porque ya tributa en Sucesiones. Cuando vendes, tributa la ganancia: el precio de venta menos el valor que declaraste en Sucesiones (sin superar el de mercado), más los gastos e impuestos de la herencia y las mejoras, y descontando los gastos de la venta.",
        "Por eso declarar en la herencia un valor realista te ahorra IRPF después: si declaraste muy poco, la ganancia al vender será mayor.",
      ],
    },
    {
      titulo: "Si los herederos no se ponen de acuerdo",
      lista: [
        "Nadie está obligado a seguir en copropiedad: cualquier heredero puede pedir la división en cualquier momento.",
        "Si el piso no se puede dividir y no hay acuerdo para que se lo quede uno pagando a los demás, se vende y se reparte el dinero.",
        "En una herencia, un solo heredero puede pedir que se venda en pública subasta con licitadores de fuera.",
        "Si un heredero no acepta ni rechaza la herencia, cualquier interesado puede, a través del notario, darle 30 días: si no contesta, se entiende que acepta.",
      ],
      aviso:
        "Una venta de mutuo acuerdo casi siempre consigue mejor precio que una subasta. Mediar entre hermanos para fijar un precio justo es parte de nuestro trabajo.",
    },
  ],
  faqs: [
    {
      pregunta: "¿Qué impuestos se pagan al vender un piso heredado?",
      respuesta:
        "Antes de vender, el Impuesto de Sucesiones y la plusvalía municipal de la herencia. Al vender, el IRPF por la ganancia frente al valor declarado en la herencia y, si ha pasado tiempo, puede haber otra plusvalía municipal por la venta.",
    },
    {
      pregunta: "¿Puedo vender el piso heredado si mi hermano no quiere?",
      respuesta:
        "Nadie está obligado a seguir en copropiedad. Si no hay acuerdo, cualquier heredero puede pedir la división; si el piso no se puede dividir, se vende y se reparte el dinero, incluso en subasta.",
    },
    {
      pregunta: "¿Pierdo alguna bonificación si vendo pronto el piso heredado?",
      respuesta:
        "Puedes perder la reducción del 95 % por vivienda habitual del fallecido en Sucesiones (5 años en Madrid, 10 en Castilla-La Mancha) y, según el ayuntamiento, la bonificación de la plusvalía municipal.",
    },
  ],
  fuentes: [
    { nombre: "Ley del IRPF (arts. 6, 35 y 36)", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2006-20764#a36" },
    { nombre: "Reglamento del Impuesto sobre Sucesiones (arts. 67 y 68): plazos", url: "https://www.boe.es/buscar/act.php?id=BOE-A-1991-27678#a6-9" },
    { nombre: "Comunidad de Madrid, DLeg 1/2010 (arts. 21 y 25)", url: "https://www.boe.es/buscar/act.php?id=BOCM-m-2010-90068#a25" },
    { nombre: "Castilla-La Mancha, Ley 8/2013 (arts. 17 y 18)", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2014-1368#a17" },
    { nombre: "Ley del Impuesto sobre Sucesiones (art. 20): reducción por vivienda habitual", url: "https://www.boe.es/buscar/act.php?id=BOE-A-1987-28141#a20" },
    { nombre: "Ley de Haciendas Locales (arts. 106, 108 y 110): plusvalía", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2004-4214#a108" },
    { nombre: "Código Civil (arts. 400, 404, 1005, 1051 y 1062)", url: "https://www.boe.es/buscar/act.php?id=BOE-A-1889-4763#art1051" },
    { nombre: "Ley Hipotecaria (art. 20)", url: "https://www.boe.es/buscar/act.php?id=BOE-A-1946-2453#a20" },
  ],
  relacionadas: ["vender-piso-proindiviso-herederos", "valor-referencia-catastro", "impuestos-vender-piso-irpf", "vender-casa-padres-mayores"],
  enlazarCalculadora: true,
};
