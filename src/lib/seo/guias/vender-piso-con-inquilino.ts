import type { Guia } from "./tipos";

/** Verificado 2026-11-26: LAU arts. 14, 25 (25.8 modificado por art. 3.15
 * RDL 29/2026, vigente desde 8-10-2026, convalidado 12-11-2026) y 36.4;
 * LIRPF arts. 35.1 y 38.1; RIRPF art. 40.1.
 * NO CONFIRMADO (no publicar): validez de renuncias firmadas antes del
 * 8-10-2026. */
export const venderPisoConInquilino: Guia = {
  slug: "vender-piso-con-inquilino",
  titulo: "Vender un piso con inquilino",
  resumen:
    "Se puede vender alquilado: el comprador se queda con el contrato. Cómo funciona el derecho de compra preferente del inquilino tras la reforma de 2026.",
  seoTitulo: "Vender un piso con inquilino: tanteo, retracto y contrato",
  seoDescripcion:
    "Cómo vender un piso alquilado: el comprador se subroga en el contrato, derecho de tanteo y retracto del inquilino (sin renuncia posible desde octubre de 2026), fianza e IRPF.",
  publicado: false,
  revisado: "2026-11-26",
  respuestaDirecta:
    "Puedes vender un piso con inquilino: el comprador se queda con el contrato de alquiler y debe respetarlo al menos durante los primeros cinco años (siete si el casero era una empresa). Antes de vender tienes que ofrecérselo al inquilino al mismo precio, que tiene 30 días para decidir. Desde el 8 de octubre de 2026 ya no se puede pactar en el contrato que el inquilino renuncie a ese derecho.",
  secciones: [
    {
      titulo: "El comprador se queda con el contrato",
      lista: [
        "El nuevo propietario ocupa tu lugar como casero, con los mismos derechos y obligaciones.",
        "Tiene que respetar el alquiler durante los primeros cinco años de contrato (siete si el anterior casero era una persona jurídica), esté o no inscrito en el Registro.",
        "Si el contrato pactaba una duración mayor, el comprador queda obligado a toda ella, salvo que esté protegido por el Registro; en ese caso solo respeta los cinco o siete años y el vendedor indemniza al inquilino con una mensualidad por cada año que quedara.",
        "La fianza pasa al comprador, que será quien la devuelva al terminar el contrato.",
      ],
    },
    {
      titulo: "El derecho de compra preferente del inquilino",
      pasos: true,
      lista: [
        "Antes de vender, notifica al inquilino de forma fehaciente (burofax o notario) el precio y las condiciones.",
        "Tiene 30 días naturales para decidir si compra en esas condiciones (derecho de tanteo).",
        "Si no compra, puedes vender a otro al mismo precio o más caro en los 180 días siguientes.",
        "Si no le avisaste, o vendiste más barato o en mejores condiciones, el inquilino puede comprarle el piso al nuevo dueño en los 30 días siguientes a enterarse con copia de la escritura (derecho de retracto).",
      ],
      aviso:
        "Novedad: desde el 8 de octubre de 2026 la ley prohíbe pactar que el inquilino renuncie a este derecho. Si tu contrato es anterior e incluye una renuncia, consulta antes de vender cómo te afecta.",
    },
    {
      titulo: "Precio y comprador",
      parrafos: [
        "Un piso alquilado interesa sobre todo a inversores, que lo valoran por la rentabilidad del alquiler más que por el precio de la zona. Si el inquilino está a punto de terminar el contrato, a veces conviene esperar y vender libre a un comprador que vaya a vivir en él.",
      ],
    },
    {
      titulo: "IRPF al vender un piso alquilado",
      parrafos: [
        "No se aplica la exención por reinversión en vivienda habitual, porque no es tu vivienda habitual. Además, las amortizaciones que te correspondían como gasto del alquiler reducen el valor de compra a efectos del cálculo, aunque no las hayas deducido, y eso aumenta la ganancia.",
      ],
    },
  ],
  faqs: [
    {
      pregunta: "¿Se puede vender un piso con inquilino dentro?",
      respuesta:
        "Sí. El comprador se queda con el contrato de alquiler y debe respetarlo al menos durante los primeros cinco años de contrato (siete si el casero era una empresa).",
    },
    {
      pregunta: "¿Tengo que ofrecerle el piso a mi inquilino?",
      respuesta:
        "Sí. Tienes que notificarle de forma fehaciente el precio y las condiciones; tiene 30 días naturales para decidir. Si no lo haces, puede comprárselo después al nuevo dueño (retracto).",
    },
    {
      pregunta: "¿Puede el inquilino renunciar al derecho de compra preferente?",
      respuesta:
        "Desde el 8 de octubre de 2026, la ley no permite pactar esa renuncia en el contrato de alquiler.",
    },
  ],
  fuentes: [
    { nombre: "Ley de Arrendamientos Urbanos (arts. 14, 25 y 36)", url: "https://www.boe.es/buscar/act.php?id=BOE-A-1994-26003#a25" },
    { nombre: "Real Decreto-ley 29/2026 (art. 3.15): fin de la renuncia al derecho preferente", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2026-20823#a3" },
    { nombre: "Ley del IRPF (arts. 35 y 38)", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2006-20764#a35" },
    { nombre: "Reglamento del IRPF (art. 40): amortización mínima", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2007-6820#a40" },
  ],
  relacionadas: ["vender-piso-ocupado", "mi-piso-no-se-vende", "vender-piso-heredado"],
  enlazarCalculadora: true,
  pendiente: ["Confirmar con un abogado cómo afectan las renuncias firmadas antes del 8-10-2026"],
};
