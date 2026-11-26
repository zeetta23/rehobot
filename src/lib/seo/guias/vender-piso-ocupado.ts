import type { Guia } from "./tipos";

/** Verificado 2026-11-26: LEC arts. 250.1.2º y 4º, 437.3 bis, 441.1 bis
 * (Ley 5/2018); Código Penal arts. 202 y 245; LECrim art. 795.1.2ª i) y j)
 * (LO 1/2025, desde 3-4-2025); RDL 11/2020 (suspensiones expiradas
 * 31-12-2025); RDL 29/2026 art. 2 y DT 2ª (nuevo régimen hasta 31-12-2030).
 * NO CONFIRMADO (no publicar): si el art. 2 RDL 29/2026 alcanza a los
 * procedimientos por ocupación; descuento típico de un piso ocupado. */
export const venderPisoOcupado: Guia = {
  slug: "vender-piso-ocupado",
  titulo: "Vender un piso ocupado",
  resumen:
    "Recuperarlo primero o venderlo ocupado: las vías legales para recuperar la posesión, cuánto pueden tardar y qué implica vender con ocupantes.",
  seoTitulo: "Vender un piso ocupado: recuperarlo o venderlo así",
  seoDescripcion:
    "Qué hacer con un piso ocupado: vías legales para recuperarlo (juicio civil rápido, denuncia penal, juicio rápido desde 2025) o venderlo ocupado a un inversor. Lo que cambió en 2025 y 2026.",
  publicado: false,
  revisado: "2026-11-26",
  respuestaDirecta:
    "Tienes dos caminos: recuperar primero la vivienda por la vía judicial y venderla libre, que es como obtendrás el mejor precio, o venderla ocupada a un inversor que asume el problema a cambio de pagar menos. Ninguna ley prohíbe vender un piso ocupado. Para recuperarlo, los particulares tienen un procedimiento civil rápido desde 2018 y, desde abril de 2025, la ocupación de viviendas puede tramitarse por juicio rápido penal.",
  secciones: [
    {
      titulo: "Vías para recuperar la vivienda",
      lista: [
        "Procedimiento civil de recuperación de la posesión (la llamada «ley de desahucio exprés»): para propietarios particulares, entidades sin ánimo de lucro y viviendas sociales públicas. Se puede presentar contra «ocupantes desconocidos»; tienen 5 días para enseñar un título y, si no lo hacen, el juez ordena el desalojo.",
        "Desahucio por precario: cuando alguien vive en la casa sin pagar porque se le permitió y ya no se le permite (por ejemplo, un familiar).",
        "Vía penal: entrar o quedarse en una vivienda ajena es allanamiento de morada (prisión de 6 meses a 2 años); ocupar un inmueble que no es morada es usurpación. Desde el 3 de abril de 2025 ambos delitos pueden tramitarse por juicio rápido.",
      ],
      aviso:
        "Nunca intentes sacar a los ocupantes por tu cuenta (cambiar la cerradura con ellos dentro, cortar suministros): puedes acabar tú denunciado. Hazlo siempre con abogado y por la vía judicial.",
    },
    {
      titulo: "Si los ocupantes son vulnerables",
      parrafos: [
        "La suspensión de desahucios aprobada en la pandemia terminó el 31 de diciembre de 2025. Desde octubre de 2026 rige un nuevo régimen hasta 2030, en el que el juzgado pide a los servicios sociales una alternativa habitacional y puede suspender temporalmente el procedimiento.",
        "Importante para particulares: la vulnerabilidad del ocupante no prevalece cuando quien reclama es una persona física con dos viviendas o menos. Cada caso depende del tipo de procedimiento, así que consúltalo con tu abogado.",
      ],
    },
    {
      titulo: "Vender el piso ocupado",
      lista: [
        "Es legal: no hay ninguna norma que lo prohíba.",
        "El comprador asume la ocupación y el procedimiento para recuperarla, así que suelen ser inversores especializados.",
        "El precio será claramente inferior al de una vivienda libre: el comprador descuenta el tiempo, el coste del procedimiento y el riesgo.",
        "Deja por escrito en el contrato la situación de la vivienda, para que el comprador no pueda reclamarte después.",
      ],
    },
    {
      titulo: "¿Qué conviene más?",
      parrafos: [
        "Si puedes esperar y el procedimiento es claro (por ejemplo, ocupantes sin ningún título contra un propietario particular), recuperar la vivienda y venderla libre casi siempre te deja más dinero. Si necesitas liquidez ya o el caso es complejo, vender a un inversor te quita el problema. Te ayudamos a comparar las dos opciones con números.",
      ],
    },
  ],
  faqs: [
    {
      pregunta: "¿Se puede vender un piso ocupado?",
      respuesta:
        "Sí, no hay ninguna ley que lo prohíba. El comprador, normalmente un inversor, asume la ocupación y el procedimiento para recuperarla, y por eso paga menos que por una vivienda libre.",
    },
    {
      pregunta: "¿Cuánto se tarda en recuperar un piso ocupado?",
      respuesta:
        "Depende de la vía y del juzgado. Los particulares tienen un procedimiento civil rápido en el que los ocupantes disponen de 5 días para acreditar un título, y desde abril de 2025 la ocupación puede tramitarse por juicio rápido penal.",
    },
    {
      pregunta: "¿Pueden suspender el desalojo si los ocupantes son vulnerables?",
      respuesta:
        "Existe un régimen de suspensión hasta 2030, pero la vulnerabilidad del ocupante no prevalece cuando el propietario es una persona física con dos viviendas o menos. Consúltalo con tu abogado para tu caso.",
    },
  ],
  fuentes: [
    { nombre: "Ley de Enjuiciamiento Civil (arts. 250, 437 y 441)", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2000-323#a250" },
    { nombre: "Código Penal (arts. 202 y 245)", url: "https://www.boe.es/buscar/act.php?id=BOE-A-1995-25444#a202" },
    { nombre: "Ley de Enjuiciamiento Criminal (art. 795): juicio rápido", url: "https://www.boe.es/buscar/act.php?id=BOE-A-1882-6036#a795" },
    { nombre: "Real Decreto-ley 29/2026 (art. 2): nuevo régimen de suspensiones", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2026-20823#a2" },
  ],
  relacionadas: ["vender-piso-con-inquilino", "mi-piso-no-se-vende", "vender-piso-heredado"],
  pendiente: ["Revisar con Anderson; si ofrece «venta rápida a inversor», enlazarla aquí"],
};
