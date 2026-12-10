import type { Guia } from "./tipos";

/** Verificado 2026-12-10: Decreto 3/2004 de Régimen Jurídico de las viviendas
 * con protección pública de Castilla-La Mancha (texto del Código de la
 * Vivienda de CLM del BOE, ed. 11-11-2025), arts. 15 (duración: VPO 30 años,
 * VPT 10 o 15 años), 18 (requisitos del adquirente), 22, 23 (visado previo a
 * la escritura, 3 meses), 25 (prohibición de vender 10 años, excepciones con
 * autorización y reintegro de ayudas, visado en 2ª transmisión, comprador con
 * requisitos), 26 (tanteo y retracto de la Junta: tanteo 1 mes, retracto
 * 2 meses, no en disolución de comunidad), 29 (sobreprecio) y 44.2 (promoción
 * pública: protección permanente, nunca descalificable). Ley 7/2026 de CLM
 * (DOCM 29-10-2026, BOE 5-12-2026) añade DA 13ª y 14ª al Decreto 3/2004:
 * protección permanente para viviendas con fondos Feder o del Plan Estatal
 * 2026-2030. Web de Vivienda JCCM «Compraventa de vivienda protegida» (precios
 * 2026 según Resolución de 29-01-2026, MBR 1.540,70 €/m²). */
export const venderViviendaProteccionOficialCastillaLaMancha: Guia = {
  slug: "vender-vivienda-proteccion-oficial-castilla-la-mancha",
  titulo: "Vender un piso de protección oficial (VPO) en Castilla-La Mancha",
  resumen:
    "Plazo mínimo para vender, visado de la Junta, precio máximo, requisitos del comprador y derecho de tanteo de la Junta en Guadalajara y el resto de la región.",
  seoTitulo: "Vender una VPO en Castilla-La Mancha: plazos y visado",
  seoDescripcion:
    "Cómo vender una VPO en Guadalajara y Castilla-La Mancha: plazo de 10 años, visado de la Junta, precio máximo, requisitos del comprador y tanteo y retracto.",
  publicado: true,
  revisado: "2026-12-10",
  respuestaDirecta:
    "En Castilla-La Mancha, una vivienda protegida no se puede vender hasta pasados diez años desde su calificación definitiva, salvo excepciones autorizadas por la Junta. Mientras siga protegida, solo puede venderse a un comprador que cumpla los requisitos de vivienda protegida, por un precio no superior al máximo oficial y con el contrato visado por la Delegación Provincial antes de ir al notario. Además, la Junta tiene derecho de tanteo y retracto: hay que comunicarle la venta y puede quedarse la vivienda por ese precio máximo.",
  secciones: [
    {
      titulo: "Cuánto dura la protección",
      lista: [
        "Viviendas de protección oficial (VPO): 30 años desde la calificación definitiva.",
        "Viviendas de precio tasado: 10 o 15 años desde la declaración definitiva, según el tipo de suelo.",
        "Viviendas protegidas con normativa o plan específico: el plazo que fije esa norma. Y la protección se mantiene mientras siga vivo un préstamo cualificado.",
        "Viviendas de promoción pública (de la Junta, otra Administración o entidades sin ánimo de lucro): protección permanente; nunca se pueden descalificar.",
        "Desde noviembre de 2026, las viviendas protegidas construidas con fondos europeos Feder o del Plan Estatal de Vivienda 2026-2030 tienen protección permanente.",
      ],
      aviso:
        "El plazo y las limitaciones constan en la escritura y en una nota marginal del Registro de la Propiedad. Pide una nota simple antes de poner el piso a la venta.",
    },
    {
      titulo: "Antes de 10 años: solo con autorización",
      parrafos: [
        "Durante los diez primeros años desde la calificación definitiva no se puede vender ni ceder el uso de la vivienda. La Delegación Provincial puede autorizar la venta antes en estos casos:",
      ],
      lista: [
        "Cambio de localidad de residencia o, en general, motivos justificados.",
        "Subasta por ejecución judicial de la hipoteca.",
        "Familias numerosas que necesiten una vivienda más grande, o más adecuada por una discapacidad sobrevenida.",
        "Mayores de 65 años que quieran trasladarse, personas con discapacidad, víctimas de violencia de género o del terrorismo, y quien necesite una vivienda más pequeña.",
      ],
      aviso:
        "Si recibiste ayudas, para la autorización hay que cancelar el préstamo cualificado y, salvo en los casos de familias numerosas, mayores, discapacidad, víctimas o vivienda más pequeña, devolver también las ayudas con sus intereses legales.",
    },
    {
      titulo: "Visado del contrato y comprador",
      pasos: true,
      lista: [
        "Encontrar un comprador que reúna los requisitos de acceso a vivienda protegida: ingresos dentro del límite de su tipo de vivienda y, como regla general, no tener otra vivienda (hay excepciones tasadas).",
        "Firmar el contrato privado con las cláusulas obligatorias: precio máximo, destino a residencia habitual, limitaciones y derecho de tanteo y retracto de la Junta.",
        "Pedir el visado a la Delegación Provincial de Fomento (en Guadalajara, su Servicio de Vivienda). La Administración tiene tres meses para visarlo.",
        "Con el visado, firmar la escritura ante notario. Sin visado no se puede escriturar.",
      ],
    },
    {
      titulo: "El derecho de tanteo y retracto de la Junta",
      parrafos: [
        "Mientras dure la protección, la Junta de Comunidades tiene preferencia para comprar la vivienda. Si vas a venderla, debes notificarlo a la Junta con los datos del piso, el precio y las condiciones.",
      ],
      lista: [
        "Tanteo: la Junta tiene un mes desde que recibe la notificación para decidir si la compra, como máximo por el precio oficial vigente.",
        "Retracto: si no se notificó, se notificó mal o se vendió por menos de lo comunicado, puede quedarse la vivienda en los dos meses siguientes a conocer la venta.",
        "Puede ejercerlo a favor de personas inscritas en el Registro de Demandantes que buscan vivienda usada.",
        "No se aplica en herencias, en disoluciones de gananciales u otras comunidades ni en subastas por apremio.",
      ],
    },
    {
      titulo: "El precio máximo de venta",
      parrafos: [
        "Mientras esté protegida, el precio máximo por metro cuadrado útil es el que corresponda en el momento de la venta a una vivienda nueva de su mismo tipo en el mismo municipio. Los garajes y trasteros vinculados no pueden superar el 60 % de ese precio por metro.",
        "La Junta publica cada año la tabla de precios por áreas territoriales y tiene una calculadora en su web de vivienda. Cualquier sobreprecio está prohibido, y también se considera sobreprecio cobrar al comprador gastos que corresponden al vendedor, como la plusvalía municipal o la cancelación de la hipoteca.",
      ],
    },
  ],
  faqs: [
    {
      pregunta: "¿Cuántos años hay que esperar para vender una VPO en Castilla-La Mancha?",
      respuesta:
        "Diez años desde la calificación definitiva, salvo que la Delegación Provincial autorice antes la venta por cambio de residencia, familia numerosa, edad, discapacidad u otros motivos justificados.",
    },
    {
      pregunta: "¿Puedo vender mi VPO de Guadalajara a cualquier persona?",
      respuesta:
        "No mientras siga protegida: el comprador debe cumplir los requisitos de acceso a vivienda protegida y el contrato tiene que estar visado por la Delegación Provincial antes de la escritura.",
    },
    {
      pregunta: "¿Qué es el derecho de tanteo de la Junta en una VPO?",
      respuesta:
        "Es la preferencia de la Junta para comprar la vivienda protegida que se vende. Hay que notificarle la venta y tiene un mes para ejercerlo, como máximo al precio oficial.",
    },
    {
      pregunta: "¿Cuándo una VPO pasa a ser vivienda libre en Castilla-La Mancha?",
      respuesta:
        "Al terminar su régimen de protección: 30 años para las VPO y 10 o 15 para las de precio tasado, siempre que no quede préstamo cualificado. Las de promoción pública y las financiadas con Feder o el Plan Estatal 2026-2030 son protegidas para siempre.",
    },
  ],
  fuentes: [
    { nombre: "Código de la Vivienda de Castilla-La Mancha (BOE): Decreto 3/2004, arts. 15, 18, 23, 25, 26 y 29", url: "https://www.boe.es/biblioteca_juridica/codigos/codigo.php?id=202&modo=2&nota=0&tab=2" },
    { nombre: "Junta de Comunidades de Castilla-La Mancha: compraventa de vivienda protegida", url: "https://vivienda.castillalamancha.es/compraventa-de-vivienda-protegida" },
    { nombre: "Ley 7/2026 de Castilla-La Mancha (art. 2): protección permanente", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2026-25580" },
  ],
  relacionadas: ["vender-vivienda-proteccion-oficial-madrid", "vender-piso-heredado", "vender-piso-divorcio"],
  enlazarCalculadora: true,
  pendiente: [
    "Descalificación voluntaria anticipada: el Decreto 3/2004 no regula un procedimiento general para propietarios; solo hay descalificaciones excepcionales para promotores (Decreto 41/2017, DA 2ª, ya vencida). Confirmar con la Delegación Provincial de Guadalajara si hay vía para VPO antiguas de planes estatales.",
    "Requisitos concretos del comprador en segunda transmisión (límites de ingresos según tipo y plan): se describen en general; varían por plan de vivienda.",
    "El art. 26 del Decreto 3/2004 remite a los arts. 83 y 85 del TRLOTAU (DLeg 1/2010); verificar si la nueva normativa urbanística de CLM ha cambiado esa remisión.",
    "Área territorial y precio máximo 2026 de cada municipio de Guadalajara (Azuqueca, Guadalajara capital, etc.): no se dan cifras; usar la calculadora oficial.",
    "Fecha exacta de entrada en vigor de la Ley 7/2026: 20 días tras su publicación en el DOCM de 29-10-2026 (en torno al 18-11-2026).",
  ],
};
