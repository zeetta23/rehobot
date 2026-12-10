import type { Guia } from "./tipos";

/** Verificado 2026-12-10: TRLCI (RDLeg 1/2004) arts. 22 y 23.2 y DF 3ª
 * (redacción Ley 11/2021: límite del valor de mercado, resolución anual
 * recurrible en un mes, anuncio en el BOE en diciembre, consulta en la Sede
 * Electrónica del Catastro); Orden HFP/1104/2021 (factor de minoración 0,9);
 * TRLITPAJD art. 10.2-10.4; LISD art. 9.3-9.4; LIRPF arts. 35.2 y 36;
 * TRLRHL art. 107.2.a; STC 13/2026, de 12 de febrero (desestima la cuestión
 * de inconstitucionalidad: presunción que admite prueba en contrario).
 * Sede del Catastro: valores de referencia de 2027 ya publicados (mapas de
 * 25-9-2026); acceso con certificado/DNIe o Cl@ve. LGT arts. 66 y 120.3. */
export const valorReferenciaCatastro: Guia = {
  slug: "valor-referencia-catastro",
  titulo: "Valor de referencia del Catastro: qué es y cómo afecta al vender",
  resumen:
    "Qué es el valor de referencia, dónde consultarlo, a quién le hace pagar más (sobre todo al comprador) y en qué se diferencia del valor catastral y del valor del suelo.",
  seoTitulo: "Valor de referencia del Catastro: cómo afecta al vender",
  seoDescripcion:
    "Qué es el valor de referencia, cómo consultarlo y recurrirlo, por qué afecta al ITP del comprador y a herencias, y dónde ver el valor catastral del suelo.",
  publicado: true,
  revisado: "2026-12-10",
  respuestaDirecta:
    "El valor de referencia es un valor que calcula cada año el Catastro para cada inmueble, a partir de los precios de las compraventas reales de la zona. Se usa como valor mínimo para pagar el Impuesto de Transmisiones (lo paga el comprador) y el de Sucesiones y Donaciones. En el IRPF del vendedor no se usa: tributas por el precio real de venta. Se consulta gratis en la Sede Electrónica del Catastro.",
  secciones: [
    {
      titulo: "Qué es el valor de referencia",
      parrafos: [
        "Lo fija la Dirección General del Catastro analizando los precios que los notarios comunican en las compraventas. Agrupa las viviendas por zonas con un valor medio y luego le aplica un factor de reducción del 0,9 para que no supere el valor de mercado.",
        "Se actualiza cada año. Los valores de 2027 ya están publicados: se aplican a las operaciones firmadas a partir del 1 de enero de 2027.",
      ],
    },
    {
      titulo: "Cómo consultarlo",
      pasos: true,
      lista: [
        "Entra en la Sede Electrónica del Catastro, en el apartado «Valor de referencia».",
        "Elige el año de la operación (el valor que cuenta es el de la fecha de la firma).",
        "Identifícate con certificado electrónico, DNI electrónico o Cl@ve.",
        "Busca el inmueble por su referencia catastral, que aparece en el recibo del IBI o en la escritura.",
      ],
      aviso:
        "Consúltalo antes de fijar el precio. Si vendes por debajo del valor de referencia, el comprador pagará el impuesto sobre el valor de referencia, no sobre el precio. Es un argumento que conviene conocer antes de negociar.",
    },
    {
      titulo: "A quién afecta (y a quién no)",
      lista: [
        "Al comprador de vivienda usada: el Impuesto de Transmisiones (ITP) se paga sobre el mayor entre el precio y el valor de referencia.",
        "A herederos y a quien recibe una donación: el Impuesto de Sucesiones y Donaciones se paga, como mínimo, sobre el valor de referencia.",
        "Al vendedor, en el IRPF, no directamente: la ganancia se calcula con el precio real que cobras. La ley del IRPF no usa el valor de referencia. Solo si vendieras claramente por debajo del valor de mercado, Hacienda podría tomar ese valor de mercado.",
        "Si heredaste el piso, sí te afecta de forma indirecta: el valor que se declaró en Sucesiones es tu valor de compra para el IRPF cuando vendas. Un valor alto en la herencia reduce la ganancia al vender.",
        "Si donas el piso, también te afecta como donante: en el IRPF se toma el valor del Impuesto de Donaciones como si fuera el precio de venta.",
      ],
      aviso:
        "Ejemplo: vendes por 200.000 € y el valor de referencia es 220.000 €. El comprador paga el ITP sobre 220.000 €. Tú declaras en el IRPF una venta de 200.000 €.",
    },
    {
      titulo: "Cómo recurrirlo",
      parrafos: [
        "No se puede recurrir el valor de referencia por sí solo, cuando quieras. Se discute al pagar el impuesto que lo usa: quien paga el ITP, Sucesiones o Donaciones lo liquida con ese valor y después pide la rectificación de su autoliquidación, o recurre la liquidación que le gire Hacienda.",
        "Hay que aportar pruebas de que el valor real es menor, por ejemplo un informe de tasación o fotos del estado de la vivienda. Hacienda pide un informe al Catastro, que es vinculante, y que confirma o corrige el valor.",
        "La rectificación se puede pedir mientras no haya prescrito el impuesto: cuatro años. El Tribunal Constitucional confirmó en febrero de 2026 que el sistema es válido porque permite esta prueba en contrario.",
      ],
    },
    {
      titulo: "Valor de referencia, valor catastral y valor del suelo",
      lista: [
        "Valor de referencia: se acerca al precio de mercado. Sirve para ITP, Sucesiones y Donaciones.",
        "Valor catastral: es más bajo y no puede superar el de mercado. Se usa para el IBI y para la imputación de rentas en el IRPF de las viviendas vacías o de uso propio que no son tu residencia.",
        "Valor catastral del suelo: es la parte del valor catastral que corresponde al terreno (la otra es la construcción). Es la base de la plusvalía municipal.",
      ],
      aviso:
        "¿Buscas una «calculadora del valor del suelo»? No hace falta: el valor catastral del suelo ya está calculado. Suele aparecer en el recibo del IBI, desglosado en suelo y construcción, y también en la consulta de datos protegidos de la Sede del Catastro. Con ese dato, nuestra calculadora de plusvalía municipal te dice cuánto pagarías al vender.",
    },
  ],
  faqs: [
    {
      pregunta: "¿Qué es el valor de referencia del Catastro?",
      respuesta:
        "Un valor que el Catastro fija cada año para cada inmueble a partir de las compraventas reales de la zona, con una reducción para que no supere el valor de mercado. Es la base mínima del ITP, Sucesiones y Donaciones.",
    },
    {
      pregunta: "¿El valor de referencia afecta al vendedor?",
      respuesta:
        "En el IRPF de una venta normal, no: tributas por el precio real. A quien afecta es al comprador, que paga el ITP sobre el valor de referencia si es mayor que el precio. Sí afecta si donas o si heredaste el piso.",
    },
    {
      pregunta: "¿Cómo puedo saber el valor de referencia de mi casa?",
      respuesta:
        "En la Sede Electrónica del Catastro, apartado «Valor de referencia», identificándote con certificado digital, DNI electrónico o Cl@ve y con la referencia catastral del inmueble.",
    },
    {
      pregunta: "¿Dónde veo el valor catastral del suelo?",
      respuesta:
        "Suele venir en el recibo del IBI, separado del valor de la construcción. También puedes verlo en la Sede del Catastro con tus datos de acceso. Es el dato que se usa para la plusvalía municipal.",
    },
    {
      pregunta: "¿Se puede recurrir el valor de referencia?",
      respuesta:
        "Sí, pero solo al pagar el impuesto: pidiendo la rectificación de tu autoliquidación o recurriendo la liquidación de Hacienda, con pruebas de que el valor real es menor.",
    },
  ],
  fuentes: [
    { nombre: "Ley del Catastro Inmobiliario (disposición final 3ª): valor de referencia", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2004-4163#df" },
    { nombre: "Ley del Catastro Inmobiliario (arts. 22 y 23): valor catastral", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2004-4163#a22" },
    { nombre: "Orden HFP/1104/2021: factor de minoración 0,9", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2021-16584" },
    { nombre: "Ley del ITP y AJD (art. 10): base imponible e impugnación", url: "https://www.boe.es/buscar/act.php?id=BOE-A-1993-25359#a10" },
    { nombre: "Ley General Tributaria (arts. 66 y 120.3): prescripción y rectificación de autoliquidaciones", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23186#a120" },
    { nombre: "Ley del Impuesto sobre Sucesiones y Donaciones (art. 9)", url: "https://www.boe.es/buscar/act.php?id=BOE-A-1987-28141#a9" },
    { nombre: "Ley del IRPF (arts. 35 y 36): valor de venta y de adquisición", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2006-20764#a35" },
    { nombre: "Ley de Haciendas Locales (art. 107): base de la plusvalía municipal", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2004-4214#a107" },
    { nombre: "Tribunal Constitucional, Sentencia 13/2026 (BOE)", url: "https://www.boe.es/buscar/doc.php?id=BOE-A-2026-6480" },
    { nombre: "Sede Electrónica del Catastro: valor de referencia", url: "https://www.sedecatastro.gob.es/Accesos/SECAccvr.aspx" },
  ],
  relacionadas: ["impuestos-vender-piso-irpf", "vender-piso-heredado", "vender-casa-padres-mayores", "documentos-para-vender-un-piso"],
  enlazarCalculadora: true,
  pendiente: [
    "Confirmar en la Sede del Catastro que el buscador permite buscar por referencia catastral y descargar un certificado del valor de referencia (no se ha podido ver tras el acceso con Cl@ve).",
    "El desglose suelo/construcción en el recibo del IBI depende de cada ayuntamiento: se ha redactado con «suele aparecer».",
  ],
};
