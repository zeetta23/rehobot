import type { Guia } from "./tipos";

/** Verificado 2026-12-10: RD 390/2021 arts. 3.1.b, 6.1, 13.1 y 15.2
 * (consolidado con RD 659/2025, en vigor 23-7-2026: no cambia la etiqueta en
 * anuncios ni la validez); LPH art. 9.1.e (certificado de deudas en 7 días
 * naturales, exoneración por el comprador, afección del piso por la anualidad
 * en curso y los tres años anteriores); TRLRHL art. 64.1 (notario informa de
 * deudas de IBI; afección del inmueble); TRLCI arts. 38 y 40.1.b
 * (referencia catastral ante notario); Ley del Notariado art. 24 (medios de
 * pago); TRLRHL art. 110.2.a (plusvalía en 30 días hábiles).
 * NO VERIFICADO en fuente oficial (no afirmar): si Madrid o Castilla-La Mancha
 * exigen cédula de habitabilidad o licencia de primera ocupación para vender
 * vivienda usada, y si la ITE/IEE debe entregarse al comprador. */
export const documentosParaVenderUnPiso: Guia = {
  slug: "documentos-para-vender-un-piso",
  titulo: "Documentos para vender un piso: la lista completa",
  resumen:
    "Escritura, nota simple, certificado energético, IBI, certificado de la comunidad, deuda de la hipoteca y lo que te pedirá el notario el día de la firma.",
  seoTitulo: "Documentos para vender un piso: la lista completa",
  seoDescripcion:
    "Documentos para vender tu piso: escritura, nota simple, certificado energético, IBI, deudas de la comunidad, hipoteca y lo que pide el notario.",
  publicado: true,
  revisado: "2026-12-10",
  respuestaDirecta:
    "Para vender un piso necesitas tu DNI, la escritura, una nota simple actualizada, el certificado de eficiencia energética, el último recibo del IBI y el certificado de deudas de la comunidad de propietarios. Si tienes hipoteca, también el certificado del banco con lo que debes. El certificado energético tienes que tenerlo antes de anunciar el piso, porque su etiqueta debe aparecer en el anuncio.",
  secciones: [
    {
      titulo: "La lista, en orden",
      pasos: true,
      lista: [
        "DNI o NIE en vigor de todos los propietarios. Si alguno no puede ir a firmar, un poder notarial.",
        "Escritura de propiedad: la de compra, herencia o donación con la que el piso es tuyo. Si no la encuentras, la notaría que la firmó puede darte una copia.",
        "Nota simple del Registro de la Propiedad, reciente: confirma quién es el dueño y si hay cargas (hipotecas, embargos). Se pide en el Registro o en su sede electrónica.",
        "Certificado de eficiencia energética, registrado en la comunidad autónoma. Antes de anunciar el piso.",
        "Último recibo del IBI: incluye la referencia catastral, que el notario necesita.",
        "Certificado de deudas de la comunidad de propietarios, firmado por el secretario con el visto bueno del presidente.",
        "Si tienes hipoteca: certificado del banco con la deuda pendiente a la fecha de la firma.",
        "Últimos recibos de luz, agua y gas, para el cambio de titular.",
        "Si el piso viene de una herencia: justificante de haber pagado Sucesiones y la plusvalía municipal, y la escritura de herencia inscrita.",
      ],
    },
    {
      titulo: "Certificado energético: antes de anunciar",
      parrafos: [
        "Es obligatorio al vender una vivienda. Lo encarga el propietario a un técnico, que lo registra en la comunidad autónoma.",
        "Su etiqueta (la letra de la A a la G) tiene que aparecer en toda oferta y publicidad de la venta, también en los portales inmobiliarios.",
        "Dura un máximo de diez años, o cinco si la calificación es G. Si ya tienes uno en vigor, no necesitas otro.",
      ],
    },
    {
      titulo: "Comunidad de propietarios: el certificado de deudas",
      parrafos: [
        "En la escritura tienes que declarar que estás al corriente con la comunidad o decir cuánto debes, y aportar un certificado que lo confirme. Sin él, el notario no puede autorizar la venta, salvo que el comprador te exima expresamente.",
        "El secretario de la comunidad tiene siete días naturales para emitirlo desde que lo pides.",
      ],
      aviso:
        "Por qué le importa al comprador: el piso responde de las deudas con la comunidad del año de la compra y de los tres años anteriores. Si las hay y no se pagan, la comunidad puede reclamárselas al nuevo dueño. Pregunta también por derramas aprobadas o previstas: conviene dejar por escrito quién las paga.",
    },
    {
      titulo: "Si tienes hipoteca",
      parrafos: [
        "Pide al banco el certificado de deuda pendiente con fecha del día de la firma. En la notaría se le paga con parte del precio y el comprador recibe el piso libre de cargas.",
        "Después hay que cancelar la hipoteca en el Registro, que es un trámite aparte. Te lo explicamos en nuestra guía de vender con hipoteca.",
      ],
    },
    {
      titulo: "ITE y licencia de primera ocupación: pregunta antes",
      parrafos: [
        "La inspección técnica del edificio (ITE o IEE) depende de la antigüedad del edificio y de las normas de tu ayuntamiento. Pide a la comunidad el último informe y si hay obras pendientes: el comprador y su banco suelen preguntarlo.",
        "La cédula de habitabilidad o la licencia de primera ocupación no se exigen igual en todas las comunidades autónomas. En una vivienda de segunda mano en Madrid o Guadalajara, consulta con la notaría si en tu caso hace falta, sobre todo si hubo ampliaciones u obras sin legalizar.",
      ],
    },
    {
      titulo: "Qué te pide el notario el día de la firma",
      lista: [
        "DNI o NIE y número de identificación fiscal de vendedores y compradores.",
        "La referencia catastral del piso: es obligatorio aportarla ante el notario.",
        "Cómo se paga el precio: cheques o transferencias quedan identificados en la escritura, también lo que se pagó antes (por ejemplo, las arras).",
        "El certificado de deudas de la comunidad (o la exoneración del comprador) y el certificado energético.",
        "El notario consulta además si hay recibos de IBI pendientes y os avisa: el piso responde de ellos aunque cambie de dueño.",
      ],
      aviso:
        "Después de firmar te queda un trámite: la plusvalía municipal, que paga el vendedor en los 30 días hábiles siguientes.",
    },
  ],
  faqs: [
    {
      pregunta: "¿Qué documentos necesito para vender mi piso?",
      respuesta:
        "DNI, escritura, nota simple, certificado de eficiencia energética, último recibo del IBI, certificado de deudas de la comunidad y, si tienes hipoteca, el certificado de deuda del banco.",
    },
    {
      pregunta: "¿Es obligatorio el certificado energético para vender un piso?",
      respuesta:
        "Sí. Y su etiqueta tiene que aparecer en el anuncio, así que tienes que tenerlo antes de publicar el piso. Dura hasta diez años (cinco si la letra es G).",
    },
    {
      pregunta: "¿Puedo vender mi piso sin el certificado de la comunidad?",
      respuesta:
        "Solo si el comprador te exime expresamente en la escritura. Si no, el notario no puede autorizar la venta sin él.",
    },
    {
      pregunta: "¿Hace falta cédula de habitabilidad para vender un piso en Madrid?",
      respuesta:
        "Depende del caso. No todas las comunidades la exigen igual; en Madrid o Guadalajara pregunta a la notaría si tu vivienda la necesita, especialmente si tiene obras o ampliaciones sin legalizar.",
    },
  ],
  fuentes: [
    { nombre: "Real Decreto 390/2021 (arts. 3 y 13): certificado de eficiencia energética", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2021-9176#a1-5" },
    { nombre: "Real Decreto 390/2021 (art. 15): etiqueta en la publicidad", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2021-9176#a1-7" },
    { nombre: "Ley de Propiedad Horizontal (art. 9.1.e): certificado de deudas", url: "https://www.boe.es/buscar/act.php?id=BOE-A-1960-10906#anoveno" },
    { nombre: "Ley de Haciendas Locales (art. 64): deudas de IBI en la venta", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2004-4214#a64" },
    { nombre: "Ley del Catastro Inmobiliario (arts. 38 y 40): referencia catastral", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2004-4163#a40" },
    { nombre: "Ley del Notariado (art. 24): medios de pago", url: "https://www.boe.es/buscar/act.php?id=BOE-A-1862-4073#a24" },
    { nombre: "Ley de Haciendas Locales (art. 110): plazo de la plusvalía", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2004-4214#a110" },
  ],
  relacionadas: ["vender-piso-con-hipoteca", "impuestos-vender-piso-irpf", "vender-piso-heredado", "valor-referencia-catastro"],
  pendiente: [
    "Verificar en BOCM/DOCM si la Comunidad de Madrid o Castilla-La Mancha exigen cédula de habitabilidad o licencia de primera ocupación para vender vivienda usada; ahora se remite a la notaría.",
    "Verificar en las ordenanzas de los municipios del Corredor si la ITE/IEE debe aportarse en la compraventa.",
  ],
};
