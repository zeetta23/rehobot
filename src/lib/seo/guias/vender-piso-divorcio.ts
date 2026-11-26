import type { Guia } from "./tipos";

/** Verificado 2026-11-26: LIRPF art. 33.2; AEAT Manual Renta 2025 (cuadro
 * extinción de condominio, STS 1484/2018); TRLITPAJD arts. 7.2.B, 31.2 y
 * 45.I.B.3; DLeg 1/2010 Madrid art. 36 (AJD 0,75 %); Ley 8/2013 CLM art. 21.1
 * (AJD 1,5 %); TRLRHL art. 104.3; Código Civil arts. 96.3, 1144, 1205, 1320. */
export const venderPisoDivorcio: Guia = {
  slug: "vender-piso-divorcio",
  titulo: "Vender el piso en un divorcio",
  resumen:
    "Venderlo a un tercero o que uno se lo quede pagando al otro: qué impuestos tiene cada opción, qué pasa con la hipoteca y quién tiene que firmar.",
  seoTitulo: "Vender el piso en un divorcio: opciones e impuestos",
  seoDescripcion:
    "Qué hacer con la vivienda en un divorcio: venderla o que uno se la quede (extinción de condominio). IRPF, actos jurídicos documentados, plusvalía municipal e hipoteca.",
  publicado: false,
  revisado: "2026-11-26",
  respuestaDirecta:
    "En un divorcio hay dos salidas para la vivienda: venderla a un tercero y repartir el dinero, o que uno de los dos se la quede pagando su parte al otro. Si uno se la queda, no hay plusvalía municipal y se paga un impuesto de actos jurídicos documentados (0,75 % en Madrid, 1,5 % en Castilla-La Mancha) solo sobre la parte que adquiere. En ambos casos, la hipoteca sigue a nombre de los dos hasta que el banco acepte otra cosa.",
  secciones: [
    {
      titulo: "Opción 1: venderla a un tercero",
      lista: [
        "Firman la venta los dos propietarios. Si el juez atribuyó el uso de la vivienda a uno de los cónyuges, hace falta el consentimiento de ambos o autorización judicial aunque solo uno sea el dueño.",
        "Con el precio se cancela la hipoteca en la notaría y el resto se reparte según lo que corresponda a cada uno.",
        "Cada uno declara en su IRPF la ganancia o pérdida de su parte, y se paga la plusvalía municipal de la venta.",
      ],
    },
    {
      titulo: "Opción 2: que uno se quede la vivienda",
      parrafos: [
        "Es la extinción de condominio o, si estabais en gananciales, su liquidación. Uno se adjudica el piso entero y compensa al otro.",
      ],
      lista: [
        "Plusvalía municipal: no se paga en las transmisiones entre cónyuges o a los hijos derivadas de una sentencia de divorcio, separación o nulidad, sea cual sea el régimen económico.",
        "Impuesto de actos jurídicos documentados: quien se queda el piso paga sobre la parte que adquiere, al 0,75 % en Madrid y al 1,5 % en Castilla-La Mancha. Las adjudicaciones al disolver la sociedad de gananciales están exentas.",
        "IRPF: la disolución de gananciales o de un condominio no genera ganancia si cada uno recibe lo que le corresponde. Según Hacienda, si quien sale cobra en dinero y el piso se ha revalorizado, sí puede tener una ganancia por su parte.",
      ],
    },
    {
      titulo: "La hipoteca no se divorcia",
      parrafos: [
        "Aunque el piso pase a ser de uno, el banco puede reclamar toda la deuda a cualquiera de los dos mientras sigáis siendo deudores. Para que quien sale quede liberado, el banco tiene que aceptar el cambio de deudor (novación).",
      ],
      aviso:
        "Antes de pactar que uno se queda el piso, pregunta al banco si aceptará liberar al otro. Si no, la venta a un tercero puede ser la única forma de cortar el vínculo económico.",
    },
    {
      titulo: "Cuál conviene más",
      parrafos: [
        "Si uno de los dos puede asumir la hipoteca y compensar al otro, quedarse el piso suele ser más barato en impuestos. Si ninguno puede, vender a un tercero al precio correcto es la forma más limpia de cerrar la etapa. En los dos casos, un precio de mercado justificado evita discusiones.",
      ],
    },
  ],
  faqs: [
    {
      pregunta: "¿Se paga plusvalía municipal si mi ex se queda el piso?",
      respuesta:
        "No. Las transmisiones entre cónyuges o a los hijos derivadas de una sentencia de divorcio, separación o nulidad no están sujetas a la plusvalía municipal.",
    },
    {
      pregunta: "¿Cuánto cuesta que uno se quede el piso en un divorcio?",
      respuesta:
        "Además de notario y registro, el impuesto de actos jurídicos documentados sobre la parte que se adquiere: 0,75 % en Madrid y 1,5 % en Castilla-La Mancha. Si se liquida la sociedad de gananciales, la adjudicación está exenta.",
    },
    {
      pregunta: "Si me quedo el piso, ¿mi ex deja de pagar la hipoteca?",
      respuesta:
        "No automáticamente. El banco puede seguir reclamando la deuda a los dos hasta que acepte cambiar los deudores.",
    },
  ],
  fuentes: [
    { nombre: "Ley del IRPF (art. 33.2)", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2006-20764#a33" },
    { nombre: "Agencia Tributaria: extinción de condominio y excesos de adjudicación", url: "https://sede.agenciatributaria.gob.es/Sede/ayuda/manuales-videos-folletos/manuales-practicos/irpf-2025/c11-ganancias-perdidas-patrimoniales/cuadro-excesos-adjudicacion-extincion-condominio.html" },
    { nombre: "Ley del ITP y AJD (arts. 7, 31 y 45)", url: "https://www.boe.es/buscar/act.php?id=BOE-A-1993-25359#a45" },
    { nombre: "Comunidad de Madrid, DLeg 1/2010 (art. 36): AJD", url: "https://www.boe.es/buscar/act.php?id=BOCM-m-2010-90068#a36" },
    { nombre: "Castilla-La Mancha, Ley 8/2013 (art. 21): AJD", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2014-1368#a21" },
    { nombre: "Ley de Haciendas Locales (art. 104.3): plusvalía en divorcios", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2004-4214#a104" },
    { nombre: "Código Civil (arts. 96, 1144, 1205 y 1320)", url: "https://www.boe.es/buscar/act.php?id=BOE-A-1889-4763#art96" },
  ],
  relacionadas: ["vender-piso-con-hipoteca", "vender-piso-heredado", "vender-para-comprar-otra-vivienda"],
  enlazarCalculadora: true,
};
