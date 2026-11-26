import type { Guia } from "./tipos";

/** Verificado 2026-11-26: Ley 5/2019 art. 23 y DT 1ª, Ley 41/2007 arts. 7-9,
 * Ley Hipotecaria art. 118, Ley 2/1994 art. 8, TRLITPAJD art. 45, RDL 19/2022
 * DA 1ª (suspensión de comisiones hasta 31-12-2024), Banco de España. */
export const venderConHipoteca: Guia = {
  slug: "vender-piso-con-hipoteca",
  titulo: "Vender un piso con hipoteca pendiente",
  resumen:
    "Se puede vender sin haber terminado de pagar: la deuda se cancela en la notaría con el dinero de la venta. Qué comisiones te pueden cobrar y qué pasos hay.",
  seoTitulo: "Vender un piso con hipoteca pendiente: pasos y comisiones",
  seoDescripcion:
    "Cómo vender tu piso sin haber terminado de pagar la hipoteca: cancelación en la notaría, comisiones máximas por amortizar, subrogación del comprador y cancelación registral.",
  publicado: false,
  revisado: "2026-11-26",
  respuestaDirecta:
    "Sí, puedes vender tu piso aunque te quede hipoteca. Lo habitual es cancelarla el mismo día de la firma: el banco calcula lo que debes, se le paga en la notaría con parte del precio y el comprador recibe el piso libre de cargas. Dependiendo de tu préstamo, el banco puede cobrarte una comisión por amortizar antes de tiempo, con unos máximos fijados por ley.",
  secciones: [
    {
      titulo: "Las dos formas de vender con hipoteca",
      lista: [
        "Cancelarla con el dinero de la venta (lo más habitual). El banco emite un certificado de la deuda pendiente y en la notaría se le paga con cheque o transferencia del precio. El comprador recibe la vivienda sin cargas.",
        "Que el comprador se subrogue, es decir, que asuma tu hipoteca. Tú solo quedas liberado de la deuda si el banco lo acepta (artículo 118 de la Ley Hipotecaria). Hoy es poco frecuente, porque el comprador suele traer su propia financiación.",
      ],
    },
    {
      titulo: "Cuánto te pueden cobrar por cancelar antes de tiempo",
      parrafos: [
        "Tienes derecho a devolver el préstamo cuando quieras, con un preaviso máximo de un mes. La comisión depende de cuándo firmaste la hipoteca y de si es a tipo variable o fijo:",
      ],
      lista: [
        "Firmada desde el 16 de junio de 2019, a tipo variable: como máximo un 0,15 % si cancelas en los 5 primeros años o un 0,25 % en los 3 primeros (el contrato elige una de las dos). Después, nada.",
        "Firmada desde el 16 de junio de 2019, a tipo fijo: como máximo un 2 % en los 10 primeros años y un 1,5 % después.",
        "En todos los casos, la comisión nunca puede superar la pérdida financiera real que tenga el banco.",
        "Firmada entre diciembre de 2007 y junio de 2019 (vivienda, persona física): como máximo un 0,5 % en los 5 primeros años y un 0,25 % después, y en algunos casos una compensación por riesgo de tipo de interés.",
      ],
      aviso:
        "La suspensión temporal de comisiones en hipotecas variables terminó el 31 de diciembre de 2024. En 2026 el banco puede volver a cobrarlas si están en tu contrato.",
    },
    {
      titulo: "Paso a paso",
      pasos: true,
      lista: [
        "Pide al banco el saldo pendiente para saber cuánto te quedará después de la venta.",
        "Revisa en tu escritura la comisión por amortización anticipada.",
        "Avisa al banco de la fecha de firma: emitirá el certificado de deuda con los intereses hasta ese día.",
        "En la notaría, una parte del precio va al banco y el resto a ti.",
        "Después pide el certificado de deuda cero, que es gratuito, y firma la cancelación registral (ver abajo).",
      ],
    },
    {
      titulo: "La cancelación en el Registro, un paso aparte",
      parrafos: [
        "Pagar la deuda no borra la hipoteca del Registro de la Propiedad. Hay que firmar una escritura de cancelación en la notaría que elijas, presentarla en Hacienda de tu comunidad autónoma (está exenta del impuesto de actos jurídicos documentados) e inscribirla en el Registro.",
        "Los costes están limitados por ley: el notario la cobra como documento sin cuantía y el registro aplica una rebaja del 90 % sobre su arancel. Si dejas que el banco haga la gestión, puede cobrarte por ello, avisándote antes.",
      ],
    },
  ],
  faqs: [
    {
      pregunta: "¿Puedo vender mi piso si todavía debo dinero al banco?",
      respuesta:
        "Sí. Lo normal es cancelar la hipoteca en la propia firma de la compraventa con el dinero que paga el comprador. El banco te dará un certificado con la deuda exacta para ese día.",
    },
    {
      pregunta: "¿Cuánto me cobra el banco por cancelar la hipoteca al vender?",
      respuesta:
        "Depende de tu contrato. En hipotecas firmadas desde el 16 de junio de 2019, como máximo un 0,15 % o un 0,25 % en las variables (solo los primeros años) y un 2 % o un 1,5 % en las fijas. En hipotecas anteriores, como máximo un 0,5 % o un 0,25 %.",
    },
    {
      pregunta: "¿El comprador puede quedarse con mi hipoteca?",
      respuesta:
        "Sí, mediante una subrogación, pero tú solo quedas liberado si el banco lo acepta. Hoy es poco habitual.",
    },
  ],
  fuentes: [
    { nombre: "Ley 5/2019, de contratos de crédito inmobiliario (art. 23)", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2019-3814#ar-23" },
    { nombre: "Ley 41/2007 (arts. 7 a 9)", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2007-21086#a8" },
    { nombre: "Ley Hipotecaria (art. 118)", url: "https://www.boe.es/buscar/act.php?id=BOE-A-1946-2453#a118" },
    { nombre: "Ley 2/1994 (art. 8): costes de la cancelación", url: "https://www.boe.es/buscar/act.php?id=BOE-A-1994-7556#a8" },
    { nombre: "Banco de España: venta de un inmueble con hipoteca", url: "https://clientebancario.bde.es/pcb/es/menu-horizontal/productosservici/financiacion/hipotecas/guia-textual/cancelarhipoteca/Venta_del_inmue_4518fc6da67be51.html" },
    { nombre: "Banco de España: cancelación registral de la hipoteca", url: "https://clientebancario.bde.es/pcb/es/menu-horizontal/productosservici/financiacion/hipotecas/guia-textual/cancelarhipoteca/Cancelacion_reg_98ec24e53ab1d51.html" },
  ],
  relacionadas: ["vender-para-comprar-otra-vivienda", "vender-piso-divorcio", "mi-piso-no-se-vende"],
  enlazarCalculadora: true,
};
