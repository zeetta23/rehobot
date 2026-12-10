import type { Guia } from "./tipos";

/** Verificado 2026-12-10: Fotocasa, nota de prensa de 26-11-2026 «Los
 * anuncios de compraventa de vivienda duran cada vez menos…» (datos 2026:
 * media 132 días, mediana 74, 25 % más rápido 24 días; Madrid capital media
 * 82 días y 18 días el 25 % más rápido; sin dato de Guadalajara). Ley 5/2019
 * de crédito inmobiliario arts. 14.1 (FEIN, FiAE y proyecto de contrato con
 * 10 días naturales de antelación; FEIN = oferta vinculante mínimo 10 días) y
 * 15 (acta notarial previa, como tarde el día anterior a la firma). Código
 * Civil art. 1454 (arras penitenciales). LPH art. 9.1.e (certificado de deudas
 * con la comunidad, emitido en 7 días naturales). RD 390/2021 arts. 15 y 17
 * (certificado energético en la venta y en los anuncios). No existe estadística
 * oficial (INE, Registradores, Notariado) de tiempo de venta por municipio. */
export const cuantoTardaEnVenderseUnPiso: Guia = {
  slug: "cuanto-tarda-en-venderse-un-piso",
  titulo: "¿Cuánto tarda en venderse un piso? Plazos reales y qué los alarga",
  resumen:
    "Lo que dicen los datos publicados, las fases de una venta con sus plazos (documentos, visitas, arras, hipoteca y notaría) y qué hace que se alargue.",
  seoTitulo: "¿Cuánto tarda en venderse un piso? Plazos reales 2026",
  seoDescripcion:
    "Cuánto se tarda en vender un piso en 2026: datos de Fotocasa para España y Madrid, plazos de arras, hipoteca y notaría, y qué alarga la venta.",
  publicado: true,
  revisado: "2026-12-10",
  respuestaDirecta:
    "Según Fotocasa, en 2026 los anuncios de venta de vivienda han estado publicados una media de 132 días, y la mitad de ellos 74 días o menos; en Madrid capital la media es de 82 días. A eso hay que sumar el tiempo entre la reserva y la firma en notaría, que depende sobre todo de la hipoteca del comprador: la ley obliga a que reciba la oferta del banco al menos 10 días naturales antes de firmar. Un piso bien preparado y a precio de mercado se vende bastante más rápido que la media.",
  secciones: [
    {
      titulo: "Qué dicen los datos publicados",
      lista: [
        "Fotocasa (datos de 2026, publicados el 26 de noviembre de 2026): los anuncios de compraventa permanecen publicados una media de 132 días, frente a 237 en 2023. La mediana es de 74 días y el 25 % de anuncios más rápidos sale en 24 días.",
        "Madrid capital: media de 82 días, y el 25 % más rápido sale del portal en 18 días.",
        "Guadalajara: el estudio no da un dato propio para la ciudad ni para la provincia.",
      ],
      aviso:
        "Ojo: estos datos miden cuánto tiempo está publicado un anuncio, no cuánto se tarda en cobrar. Un anuncio se retira al reservarse el piso, pero también si el dueño desiste. Y no existe una estadística oficial de tiempo de venta por municipio.",
    },
    {
      titulo: "Las fases de una venta y sus plazos",
      enlaces: [
        { texto: "Documentos para vender un piso", href: "/guias/documentos-para-vender-un-piso" },
      ],
      pasos: true,
      lista: [
        "Preparación (días o semanas): nota simple del Registro, certificado energético (obligatorio para anunciar y para vender), último recibo del IBI y certificado de deudas de la comunidad, que el administrador debe emitir en un máximo de siete días naturales.",
        "Anuncio y visitas: es la fase más variable. Las primeras semanas concentran la mayoría del interés.",
        "Oferta y arras: cuando hay acuerdo, se firma un contrato de arras con el plazo para ir al notario. Si es de arras penitenciales, el comprador que se echa atrás las pierde y el vendedor que se echa atrás las devuelve dobladas.",
        "Hipoteca del comprador: el banco tasa el piso y aprueba el préstamo. Después debe entregarle la oferta vinculante (FEIN) y el resto de documentos al menos 10 días naturales antes de firmar.",
        "Notaría: el comprador acude antes al notario para el acta de transparencia de la hipoteca, como tarde el día anterior. El día de la firma se cobra, se cancela la hipoteca del vendedor si la hay y se entregan las llaves.",
      ],
    },
    {
      titulo: "Qué alarga la venta",
      lista: [
        "Un precio por encima de lo que tasa el banco: el comprador no consigue la hipoteca y la operación se cae después de semanas.",
        "Fotos y anuncio flojos: si el anuncio no destaca en las primeras semanas, pierde visibilidad.",
        "Papeles pendientes: herencia sin aceptar o sin inscribir, obras o ampliaciones que no constan en el Registro, falta del certificado energético.",
        "Cargas: embargos, hipotecas antiguas sin cancelar en el Registro o deudas con la comunidad.",
        "Situaciones especiales: piso alquilado u ocupado, vivienda protegida que necesita visado o autorización, o propietarios que no se ponen de acuerdo.",
      ],
      aviso:
        "Si tu piso lleva meses anunciado sin ofertas, el problema casi nunca es la época del año. Revisa precio, anuncio y documentación: te lo contamos en la guía «Mi piso no se vende».",
    },
    {
      titulo: "Cómo acortar los plazos",
      enlaces: [
        { texto: "Pide una valoración con ventas reales de tu zona", href: "/vender#valoracion" },
        { texto: "Mi piso no se vende: qué hacer", href: "/guias/mi-piso-no-se-vende" },
      ],
      lista: [
        "Prepara los documentos antes de anunciar: así la firma no espera a que llegue un certificado.",
        "Fija el precio con ventas reales de tu zona, no con lo que piden otros anuncios.",
        "Pacta en las arras un plazo realista para la hipoteca del comprador, y pregunta si ya tiene una aprobación previa del banco.",
        "Si tienes hipoteca, pide al banco el certificado de deuda pendiente con tiempo para cancelarla en la notaría.",
      ],
    },
  ],
  faqs: [
    {
      pregunta: "¿Cuánto se tarda en vender un piso en Madrid?",
      respuesta:
        "Según Fotocasa, en 2026 los anuncios de venta en Madrid capital estuvieron publicados una media de 82 días. A eso se suma el tiempo de la hipoteca del comprador y la firma en notaría.",
    },
    {
      pregunta: "¿Cuánto tiempo pasa desde las arras hasta la escritura?",
      respuesta:
        "El que se pacte en el contrato de arras. Si el comprador necesita hipoteca, la ley exige que el banco le entregue la oferta vinculante al menos 10 días naturales antes de firmar, además del tiempo de tasación y aprobación.",
    },
    {
      pregunta: "¿Qué documentos necesito para vender mi piso?",
      respuesta:
        "Escritura, nota simple, certificado energético, último recibo del IBI y certificado de la comunidad de estar al corriente. Si hay hipoteca, el certificado de deuda del banco para cancelarla en la firma.",
    },
    {
      pregunta: "¿Por qué mi piso tarda tanto en venderse?",
      respuesta:
        "Casi siempre por precio, anuncio o papeles. Si hay visitas pero no ofertas, suele ser el precio; si no hay ni llamadas, el anuncio o las fotos.",
    },
  ],
  fuentes: [
    { nombre: "Fotocasa: tiempo de publicación de los anuncios de compraventa (nota de prensa, 26-11-2026)", url: "https://prensa.fotocasa.es/los-anuncios-de-compraventa-de-vivienda-duran-cada-vez-menos-y-el-25-desaparecen-de-fotocasa-en-solo-24-dias/" },
    { nombre: "Ley 5/2019, de crédito inmobiliario (art. 14): documentos 10 días antes", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2019-3814#a14" },
    { nombre: "Ley 5/2019, de crédito inmobiliario (art. 15): acta notarial previa", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2019-3814#a15" },
    { nombre: "Código Civil (art. 1454): arras", url: "https://www.boe.es/buscar/act.php?id=BOE-A-1889-4763#art1454" },
    { nombre: "Ley de Propiedad Horizontal (art. 9): certificado de deudas con la comunidad", url: "https://www.boe.es/buscar/act.php?id=BOE-A-1960-10906#anoveno" },
    { nombre: "Real Decreto 390/2021, de certificación energética", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2021-9176" },
  ],
  relacionadas: ["mi-piso-no-se-vende", "vender-piso-con-hipoteca", "vender-piso-heredado", "vender-para-comprar-otra-vivienda"],
  pendiente: [
    "Datos de idealista sobre «ventas exprés» y tiempo en el mercado (informes trimestrales de 2026): la web bloquea la descarga automática y no se han podido verificar en la fuente; no se citan.",
    "Estudio Fotocasa Research «Experiencia en compraventa» (reparto de vendedores por meses que tardaron): solo visto en prensa secundaria; no se cita.",
    "Sin dato publicado de tiempo de venta para Guadalajara ni para los municipios del Corredor del Henares.",
    "Duración típica de la tasación y aprobación de la hipoteca: no hay fuente oficial; no se da cifra.",
  ],
};
