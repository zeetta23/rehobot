import type { Guia } from "./tipos";

/** Verificado 2026-11-26: RD 390/2021 arts. 15, 17 y 21 (etiqueta energética
 * en anuncios y sanciones), TRLSRU DA 12ª-13ª, RD 515/1989 arts. 1, 3 y 4.
 * La parte práctica es criterio profesional: revisar con Anderson. */
export const miPisoNoSeVende: Guia = {
  slug: "mi-piso-no-se-vende",
  titulo: "Mi piso no se vende: por qué pasa y qué hacer",
  resumen:
    "Si llevas meses en Idealista sin ofertas, casi siempre es el precio, las fotos o el anuncio. Cómo detectarlo y cómo darle la vuelta sin malvender.",
  seoTitulo: "Mi piso no se vende en Idealista: causas y soluciones",
  seoDescripcion:
    "Por qué tu piso no se vende aunque lleve meses anunciado en Idealista o Fotocasa: precio, fotos, anuncio y documentación. Qué revisar y cómo relanzarlo sin malvender.",
  publicado: false,
  revisado: "2026-11-26",
  respuestaDirecta:
    "Si tu piso lleva meses anunciado y no recibe visitas ni ofertas, casi siempre falla una de tres cosas: un precio por encima de lo que el comprador puede financiar, un anuncio que no destaca en la primera semana, o la documentación. Lo que más funciona no es bajar un poco cada mes, sino revisar el precio con ventas reales de tu zona y relanzar el anuncio bien hecho.",
  secciones: [
    {
      titulo: "Las señales de que algo falla",
      lista: [
        "Muchas visitas al anuncio y casi ninguna llamada: el precio o las fotos no convencen.",
        "Llamadas, pero pocas visitas: algo del anuncio no se corresponde con la realidad (metros, estado, planta).",
        "Visitas, pero ninguna oferta: el precio está por encima de lo que se paga en tu zona por pisos parecidos.",
        "Ofertas que se caen al pedir la hipoteca: el precio supera lo que tasa el banco del comprador.",
      ],
    },
    {
      titulo: "El precio: compáralo con ventas, no con anuncios",
      parrafos: [
        "Los anuncios de los portales muestran lo que piden los vendedores, no lo que se paga. Si comparas tu piso con los más caros de tu calle, el comprador lo comparará con los que se han vendido. La referencia buena son las ventas cerradas y la tasación que hará el banco del comprador.",
        "Bajar 3.000 € cada mes transmite urgencia y atrae ofertas más bajas. Suele funcionar mejor un único ajuste bien justificado y relanzar el anuncio.",
      ],
      aviso:
        "En cada página de municipio tienes el precio de referencia de tu zona. Si tu precio está muy por encima, ese es probablemente el problema.",
    },
    {
      titulo: "El anuncio: la primera semana lo es todo",
      lista: [
        "Fotos con luz natural, la casa recogida y en horizontal. La primera foto decide si se abre el anuncio.",
        "Metros, planta, ascensor, orientación y gastos de comunidad bien indicados: lo que falta, el comprador lo da por malo.",
        "Un texto que diga lo que no se ve en las fotos: reformas, gastos bajos, cercanía al transporte.",
        "Si ya lleva meses publicado, un anuncio «quemado» se ve poco: conviene renovarlo con fotos y precio nuevos.",
      ],
    },
    {
      titulo: "La documentación: lo que exige la ley",
      parrafos: [
        "Todo anuncio de venta tiene que mostrar la calificación energética de la vivienda, también en los portales. Anunciar sin ella se considera infracción leve (multa de 300 a 600 €) y vender sin entregar el certificado registrado, grave (de 601 a 1.000 €).",
        "Además, si vendes a través de un profesional, hay que tener a disposición del comprador la información básica: superficie útil, datos registrales, precio total y forma de pago, entre otros.",
      ],
    },
  ],
  faqs: [
    {
      pregunta: "¿Cuánto tiempo es normal que tarde en venderse un piso?",
      respuesta:
        "Depende mucho de la zona y del precio; no hay una estadística oficial por municipio. Si en las primeras semanas no hay visitas ni ofertas, es señal de que algo hay que cambiar, normalmente el precio o el anuncio.",
    },
    {
      pregunta: "¿Es obligatorio poner la calificación energética en el anuncio?",
      respuesta:
        "Sí. Cualquier anuncio de venta, también en portales, debe incluir la calificación energética. No hacerlo puede suponer una multa de 300 a 600 €.",
    },
    {
      pregunta: "¿Bajo el precio poco a poco o de golpe?",
      respuesta:
        "Las bajadas pequeñas y frecuentes transmiten urgencia y atraen ofertas a la baja. Suele funcionar mejor un ajuste único, apoyado en ventas reales de la zona, y relanzar el anuncio.",
    },
  ],
  fuentes: [
    { nombre: "Real Decreto 390/2021, de certificación energética (arts. 15, 17 y 21)", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2021-9176#a1-9" },
    { nombre: "Ley de Suelo y Rehabilitación Urbana (DA 12ª y 13ª): infracciones", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2015-11723#daduodecima" },
    { nombre: "Real Decreto 515/1989, información en la venta de viviendas", url: "https://www.boe.es/buscar/act.php?id=BOE-A-1989-11181#a4" },
  ],
  relacionadas: ["vender-piso-con-hipoteca", "vender-para-comprar-otra-vivienda", "vender-piso-heredado"],
  pendiente: ["Revisar con Anderson la parte práctica (señales, anuncio) y, si elige el «diagnóstico del anuncio», llevarlo al CTA"],
};
