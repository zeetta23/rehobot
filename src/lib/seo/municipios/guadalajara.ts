import type { MunicipioSEO } from "./tipos";
import { CONTEXTO_ITP_GUADALAJARA, poblacionINE, precioMIVAU } from "./comun";

const ORDENANZA =
  "https://www.guadalajara.es/recursos/doc/portal/2023/12/28/07-ordenanza-fiscal-reguladora-del-impuesto-sobre-el-incremento-del-valor-de-los90546.pdf";

/**
 * Fuentes verificadas el 2026-11-26:
 * - Precio: MIVAU 2T 2026 = 2.136,2 €/m² (222 tasaciones), 2T 2025 = 1.870,5.
 * - Plusvalía: Ordenanza fiscal IIVTNU (texto vigente desde 1-1-2024): tipo
 *   30 % (<19 años), 25 % (19 años), 18 % (≥20 años); tabla propia de
 *   coeficientes con tope en el máximo estatal (art. 8); bonificación 95 %
 *   mortis causa con requisitos (art. 12.1); autoliquidación 30 días hábiles
 *   inter vivos, declaración 6 meses en herencias (art. 15).
 * - Población INE 1-1-2025: 92.834.
 */
export const guadalajara: MunicipioSEO = {
  slug: "guadalajara",
  nombre: "Guadalajara",
  provincia: "Guadalajara",
  publicado: true,
  revisado: "2026-11-26",

  seoTitulo: "Vender piso en Guadalajara: precio y tasación 2026",
  seoDescripcion:
    "Valor medio del m² en Guadalajara (2.136 €/m², +14,2 % en un año), plusvalía municipal según años de tenencia e impuestos del comprador en Castilla-La Mancha.",

  respuestaDirecta:
    "En Guadalajara el valor tasado medio de la vivienda libre fue de 2.136 €/m² en el segundo trimestre de 2026, un 14,2 % más que un año antes, según el Ministerio de Vivienda. Es bastante más barato que Alcalá o Torrejón, y eso atrae compradores de Madrid. Para vender bien hay que tener en cuenta dos particularidades: la plusvalía municipal depende de los años que hayas tenido la vivienda, y tu comprador pagará más impuestos que en Madrid.",

  poblacion: poblacionINE(92834, "Guadalajara"),
  precio: precioMIVAU("guadalajara"),

  contexto: [
    {
      titulo: "Más barata que el resto del Corredor madrileño",
      texto:
        "Con 2.136 €/m² de valor tasado medio, Guadalajara está muy por debajo de Alcalá de Henares (2.942 €/m²) o Torrejón de Ardoz (3.043 €/m²) en el mismo trimestre. Para muchos compradores que trabajan en Madrid o en el Corredor, esa diferencia compensa el trayecto.",
    },
    {
      titulo: "Tren de Cercanías y AVE",
      texto:
        "La estación de Guadalajara es cabecera de la línea C-2 de Cercanías, y la estación de alta velocidad Guadalajara-Yebes, junto a Valdeluz, está en la línea Madrid-Barcelona. La A-2 y la R-2 conectan por carretera con Madrid.",
    },
    {
      titulo: "Capital de provincia con servicios",
      texto:
        "Con casi 93.000 habitantes (INE, 2025), tiene Hospital Universitario y campus de la Universidad de Alcalá, que está ampliando sus instalaciones con el nuevo campus de Las Cristinas.",
    },
    CONTEXTO_ITP_GUADALAJARA,
  ],

  compradores: [
    "Familias que trabajan en Madrid o en el Corredor y buscan más vivienda por su presupuesto, conectadas por Cercanías, AVE o A-2.",
    "Jóvenes de Guadalajara que compran su primera vivienda y pueden acogerse a los tipos reducidos de ITP de Castilla-La Mancha.",
    "Profesionales del hospital, la universidad y las empresas logísticas del Corredor.",
  ],

  consejos: [
    "No compares tu piso con precios de Alcalá o Torrejón: el comprador de Guadalajara hace números con los precios de aquí y con un 9 % de ITP encima.",
    "Si el precio pactado supera mucho la tasación del banco, el comprador tendrá que poner más ahorros de su bolsillo, sumados a los impuestos, y es fácil que la operación se caiga.",
    "Prepara antes de anunciar el certificado energético, la nota simple, el último recibo del IBI y el certificado de la comunidad de que no hay deudas.",
    "Revisa cuántos años hace que compraste: en Guadalajara el tipo de la plusvalía baja al 25 % a los 19 años y al 18 % a partir de 20, y puede compensar esperar si estás cerca de ese umbral.",
  ],

  plusvalia: {
    tipoGravamen: {
      valor: 30,
      periodo: "vigente en 2026 (tenencia inferior a 19 años)",
      fuente: "Ayuntamiento de Guadalajara",
      url: ORDENANZA,
    },
    coeficientes:
      "Guadalajara es de los pocos ayuntamientos con un tipo que depende de los años de tenencia: 30 % si has tenido la vivienda menos de 19 años, 25 % con 19 años y 18 % con 20 años o más. Además, tiene su propia tabla de coeficientes para el método objetivo, y si alguno supera el máximo que fija el Estado en cada momento, se aplica el máximo estatal. En una compraventa se presenta autoliquidación en los 30 días hábiles siguientes.",
    bonificacionHerencias:
      "En herencias hay una bonificación del 95 % para hijos, cónyuge o pareja registrada y padres, que no se limita a la vivienda habitual. Exige haber convivido con el fallecido los dos años anteriores, no tener otras propiedades en España y mantener lo heredado durante los dos años siguientes: si piensas vender antes, perderías la bonificación. En herencias hay que presentar declaración en seis meses, ampliables a un año.",
    ordenanzaUrl: ORDENANZA,
  },

  faqs: [
    {
      pregunta: "¿Cuánto vale el metro cuadrado en Guadalajara?",
      respuesta:
        "Según el Ministerio de Vivienda, el valor tasado medio de la vivienda libre en Guadalajara fue de 2.136 €/m² en el segundo trimestre de 2026, un 14,2 % más que un año antes. El precio de tu vivienda concreta depende del barrio, la planta, el estado y los extras.",
    },
    {
      pregunta: "¿Cuánto se paga de plusvalía municipal en Guadalajara?",
      respuesta:
        "Depende de cuánto tiempo hayas tenido la vivienda: el tipo es del 30 % si son menos de 19 años, del 25 % con 19 años y del 18 % con 20 o más. Se aplica sobre la base más baja entre el método objetivo y la ganancia real. Si vendes por menos de lo que compraste, no se paga.",
    },
    {
      pregunta: "¿Qué impuesto paga el comprador en Guadalajara?",
      respuesta:
        "Como Guadalajara está en Castilla-La Mancha, el comprador de vivienda usada paga con carácter general un 9 % de Impuesto de Transmisiones Patrimoniales, frente al 6 % de Madrid. Existen tipos reducidos del 6 % y del 3 % (menores de 36 años) para primera vivienda habitual de hasta 240.000 € con determinados requisitos.",
    },
    {
      pregunta: "He heredado un piso en Guadalajara, ¿puedo venderlo sin perder la bonificación?",
      respuesta:
        "La bonificación del 95 % en herencias exige mantener lo heredado durante los dos años siguientes, además de haber convivido con el fallecido y no tener otras propiedades en España. Si vendes antes de esos dos años, perderías la bonificación.",
    },
  ],

  vecinos: ["azuqueca-de-henares", "yunquera-de-henares", "alcala-de-henares"],

  pendiente: [
    "Revisar con Anderson «Quién compra» y los consejos",
    "Casos reales de ventas en Guadalajara",
    "Comprobar qué tabla de coeficientes publica el ayuntamiento tras la derogación del RDL 16/2025",
  ],
};
