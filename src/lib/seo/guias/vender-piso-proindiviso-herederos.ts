import type { Guia } from "./tipos";

/** Verificado 2026-12-10: Código Civil arts. 399, 400, 404, 1062, 1067,
 * 1522 y 1524 (texto consolidado BOE); LEC arts. 249.2 y 250.2 (juicio
 * ordinario por encima de 15.000 €, tras RDL 6/2023); LO 1/2025 de eficiencia
 * del Servicio Público de Justicia arts. 2, 5 y 7 (MASC como requisito de
 * procedibilidad en lo civil); Ley 5/2012 de mediación; TRLITPAJD arts. 7.2.B
 * (excesos de adjudicación del art. 1062 CC no tributan por TPO) y 31.2 (AJD);
 * STS 1484/2018, de 9 de octubre (base de AJD = parte que se adquiere);
 * DLeg 1/2010 Madrid (AJD 0,75 %) y Ley 8/2013 CLM art. 21.1 (AJD 1,5 %),
 * mismos datos que la guía de divorcio; AEAT cuadro extinción de condominio. */
export const venderPisoProindivisoHerederos: Guia = {
  slug: "vender-piso-proindiviso-herederos",
  titulo: "Vender un piso heredado cuando un hermano no quiere vender",
  resumen:
    "Qué es el proindiviso y qué puedes hacer si un heredero se niega a vender: comprarle su parte, vender solo la tuya o pedir la división judicial.",
  seoTitulo: "Piso heredado y un hermano no quiere vender: opciones",
  seoDescripcion:
    "Piso heredado en proindiviso y un hermano no quiere vender: acuerdo, extinción de condominio e impuestos, vender tu parte, retracto y división judicial.",
  publicado: true,
  revisado: "2026-12-10",
  respuestaDirecta:
    "Nadie está obligado a seguir siendo copropietario: si un hermano no quiere vender, puedes pedir la división del piso en cualquier momento. Como un piso no se puede partir, las salidas son que uno compre la parte de los demás, vender solo tu parte o, si no hay acuerdo, ir al juzgado para que se venda en subasta y se reparta el dinero. La vía judicial es la última opción: es lenta, cara y en subasta se suele vender por menos de lo que se lograría de mutuo acuerdo.",
  secciones: [
    {
      titulo: "Qué es el proindiviso",
      parrafos: [
        "Cuando varios hermanos heredan un piso a partes iguales, el piso es de todos a la vez: cada uno tiene un porcentaje, pero no una habitación concreta. Eso es el proindiviso o copropiedad.",
        "Para vender el piso entero hace falta la firma de todos. Por eso basta con que uno no quiera para que la venta se bloquee. La ley da una salida: ningún copropietario está obligado a seguir en la comunidad y cualquiera puede pedir la división cuando quiera. Solo se puede pactar no dividir durante un máximo de diez años, prorrogables con un nuevo acuerdo.",
      ],
    },
    {
      titulo: "Opción 1: que uno se quede el piso (extinción de condominio)",
      parrafos: [
        "Es la salida más habitual. Uno de los hermanos se queda el piso entero y paga a los demás su parte en dinero. El Código Civil la prevé expresamente cuando la cosa no se puede dividir.",
      ],
      lista: [
        "Se firma ante notario y se inscribe en el Registro de la Propiedad.",
        "Impuestos: no se paga Transmisiones Patrimoniales, sino Actos Jurídicos Documentados. Según el Tribunal Supremo, solo sobre el valor de la parte que se adquiere, no sobre el piso entero: 0,75 % en Madrid y 1,5 % en Castilla-La Mancha.",
        "IRPF: quien se queda el piso no tiene ganancia. Según Hacienda, quien sale cobrando en dinero puede tener una ganancia si el piso vale más que cuando se heredó.",
      ],
      aviso:
        "Ojo si solo sale un hermano y los demás siguen siendo copropietarios entre ellos. Hacienda puede tratarlo como una compraventa y aplicar el impuesto de transmisiones, que es bastante más caro. Pide al notario que lo revise antes de firmar.",
    },
    {
      titulo: "Opción 2: vender solo tu parte",
      parrafos: [
        "Cada copropietario puede vender su porcentaje sin permiso de los demás. El problema es encontrar comprador: pocos particulares quieren media casa que no pueden usar. Suelen comprar inversores especializados, y pagan bastante menos que la parte proporcional del valor del piso.",
      ],
      lista: [
        "Si vendes tu parte a alguien de fuera, tus hermanos pueden quedársela pagando el mismo precio (retracto de comuneros). Tienen nueve días desde que la venta se inscribe en el Registro o, si no se inscribe, desde que se enteran.",
        "Si la herencia aún no se ha repartido y vendes tus derechos hereditarios a un extraño, los demás herederos pueden quedarse en su lugar devolviendo el precio. Tienen un mes desde que se les comunica.",
      ],
    },
    {
      titulo: "Opción 3: la división judicial y la subasta",
      pasos: true,
      lista: [
        "Antes de demandar hay que intentar una negociación: mediación, conciliación, una oferta vinculante o una negociación entre abogados. Desde 2025 es requisito para que el juzgado admita la demanda.",
        "Si no hay acuerdo, se presenta una demanda de división de la cosa común. Con la mayoría de pisos, por cuantía, va por juicio ordinario.",
        "Si el juez declara que el piso no se puede dividir y nadie se lo adjudica pagando a los demás, se acuerda su venta en pública subasta.",
        "En una herencia, basta con que un solo heredero pida la subasta con postores de fuera para que se haga así.",
        "Con lo obtenido se pagan los gastos y se reparte el resto según el porcentaje de cada uno.",
      ],
      aviso:
        "La subasta casi siempre consigue menos que una venta normal, y entre abogados, procurador y tiempo, todos pierden. Amenazar con ella suele servir más para desbloquear un acuerdo que para llegar hasta el final.",
    },
    {
      titulo: "Cómo desbloquear el acuerdo",
      lista: [
        "Una valoración independiente del piso: la mayoría de los bloqueos son por precio, no por vender o no vender.",
        "Poner sobre la mesa los gastos: mientras nadie vende, todos siguen pagando IBI, comunidad y seguros en proporción a su parte.",
        "Ofrecer al hermano que no quiere vender la opción de comprar él primero, al precio de la valoración.",
        "Acudir a un mediador: sirve, además, como el intento de negociación previo que exige la ley antes de ir al juzgado.",
      ],
    },
  ],
  faqs: [
    {
      pregunta: "¿Me pueden obligar a vender un piso heredado?",
      respuesta:
        "Sí. Ningún copropietario está obligado a seguir en la comunidad. Si no hay acuerdo y el piso no se puede dividir, cualquiera puede pedir al juzgado que se venda y se reparta el dinero.",
    },
    {
      pregunta: "¿Puedo vender mi parte de un piso heredado sin permiso de mis hermanos?",
      respuesta:
        "Sí, puedes vender tu porcentaje sin su consentimiento. Pero tus hermanos tienen derecho a quedársela por el mismo precio en los nueve días siguientes a la inscripción de la venta (o a enterarse de ella).",
    },
    {
      pregunta: "¿Cuánto cuesta quedarse con la parte de mis hermanos?",
      respuesta:
        "Además del notario y el registro, el impuesto de actos jurídicos documentados sobre el valor de la parte que adquieres: 0,75 % en Madrid y 1,5 % en Castilla-La Mancha. Si solo sale uno y los demás siguen en copropiedad, consulta antes: puede tributar como compraventa.",
    },
    {
      pregunta: "¿Hace falta mediación antes de pedir la división judicial?",
      respuesta:
        "Hay que intentar antes algún medio de negociación: mediación, conciliación, una oferta vinculante o la negociación entre abogados. Sin ese intento, el juzgado no admite la demanda.",
    },
  ],
  fuentes: [
    { nombre: "Código Civil (arts. 399, 400 y 404): copropiedad y división", url: "https://www.boe.es/buscar/act.php?id=BOE-A-1889-4763#art400" },
    { nombre: "Código Civil (arts. 1062 y 1067): división de la herencia", url: "https://www.boe.es/buscar/act.php?id=BOE-A-1889-4763#art1062" },
    { nombre: "Código Civil (arts. 1522 y 1524): retracto de comuneros", url: "https://www.boe.es/buscar/act.php?id=BOE-A-1889-4763#art1522" },
    { nombre: "Ley de Enjuiciamiento Civil (art. 249): juicio ordinario", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2000-323#a249" },
    { nombre: "Ley Orgánica 1/2025 (art. 5): negociación previa obligatoria", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2025-76#a5" },
    { nombre: "Ley 5/2012, de mediación en asuntos civiles y mercantiles", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2012-9112" },
    { nombre: "Ley del ITP y AJD (arts. 7 y 31)", url: "https://www.boe.es/buscar/act.php?id=BOE-A-1993-25359#a7" },
    { nombre: "Comunidad de Madrid, DLeg 1/2010 (art. 36): AJD", url: "https://www.boe.es/buscar/act.php?id=BOCM-m-2010-90068#a36" },
    { nombre: "Castilla-La Mancha, Ley 8/2013 (art. 21): AJD", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2014-1368#a21" },
    { nombre: "Agencia Tributaria: extinción de condominio y excesos de adjudicación", url: "https://sede.agenciatributaria.gob.es/Sede/ayuda/manuales-videos-folletos/manuales-practicos/irpf-2025/c11-ganancias-perdidas-patrimoniales/cuadro-excesos-adjudicacion-extincion-condominio.html" },
  ],
  relacionadas: ["vender-piso-heredado", "vender-piso-divorcio", "vender-casa-padres-mayores"],
  enlazarCalculadora: true,
  pendiente: [
    "Duración y coste orientativos de un procedimiento de división de cosa común y de la subasta: no hay fuente oficial por partido judicial; no se dan cifras.",
    "Disolución parcial (sale un hermano y los demás siguen en copropiedad): confirmar con el notario o asesor el criterio actual de Hacienda y del Supremo sobre TPO frente a AJD antes de dar tipos.",
    "Si la adjudicación a un heredero con compensación se hace en la propia partición de la herencia (no después), el tratamiento fiscal puede variar; no se detalla.",
    "Plusvalía municipal en la extinción de condominio entre herederos: no se afirma nada; depende del caso y del ayuntamiento.",
    "Diferencias prácticas entre subasta judicial y subasta notarial voluntaria: no incluidas.",
  ],
};
