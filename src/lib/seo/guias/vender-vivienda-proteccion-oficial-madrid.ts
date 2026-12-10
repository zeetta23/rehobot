import type { Guia } from "./tipos";

/** Verificado 2026-12-10: Decreto 74/2009 Reglamento de Viviendas con
 * Protección Pública de la Comunidad de Madrid (BOCM 10-8-2009), arts. 3, 10,
 * 11, 12.5, 15, DT 1ª (remite a la DT 1ª del Decreto 11/2005 para regímenes
 * anteriores), DA 2ª (VPO de promoción pública del RDL 31/1978: autorización,
 * 5 años, nunca descalificables) y DA 3ª (precio máximo en 2ª transmisión de
 * VPP y VPO antiguas). Sede electrónica de la Comunidad de Madrid: trámites
 * «Autorización de transmisión de VPO o VPP» (ref. 38990, tasa 55,58 €),
 * «Informe para la transmisión de inmuebles protegidos» (ref. 82477, tasa
 * 13,28 €) y «Descalificación de VPP o VPO» (ref. 3268); página «Tengo una
 * vivienda protegida y quiero descalificarla» (act. 26-10-2026). El nuevo reglamento
 * de VPP sigue en tramitación (Consejo de Gobierno 18-11-2026 pidió informe a
 * la Comisión Jurídica Asesora; no publicado en BOCM a esta fecha). La Ley
 * 2/2026 de Madrid (medidas urgentes VPP) es urbanística y no cambia la reventa. */
export const venderViviendaProteccionOficialMadrid: Guia = {
  slug: "vender-vivienda-proteccion-oficial-madrid",
  titulo: "Vender un piso de protección oficial (VPO) en la Comunidad de Madrid",
  resumen:
    "Cómo saber si tu VPO o VPP sigue protegida, cuándo necesitas autorización de la Comunidad, el precio máximo de venta y cómo descalificarla.",
  seoTitulo: "Vender una VPO en Madrid: precio máximo y autorización",
  seoDescripcion:
    "Cómo vender un piso de protección oficial en la Comunidad de Madrid: plazo de protección, precio máximo, autorización, comprador y descalificación.",
  publicado: true,
  revisado: "2026-12-10",
  respuestaDirecta:
    "Una VPO o VPP en Madrid se puede vender, pero mientras siga protegida tiene un precio máximo por metro cuadrado útil que fija la Comunidad. Si al comprarla tuviste préstamo cualificado o ayudas y no ha pasado el plazo que marca su plan, necesitas autorización de la Comunidad y devolver las ayudas; las VPO de promoción pública (antiguo IVIMA, hoy Agencia de Vivienda Social) necesitan autorización siempre que sigan protegidas. Cuando termina el plazo de protección, la vivienda pasa a ser libre y se vende a precio de mercado.",
  secciones: [
    {
      titulo: "Cómo saber si tu piso sigue protegido",
      parrafos: [
        "Mira la nota simple del Registro de la Propiedad y tu escritura: ahí constan la calificación, la norma con la que se calificó y las limitaciones. La duración depende de esa norma.",
      ],
      lista: [
        "VPP calificadas con el Reglamento de 2009 (Decreto 74/2009): 15 años desde la calificación definitiva si son para venta o alquiler, y 10 años si son de alquiler con opción a compra. Si se financiaron con un plan estatal que fije otro plazo, manda ese plan.",
        "VPP y VPO calificadas con normas anteriores: se rigen por las reglas de su época, que pueden fijar plazos más largos.",
        "Cuando el plazo acaba, la protección se extingue sola, sin trámite: el piso queda libre.",
      ],
      aviso:
        "Si no lo tienes claro, la Comunidad emite un «informe para la transmisión de inmuebles protegidos» que acredita el plazo de protección, el precio máximo y si necesitas autorización. Cuesta 13,28 € de tasa y se pide en la sede electrónica.",
    },
    {
      titulo: "¿Autorización o solo informe?",
      parrafos: [
        "La Comunidad distingue dos trámites. La autorización de transmisión es obligatoria en estos casos, mientras dure la protección:",
      ],
      lista: [
        "VPO de promoción pública (Agencia de Vivienda Social o EMVS): siempre. Además, no se puede vender hasta pasados cinco años desde la compra, salvo justa causa, y hay que haber pagado todo lo aplazado.",
        "VPO de promoción privada o VPP con préstamo cualificado o ayudas (subsidiación de la hipoteca o subvenciones), dentro del plazo de limitación de su plan: hay que cancelar o novar ese préstamo y devolver las ayudas con sus intereses legales.",
        "En el resto de casos (sin ayudas, o con el plazo del plan ya cumplido) no hace falta autorización: basta con el informe, que acredita el precio máximo.",
        "Tampoco hace falta autorización para disolver gananciales ni para que un copropietario compre la parte del otro (extinción de condominio).",
      ],
    },
    {
      titulo: "El precio máximo de venta",
      parrafos: [
        "Mientras la vivienda esté protegida, no puedes venderla por encima de un precio máximo por metro cuadrado útil. Para las VPP del Reglamento de 2009 es el precio fijado por la Comunidad para las viviendas protegidas nuevas en tu municipio o zona en la fecha de la venta. Las VPP y VPO más antiguas tienen sus propias reglas de cálculo.",
        "Ese límite se hace constar en la escritura y en el Registro. Cobrar un sobreprecio «en negro» es ilegal y deja al vendedor y al comprador expuestos a sanciones.",
      ],
    },
    {
      titulo: "Quién puede comprarla",
      lista: [
        "Solo personas físicas, y deben ser quienes vivan en ella: no puede ser segunda residencia.",
        "No se puede tener para uso propio más de una vivienda protegida, salvo lo previsto para familias numerosas.",
        "Los requisitos de ingresos y de no tener otra vivienda que fija el Reglamento de 2009 se exigen en la primera venta; para una reventa, confirma en el informe de la Comunidad qué condiciones se aplican a tu vivienda concreta.",
      ],
    },
    {
      titulo: "Descalificar la vivienda para venderla libre",
      parrafos: [
        "Descalificar es pedir que la vivienda deje de ser protegida antes de tiempo. A partir de ahí, precio, uso y comprador son libres.",
      ],
      lista: [
        "VPO de promoción privada y VPP: se puede pedir si han pasado al menos 15 años desde la calificación definitiva y no perjudica a terceros.",
        "No se pueden descalificar las calificadas para alquiler mientras lo sigan estando, las de integración social, ni las que tuvieron préstamo cualificado o ayudas de los planes estatales 2005-2008 o 2009-2012.",
        "Las VPP calificadas con el Reglamento de 2009 no admiten descalificación voluntaria: dejan de estar protegidas al acabar su plazo.",
        "VPO de promoción pública (Agencia de Vivienda Social): solo si han pasado cinco años desde la compra y está todo pagado. Las calificadas con el Real Decreto-ley 31/1978 no se pueden descalificar nunca.",
        "Para descalificar hay que devolver las ayudas recibidas por la compra, más el interés legal desde que se cobraron. Pide a la Comunidad el importe antes de decidir.",
      ],
    },
  ],
  faqs: [
    {
      pregunta: "¿Cuántos años tiene que pasar para vender una VPO en Madrid?",
      respuesta:
        "Depende de su calificación. Las VPP del Reglamento de 2009 tienen 15 años de protección (10 si eran de alquiler con opción a compra). Durante ese plazo puedes venderlas con precio máximo; las de promoción pública, además, no se venden antes de cinco años desde la compra salvo justa causa.",
    },
    {
      pregunta: "¿Se puede vender una VPO a precio libre?",
      respuesta:
        "Solo cuando termina su plazo de protección o si se descalifica. Mientras esté protegida, el precio no puede superar el máximo fijado por la Comunidad para tu municipio o zona.",
    },
    {
      pregunta: "¿Hay que devolver las ayudas al vender una VPO?",
      respuesta:
        "Sí, si recibiste préstamo cualificado o ayudas y vendes dentro del plazo de limitación de tu plan de vivienda: hay que devolverlas con los intereses legales para obtener la autorización. Si el plazo ya pasó, no hace falta.",
    },
    {
      pregunta: "¿Cómo sé el precio máximo de venta de mi VPO?",
      respuesta:
        "Pidiendo a la Comunidad de Madrid el informe para la transmisión de inmuebles protegidos, que acredita el precio máximo, el plazo de protección y si necesitas autorización.",
    },
  ],
  fuentes: [
    { nombre: "Comunidad de Madrid, Decreto 74/2009: Reglamento de Viviendas con Protección Pública (BOCM)", url: "https://www.comunidad.madrid/docs/assets/2017/06/12/decreto_74_2009.pdf" },
    { nombre: "Comunidad de Madrid: autorización de transmisión de VPO o VPP", url: "https://sede.comunidad.madrid/autorizaciones-licencias-permisos-carnes/autorizacion-transmision-vpo-o-vpp" },
    { nombre: "Comunidad de Madrid: informe para la transmisión de inmuebles protegidos", url: "https://sede.comunidad.madrid/autorizaciones-licencias-permisos-carnes/informe-venta-viviendas-vpovpp" },
    { nombre: "Comunidad de Madrid: descalificación de viviendas protegidas", url: "https://sede.comunidad.madrid/autorizaciones-licencias-permisos-carnes/descalificacion-viviendas-protegidas" },
    { nombre: "Comunidad de Madrid: tengo una vivienda protegida y quiero descalificarla (plazos por tipo de vivienda)", url: "https://www.comunidad.madrid/vivienda/tengo-vivienda-protegida-quiero-descalificarla" },
  ],
  relacionadas: ["vender-vivienda-proteccion-oficial-castilla-la-mancha", "vender-piso-heredado", "vender-piso-divorcio"],
  enlazarCalculadora: true,
  pendiente: [
    "Nuevo Reglamento de Viviendas con Protección Pública de la Comunidad de Madrid: en tramitación (informe de la Comisión Jurídica Asesora pedido el 18-11-2026). Revisar la guía en cuanto se publique en el BOCM.",
    "Verificar si el Decreto 74/2009 ha tenido modificaciones posteriores que afecten a la reventa (el texto revisado es el publicado en 2009).",
    "Derecho de tanteo y retracto a favor de la Comunidad: el Reglamento de 2009 y las fichas oficiales de venta no lo mencionan; no se afirma ni se niega. Revisar si la escritura de la vivienda lo recoge.",
    "Requisitos del comprador en segundas transmisiones (ingresos, no tener otra vivienda): no hay una regla general clara en el texto revisado; se remite al informe de la Comunidad.",
    "Precios máximos 2026 por zona (A, B, C) y zona de cada municipio del Corredor: no se ha podido descargar la tabla oficial; no se dan cifras.",
    "Viviendas de la EMVS de Madrid: pueden tener condiciones propias en su escritura; no se detallan.",
  ],
};
