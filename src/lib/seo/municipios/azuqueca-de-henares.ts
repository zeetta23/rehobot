import type { MunicipioSEO } from "./tipos";
import {
  COEFICIENTES_ESTATALES_AUTOMATICOS,
  CONTEXTO_ITP_GUADALAJARA,
  poblacionINE,
  precioMIVAU,
} from "./comun";

const ORDENANZA =
  "https://www.azuqueca.es/documents/37218/1595790/WEB++iivt+2022-01.pdf/8ba40b16-4ebc-d0e5-bd65-7a672d759087?t=1651666058769";
const MODIFICACION_2024 = "https://boletin.dguadalajara.es/boletin/pdf/pdf2024_4186.pdf";

/**
 * Fuentes verificadas el 2026-11-26:
 * - Precio: MIVAU 2T 2026 = 2.116,7 €/m² (130 tasaciones), 2T 2025 = 1.805,1.
 * - Plusvalía: tipo 25,90 % (BOP Guadalajara nº 247, 30-12-2021);
 *   coeficientes máximos estatales vigentes en cada momento (art. 10.4, BOP
 *   30-12-2024); bonificación 40 % vivienda habitual, mantener 5 años
 *   (art. 12); autoliquidación 30 días hábiles / 6 meses herencias (art. 15).
 * - Población INE 1-1-2025: 35.924.
 * - Contexto: estación Cercanías C-2 (Renfe 70105); Puerto Seco / ZAL A-2 km 44.
 */
export const azuquecaDeHenares: MunicipioSEO = {
  slug: "azuqueca-de-henares",
  nombre: "Azuqueca de Henares",
  provincia: "Guadalajara",
  publicado: true,
  revisado: "2026-11-26",

  seoTitulo: "Vender piso en Azuqueca de Henares: precio y tasación",
  seoDescripcion:
    "Valor medio del m² en Azuqueca de Henares (2.117 €/m², +17,3 % en un año), plusvalía municipal al 25,9 % y qué tener en cuenta para vender tu piso.",

  respuestaDirecta:
    "En Azuqueca de Henares el valor tasado medio de la vivienda libre fue de 2.117 €/m² en el segundo trimestre de 2026, un 17,3 % más que un año antes, según el Ministerio de Vivienda. Con Cercanías y mucho empleo logístico, tiene demanda de compradores jóvenes; la clave para vender es un precio que encaje con su hipoteca y con el 9 % de impuestos que pagan en Castilla-La Mancha. La plusvalía municipal tiene un tipo del 25,9 %.",

  poblacion: poblacionINE(35924, "Guadalajara"),
  precio: precioMIVAU("azuqueca-de-henares"),

  contexto: [
    {
      titulo: "Subida fuerte en un año",
      texto:
        "El valor tasado medio pasó de 1.805 €/m² en el segundo trimestre de 2025 a 2.117 €/m² en el mismo trimestre de 2026. Sigue siendo de los municipios más asequibles del Corredor, lo que atrae a compradores que no llegan a los precios de Alcalá o Torrejón.",
    },
    {
      titulo: "Cercanías y A-2",
      texto:
        "Azuqueca tiene estación de Cercanías en la línea C-2, que la conecta con Alcalá, Torrejón y Madrid, y acceso directo a la A-2.",
    },
    {
      titulo: "Polo logístico del Corredor",
      texto:
        "En la A-2, junto a la vía Madrid-Barcelona, está la Zona de Actividad Logística de Azuqueca con su Puerto Seco. El empleo logístico e industrial de la zona trae compradores que quieren vivir cerca del trabajo.",
    },
    CONTEXTO_ITP_GUADALAJARA,
  ],

  compradores: [
    "Parejas jóvenes y familias que trabajan en la logística y la industria del Corredor y quieren vivir cerca.",
    "Compradores que trabajan en Madrid o Alcalá y buscan un precio más asequible con conexión por Cercanías.",
    "Primeros compradores que pueden aprovechar los tipos reducidos de ITP para menores de 36 años en Castilla-La Mancha.",
  ],

  consejos: [
    "Muchos compradores aquí dependen de la hipoteca: si el precio supera la tasación, el banco financia menos y la venta se cae.",
    "Tu comprador pagará un 9 % de ITP (o un tipo reducido si cumple requisitos): con el precio y los impuestos juntos tiene que salirle la cuenta.",
    "Ten preparados el certificado energético, la nota simple, el IBI y el certificado de la comunidad antes de anunciar.",
    "Destaca en el anuncio la distancia a la estación de Cercanías y a los accesos de la A-2: es de lo primero que mira quien trabaja fuera.",
  ],

  plusvalia: {
    tipoGravamen: {
      valor: 25.9,
      periodo: "vigente en 2026",
      fuente: "Ayuntamiento de Azuqueca de Henares (BOP Guadalajara)",
      url: "https://boletin.dguadalajara.es/boletin/pdf/pdf2021_3921.pdf",
    },
    coeficientes: `${COEFICIENTES_ESTATALES_AUTOMATICOS} En Azuqueca la plusvalía se paga por autoliquidación en los 30 días hábiles siguientes a la venta.`,
    bonificacionHerencias:
      "En herencias de la vivienda habitual del fallecido hay una bonificación del 40 % para hijos, cónyuge y padres, siempre que el fallecido llevara al menos dos años empadronado en ella. Exige mantener la vivienda durante los cinco años siguientes al fallecimiento: si la vendes antes, tendrás que pagar lo bonificado más intereses. En herencias el plazo es de seis meses, ampliable a un año.",
    ordenanzaUrl: ORDENANZA,
  },

  faqs: [
    {
      pregunta: "¿Cuánto vale el metro cuadrado en Azuqueca de Henares?",
      respuesta:
        "Según el Ministerio de Vivienda, el valor tasado medio de la vivienda libre en Azuqueca fue de 2.117 €/m² en el segundo trimestre de 2026, un 17,3 % más que un año antes.",
    },
    {
      pregunta: "¿Cuánto es la plusvalía municipal en Azuqueca?",
      respuesta:
        "El tipo de gravamen es del 25,9 %, con los coeficientes máximos que fija el Estado. Se paga mediante autoliquidación en los 30 días hábiles siguientes a la venta. Si vendes por menos de lo que compraste, no se paga.",
    },
    {
      pregunta: "He heredado la vivienda de mis padres en Azuqueca, ¿hay bonificación?",
      respuesta:
        "Sí, un 40 % si era la vivienda habitual del fallecido, pero exige mantenerla cinco años. Si la vendes antes, el ayuntamiento reclamará lo bonificado con intereses, así que conviene hacer números antes de poner la vivienda a la venta.",
    },
    {
      pregunta: "¿El comprador paga más impuestos en Azuqueca que en Madrid?",
      respuesta:
        "Sí. En Castilla-La Mancha el ITP general de la vivienda usada es del 9 %, frente al 6 % de Madrid, aunque hay tipos reducidos del 6 % y del 3 % para primera vivienda con requisitos.",
    },
  ],

  vecinos: ["guadalajara", "alcala-de-henares", "meco", "yunquera-de-henares"],

  pendiente: [
    "Revisar con Anderson «Quién compra» y los consejos",
    "Casos reales de ventas en Azuqueca",
    `Confirmar que los artículos 11-12 no han cambiado desde 2022 (ver ${MODIFICACION_2024})`,
  ],
};
