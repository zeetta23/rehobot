import type { MunicipioSEO } from "./tipos";

const MIVAU_XLS = "https://cdn.transportes.gob.es/estadistica/BoletinOnline2/35103500.xls";
const ORDENANZAS_2026 =
  "https://contribuyente.ayto-alcaladehenares.es/wp-content/uploads/2026/10/ORDENANZAS-2026.pdf";
const PORTAL_PLUSVALIA =
  "https://contribuyente.ayto-alcaladehenares.es/impuesto-sobre-el-incremento-del-valor-de-los-terrenos-de-naturaleza-urbana/";

/**
 * Fuentes verificadas el 2026-11-26:
 * - Precio: MIVAU, "Valor tasado medio de vivienda libre de los municipios
 *   mayores de 25.000 habitantes", hojas T2A2026 y T2A2025 del Excel.
 *   Alcalá: 2.942,2 €/m² (2T 2026, 587 tasaciones) vs 2.445,2 (2T 2025).
 *   Hasta 5 años: 3.580,8 €/m² (102 tasaciones). 3T 2026 aplazado por MIVAU.
 * - Plusvalía: Ordenanza Fiscal nº 7 (texto consolidado 2026): art. 14 tipo
 *   24 %; art. 8.3 coeficientes máximos estatales actualizados; art. 6
 *   bonificación 95 % herencias; art. 17.2 plazos.
 * - Población: INE, cifras oficiales a 1-1-2025 (tabla 2881).
 */
export const alcalaDeHenares: MunicipioSEO = {
  slug: "alcala-de-henares",
  nombre: "Alcalá de Henares",
  provincia: "Madrid",
  publicado: true,
  revisado: "2026-11-26",

  seoTitulo: "Vender piso en Alcalá de Henares: precio y tasación 2026",
  seoDescripcion:
    "Valor medio del m² en Alcalá de Henares (2.942 €/m², +20,3 % en un año), plusvalía municipal al 24 % y cómo vender tu piso al precio correcto.",

  respuestaDirecta:
    "En Alcalá de Henares el valor tasado medio de la vivienda libre fue de 2.942 €/m² en el segundo trimestre de 2026, un 20,3 % más que un año antes, según el Ministerio de Vivienda. Para vender bien hay que fijar un precio de salida que la tasación del banco del comprador pueda respaldar, tener la documentación lista y prever la plusvalía municipal, que aquí tiene un tipo del 24 %.",

  poblacion: {
    valor: 203208,
    periodo: "1 de enero de 2025",
    fuente: "INE",
    url: "https://www.ine.es/jaxiT3/Tabla.htm?t=2881",
  },

  precio: {
    etiqueta: "Valor tasado medio (vivienda libre)",
    m2: {
      valor: 2942.2,
      periodo: "2.º trimestre 2026",
      fuente: "Ministerio de Vivienda (valor tasado)",
      url: MIVAU_XLS,
    },
    variacionAnualPct: {
      valor: 20.3,
      periodo: "2T 2026 frente a 2T 2025",
      fuente: "Ministerio de Vivienda (valor tasado)",
      url: MIVAU_XLS,
    },
    complementario: {
      etiqueta: "Viviendas de hasta 5 años",
      valor: 3580.8,
      periodo: "2.º trimestre 2026",
      fuente: "Ministerio de Vivienda (valor tasado)",
      url: MIVAU_XLS,
    },
    nota:
      "Es el valor medio que dieron las sociedades de tasación (las que trabajan para los bancos) en 587 tasaciones de vivienda libre en Alcalá durante el trimestre. No es el precio de los anuncios de los portales, que suele ser más alto, sino una referencia de lo que un banco considera que vale la vivienda.",
  },

  contexto: [
    {
      titulo: "El precio ha subido mucho en un año",
      texto:
        "El valor tasado medio pasó de 2.445 €/m² en el segundo trimestre de 2025 a 2.942 €/m² en el mismo trimestre de 2026. Es una buena noticia si vendes, pero también significa que muchos propietarios toman como referencia anuncios todavía más altos. El precio que de verdad cierra una venta es el que el comprador puede financiar.",
    },
    {
      titulo: "Obra nueva y segunda mano no valen lo mismo",
      texto:
        "En el mismo trimestre, las viviendas de hasta 5 años se tasaron de media en 3.581 €/m² y las de más de 5 años en 2.898 €/m². Si tu piso tiene años, compararlo con promociones nuevas del Ensanche o Espartales lleva a un precio de salida que el mercado no acepta.",
    },
    {
      titulo: "Bien comunicada con Madrid",
      texto:
        "Alcalá tiene tres estaciones de Cercanías (Alcalá de Henares, Alcalá de Henares-Universidad y La Garena), con las líneas C-2 y C-7, y acceso directo a la A-2. La cercanía a una estación es de los factores que más pesan para quien viene de Madrid capital.",
    },
    {
      titulo: "Ciudad universitaria y con mucho movimiento",
      texto:
        "Con más de 203.000 habitantes (INE, 2025), la Universidad de Alcalá y el Hospital Universitario Príncipe de Asturias, es el mayor municipio del Corredor. Eso da un mercado con mucha demanda, pero también con mucha oferta: la diferencia la marcan el precio y la presentación del piso.",
    },
  ],

  compradores: [
    "Familias y parejas que salen de Madrid capital buscando más metros por el mismo dinero y buena conexión por Cercanías o A-2.",
    "Jóvenes de Alcalá que compran su primera vivienda y dependen de la hipoteca: para ellos el precio tiene que encajar con la tasación del banco.",
    "Inversores que buscan pisos para alquilar, sobre todo cerca de la Universidad y del centro.",
  ],

  consejos: [
    "Salir muy por encima de mercado «para tener margen» quema el anuncio: tras unas semanas sin visitas, cada bajada de precio transmite urgencia y atrae ofertas más bajas.",
    "Si el precio pactado supera mucho la tasación del banco, el comprador no consigue la hipoteca que esperaba y la operación se cae en la recta final.",
    "Ten preparados antes de anunciar el certificado energético (obligatorio para anunciar), la nota simple, el último recibo del IBI y el certificado de la comunidad de que no hay deudas.",
    "Las fotos y la primera semana de publicación son decisivas: es cuando más compradores ven el anuncio.",
  ],

  plusvalia: {
    tipoGravamen: {
      valor: 24,
      periodo: "vigente desde el 1-1-2025",
      fuente: "Ayuntamiento de Alcalá de Henares",
      url: PORTAL_PLUSVALIA,
    },
    coeficientes:
      "Alcalá aplica automáticamente los coeficientes máximos que fija el Estado para el método objetivo (artículo 8.3 de su ordenanza). Esos coeficientes cambian por ley: para las ventas desde el 1 de diciembre de 2026 rigen los del Real Decreto-ley 29/2026. En Alcalá la plusvalía se presenta como declaración en los 30 días hábiles siguientes a la escritura, y es el ayuntamiento quien emite la liquidación.",
    bonificacionHerencias:
      "En herencias de la vivienda habitual del fallecido hay una bonificación del 95 % (hasta 100.000 € de valor catastral del suelo) para hijos, cónyuge o padres que hayan convivido con él los dos años anteriores. Ojo si piensas vender: la bonificación exige no transmitir la vivienda en los cuatro años siguientes al fallecimiento. La declaración en herencias tiene un plazo de seis meses, ampliable a un año.",
    ordenanzaUrl: ORDENANZAS_2026,
  },

  faqs: [
    {
      pregunta: "¿Cuánto vale el metro cuadrado en Alcalá de Henares?",
      respuesta:
        "Según el Ministerio de Vivienda, el valor tasado medio de la vivienda libre en Alcalá de Henares fue de 2.942 €/m² en el segundo trimestre de 2026, un 20,3 % más que un año antes. Las viviendas de hasta 5 años se tasaron de media en 3.581 €/m². El valor de tu piso concreto depende de la zona, la planta, el estado y los extras.",
    },
    {
      pregunta: "¿Cuánto se paga de plusvalía municipal en Alcalá de Henares?",
      respuesta:
        "El tipo de gravamen en Alcalá es del 24 % desde el 1 de enero de 2025. Se aplica sobre la base que resulte más baja entre el método objetivo (valor catastral del suelo por el coeficiente estatal según los años de tenencia) y el real (ganancia efectiva). Si vendes por menos de lo que compraste, no hay plusvalía.",
    },
    {
      pregunta: "¿Qué plazo tengo para la plusvalía si vendo mi piso en Alcalá?",
      respuesta:
        "En una compraventa, 30 días hábiles desde la firma de la escritura. En Alcalá se presenta una declaración y el ayuntamiento emite la liquidación que hay que pagar. En herencias el plazo es de seis meses, prorrogable hasta un año si se pide dentro de los seis primeros meses.",
    },
    {
      pregunta: "He heredado un piso en Alcalá, ¿pierdo la bonificación si lo vendo?",
      respuesta:
        "La bonificación del 95 % en herencias de la vivienda habitual exige que los herederos no transmitan la vivienda durante los cuatro años siguientes al fallecimiento (salvo que fallezca el heredero). Si la vendes antes, el ayuntamiento puede reclamar lo bonificado. Conviene valorarlo antes de poner el piso a la venta.",
    },
    {
      pregunta: "¿Por qué el precio de los portales es más alto que el del Ministerio?",
      respuesta:
        "Los portales muestran lo que piden los propietarios; el Ministerio publica lo que valoran las sociedades de tasación para los bancos. El precio final de venta suele quedar entre ambos, y si se aleja mucho de la tasación, el comprador tendrá problemas para conseguir la hipoteca.",
    },
  ],

  vecinos: [
    "torrejon-de-ardoz",
    "meco",
    "villalbilla",
    "los-santos-de-la-humosa",
    "camarma-de-esteruelas",
  ],

  pendiente: [
    "Revisar con Anderson «Quién compra» y los consejos (que suenen a él)",
    "Añadir casos reales de ventas en Alcalá",
    "Elegir la oferta principal (§5 del brief) y llevarla al CTA",
    "Foto de Anderson para el bloque de autor",
  ],
};
