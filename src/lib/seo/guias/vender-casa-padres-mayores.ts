import type { Guia } from "./tipos";

/** Verificado 2026-11-26: Ley 29/1987 ISD art. 26.a, TRLITPAJD art. 10.5.a,
 * LIRPF arts. 33.3.b, 33.4.b y 36, AEAT Manual Renta 2025 (pp. 130 y 851),
 * TRLRHL arts. 104.1 y 107.2.b, Código Civil arts. 256-259, 264 y 287,
 * DLeg 1/2010 Madrid art. 25.2.b (Ley 2/2025), Ley 8/2013 CLM arts. 17 bis y
 * 18.3, RIRPF art. 41 bis.3 (RDL 29/2026). */
export const venderCasaPadresMayores: Guia = {
  slug: "vender-casa-padres-mayores",
  titulo: "Vender la casa de tus padres mayores (y la nuda propiedad)",
  resumen:
    "Vender la vivienda, vender solo la nuda propiedad y que sigan viviendo en ella, o donarla. Impuestos de cada opción y qué hacer si hay demencia.",
  seoTitulo: "Vender la casa de padres mayores o la nuda propiedad",
  seoDescripcion:
    "Opciones para vender la casa de padres mayores: venta, nuda propiedad con usufructo vitalicio o donación. IRPF para mayores de 65, valor del usufructo y autorización judicial si hay demencia.",
  publicado: true,
  revisado: "2026-12-10",
  respuestaDirecta:
    "Si tus padres tienen más de 65 años y venden la que es su vivienda habitual, la ganancia no paga IRPF. También pueden vender solo la nuda propiedad y seguir viviendo en la casa de por vida, con la misma exención si la tenían en pleno dominio al menos tres años. Si alguno tiene demencia y no puede firmar, la venta necesita la persona de apoyo que corresponda y, en la mayoría de los casos, autorización judicial.",
  secciones: [
    {
      titulo: "¿Puede vender su casa una persona de 80 años o más?",
      parrafos: [
        "Sí. La edad no limita la capacidad para vender: una persona de 80, 85 o 90 años que entiende lo que firma puede vender su casa como cualquier otra. En la firma, el notario comprueba que comprende la operación y que la decisión es suya.",
        "Solo hace falta algo más si la persona necesita apoyo para decidir (por ejemplo, por deterioro cognitivo): entonces entran en juego las medidas de apoyo y, a menudo, la autorización judicial que explicamos más abajo.",
      ],
      aviso:
        "Consejo: si vais a vender, conviene que tu padre o tu madre vaya a la notaría acompañado y con tiempo, y que lo haya hablado antes con la familia. Evita dudas y problemas después.",
    },
    {
      titulo: "Las tres opciones",
      lista: [
        "Vender la vivienda entera: tus padres reciben todo el precio y dejan la casa.",
        "Vender la nuda propiedad y reservarse el usufructo vitalicio: reciben dinero y siguen viviendo en la casa toda su vida; el comprador la recupera entera al fallecer.",
        "Donarla a los hijos: no hay dinero, y tiene impuestos para los padres (IRPF) y para los hijos (Donaciones).",
      ],
    },
    {
      titulo: "IRPF: la gran ventaja de los mayores de 65",
      parrafos: [
        "La ganancia por vender la vivienda habitual está exenta si el vendedor tiene más de 65 años o una dependencia severa o gran dependencia. Hacienda aplica la misma exención cuando venden solo la nuda propiedad y se quedan el usufructo vitalicio, siempre que hayan tenido la vivienda en pleno dominio al menos tres años.",
        "Desde octubre de 2026, si tus padres ya se mudaron a una residencia o a casa de un familiar por su edad o dependencia, la vivienda sigue contando como habitual al venderla.",
      ],
    },
    {
      titulo: "Cuánto vale el usufructo y cuánto la nuda propiedad",
      parrafos: [
        "La ley valora el usufructo vitalicio en un 70 % del valor de la vivienda si el usufructuario tiene menos de 20 años, y resta un 1 % por cada año más, con un mínimo del 10 %. La nuda propiedad es el resto.",
      ],
      aviso:
        "Ejemplo: con 80 años, el usufructo vale el 10 % (el mínimo) y la nuda propiedad el 90 %. Con 75 años, el usufructo vale el 15 % y la nuda propiedad el 85 %. Ojo: esto es la valoración fiscal; el precio que pague un comprador lo fija el mercado.",
    },
    {
      titulo: "Si hay demencia o deterioro cognitivo",
      lista: [
        "Si tu padre o tu madre no puede firmar por sí mismo, quien le represente (un curador con facultades de representación) necesita autorización judicial para vender un inmueble.",
        "Lo mismo si solo hay un guardador de hecho (un familiar que le cuida sin nombramiento): necesita autorización judicial por expediente de jurisdicción voluntaria.",
        "La mejor prevención es un poder notarial preventivo, firmado mientras la persona puede decidir, que siga vigente si más adelante necesita apoyo.",
      ],
    },
    {
      titulo: "¿Y si se dona a los hijos?",
      parrafos: [
        "Donar en vida no es gratis: los padres pueden tener que pagar IRPF por la ganancia, como si vendieran (sin la exención de mayores de 65), y los hijos pagan el Impuesto sobre Donaciones.",
      ],
      lista: [
        "En la Comunidad de Madrid, las donaciones a hijos, cónyuge o padres tienen una bonificación del 99 % de la cuota, si se declaran en plazo y en escritura pública cuando superan 10.000 €.",
        "En Castilla-La Mancha (Guadalajara), la bonificación es del 95 % por debajo de 120.000 €, del 90 % hasta 240.000 € y del 85 % por encima, con escritura pública y obligación de mantener lo donado cinco años.",
      ],
    },
  ],
  faqs: [
    {
      pregunta: "¿Una persona mayor de 80 años puede vender su casa?",
      respuesta:
        "Sí. La edad por sí sola no impide vender. Basta con que entienda lo que firma; el notario lo comprueba en la firma. Si necesita apoyo para decidir, hay que seguir el procedimiento de las medidas de apoyo.",
    },
    {
      pregunta: "¿Mis padres pagan IRPF si venden su casa con más de 65 años?",
      respuesta:
        "No, si es su vivienda habitual. Desde octubre de 2026 también cuenta como habitual si se mudaron a una residencia o con un familiar por su edad o dependencia.",
    },
    {
      pregunta: "¿Qué es vender la nuda propiedad?",
      respuesta:
        "Vender la casa pero conservando el derecho a vivir en ella toda la vida (usufructo vitalicio). El comprador paga menos que por la vivienda libre y la recupera completa al fallecer el usufructuario.",
    },
    {
      pregunta: "Mi madre tiene alzhéimer, ¿se puede vender su casa?",
      respuesta:
        "Sí, pero quien la represente necesita, en la mayoría de los casos, autorización judicial para vender un inmueble. Si firmó un poder notarial preventivo antes del deterioro, el proceso es mucho más sencillo.",
    },
  ],
  fuentes: [
    { nombre: "Ley del IRPF (arts. 33 y 36)", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2006-20764#a33" },
    { nombre: "Ley del Impuesto sobre Sucesiones y Donaciones (art. 26): valor del usufructo", url: "https://www.boe.es/buscar/act.php?id=BOE-A-1987-28141#a26" },
    { nombre: "Código Civil (arts. 256, 264 y 287): apoyos y autorización judicial", url: "https://www.boe.es/buscar/act.php?id=BOE-A-1889-4763#art287" },
    { nombre: "Comunidad de Madrid, DLeg 1/2010 (art. 25): bonificación en donaciones", url: "https://www.boe.es/buscar/act.php?id=BOCM-m-2010-90068#a25" },
    { nombre: "Castilla-La Mancha, Ley 8/2013 (arts. 17 bis y 18)", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2014-1368#a17bis" },
    { nombre: "Agencia Tributaria: Manual práctico de Renta 2025", url: "https://sede.agenciatributaria.gob.es/static_files/Sede/Biblioteca/Manual/Practicos/IRPF/IRPF-2025/ManualRenta2025Parte1_es_es.pdf" },
  ],
  relacionadas: ["vender-piso-heredado", "vender-para-comprar-otra-vivienda"],
  enlazarCalculadora: true,
};
