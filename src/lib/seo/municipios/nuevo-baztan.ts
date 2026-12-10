import type { MunicipioSEO } from "./tipos";
import { COEFICIENTES_ESTATALES_AUTOMATICOS, poblacionINE } from "./comun";

const ORDENANZA =
  "https://ayto-nuevobaztan.es/download/924/ordenanzas-fiscales-impuestos/10460/ordenanza-fiscal-reguladora-plusvalias.pdf";

/**
 * Fuentes verificadas el 2026-11-26:
 * - Sin estadística MIVAU: no se publica precio.
 * - Plusvalía: consolidado municipal + BOCM 30-06-2022 (coeficientes
 *   estatales automáticos, art. 8.4) + BOCM 07-02-2024 (autoliquidación,
 *   art. 17): tipo 29 % (desde 2014); bonificación 95 % herencias vivienda
 *   habitual, mantener 10 años (art. 10); 30 días hábiles / 6 meses.
 * - Población INE 1-1-2025: 7.429.
 * - Contexto: buses 261 (Madrid Av. América), 260 (Alcalá), 321 (Arganda);
 *   Conjunto Histórico BIC (Decreto 44/2000, Churriguera para Goyeneche);
 *   urbanizaciones Eurovillas, Monteacevedo, El Mirador; CEIP Juan de
 *   Goyeneche y Colegio Internacional Eurovillas; consultorio prefabricado.
 */
export const nuevoBaztan: MunicipioSEO = {
  slug: "nuevo-baztan",
  nombre: "Nuevo Baztán",
  provincia: "Madrid",
  objetoVenta: "casa",
  publicado: true,
  revisado: "2026-11-26",

  seoTitulo: "Vender casa en Nuevo Baztán y Eurovillas | Rehobot",
  seoDescripcion:
    "Cómo vender tu chalet en Nuevo Baztán (Eurovillas, Monteacevedo, El Mirador): plusvalía al 29 %, bonificación en herencias con 10 años de permanencia y cómo fijar el precio.",

  respuestaDirecta:
    "Nuevo Baztán tiene unos 7.400 habitantes repartidos entre su casco histórico y urbanizaciones de chalets como Eurovillas, Monteacevedo y El Mirador. No hay estadística oficial de precios, así que el valor de tu casa se fija con ventas comparables reales de tu misma urbanización. La plusvalía municipal tiene un tipo del 29 %, y si has heredado, la bonificación exige mantener la vivienda diez años.",

  poblacion: poblacionINE(7429, "Madrid"),

  contexto: [
    {
      titulo: "Urbanizaciones de chalets",
      texto:
        "La mayor parte de la vivienda está en urbanizaciones como Eurovillas, Monteacevedo y El Mirador. Cada una tiene su tipo de parcela y de casa, y su propio rango de precios.",
    },
    {
      titulo: "Conjunto histórico",
      texto:
        "El casco de Nuevo Baztán, proyectado por José Benito de Churriguera para Juan de Goyeneche a principios del siglo XVIII, es Bien de Interés Cultural. El palacio de Goyeneche está en obras de restauración.",
    },
    {
      titulo: "Conexiones y servicios",
      texto:
        "La línea 261 va a Madrid (Avenida de América), la 260 a Alcalá y la 321 a Arganda. Hay colegio público (Juan de Goyeneche) y un colegio internacional en Eurovillas. El consultorio es prefabricado y el ayuntamiento reclama un nuevo centro de salud.",
    },
  ],

  /*
   * Vivienda — Dirección General del Catastro, estadística trimestral urbana
   * 3T 2026 (fichero Urbana_T03_2026, municipio INE 28100; metodología en
   * catastro.hacienda.gob.es/documentos/estadisticas/metodologia_trimestrales.pdf).
   * Verificado el 2026-12-10. "Uso residencial" = columna RESIDENCIAL. Los % de
   * antigüedad son sobre todos los inmuebles urbanos con año de construcción
   * (incluye también garajes, trasteros, locales y naves), sin solares ni
   * registros sin dato.
   */
  vivienda: {
    datos: [
      { etiqueta: "Inmuebles de uso residencial", valor: "3.468" },
      { etiqueta: "Inmuebles urbanos construidos desde 2000", valor: "24 %" },
      { etiqueta: "Inmuebles urbanos anteriores a 1980", valor: "25 %" },
    ],
    texto:
      "Al contrario que en otros pueblos de la zona, en Nuevo Baztán solo uno de cada cuatro inmuebles es de 2000 en adelante: la mayor parte se construyó entre los años 70 y 90. Para el comprador, el estado de la casa y las reformas hechas son clave.",
    fuente: "Dirección General del Catastro",
    periodo: "3T 2026",
    url: "https://www.catastro.hacienda.gob.es/documentos/estadisticas/trimestralesurbana/Urbana_T03_2026.xls",
  },

  /*
   * Zonas — verificado el 2026-12-10:
   * - Conjunto histórico: comunidad.madrid/en/cultura/patrimonio-cultural/nuevo-baztan
   *   (Goyeneche, Churriguera, BIC).
   * - Eurovillas: Plan Especial «Ciudad de las Américas-Eurovillas» aprobado el
   *   5-6-1968, 3.800 viviendas en 602,69 ha entre Nuevo Baztán y Villar del
   *   Olmo (Memoria de Información de la 4.ª modificación, junio 2025:
   *   comunidad.madrid/transparencia/sites/default/files/regulation/documents/
   *   01_memoria_de_informacion_13.pdf); entidad de conservación (BOCM 23-01-2023).
   * - Monte Acevedo y El Mirador de Baztán (entidades propias): Nomenclátor CM 2025 (https://gestiona3.madrid.org/iestadis/fijas/estructu/general/territorio/descarga/nomenme25.pdf).
   */
  zonas: [
    {
      titulo: "Conjunto histórico",
      texto:
        "El pueblo que Juan de Goyeneche fundó a principios del siglo XVIII, con el palacio, la iglesia y sus plazas, protegido como Bien de Interés Cultural. Cualquier obra en el conjunto está sujeta a esa protección.",
    },
    {
      titulo: "Eurovillas",
      texto:
        "Gran urbanización de chalets planificada en 1968 y repartida entre Nuevo Baztán y Villar del Olmo: unas 3.800 viviendas en más de 600 hectáreas. Tiene entidad de conservación propia y un colegio internacional. El nomenclátor oficial la agrupa con la urbanización Las Villas.",
    },
    {
      titulo: "Monte Acevedo y El Mirador de Baztán",
      texto:
        "Otras urbanizaciones separadas del casco y de Eurovillas, cada una con su propio núcleo. Como el tipo de parcela cambia de una a otra, tu casa se compara mejor con ventas de la misma urbanización.",
    },
  ],

  compradores: [
    "Familias de Madrid, Alcalá y Arganda que buscan chalet con parcela a un precio mucho menor que en la capital.",
    "Compradores que teletrabajan y priorizan espacio y naturaleza.",
  ],

  consejos: [
    "Compara solo con chalets de tu misma urbanización y tamaño de parcela: entre Eurovillas y otras zonas puede haber mucha diferencia.",
    "Ten en regla la documentación de la casa (licencias, ampliaciones, piscina): es habitual en urbanizaciones que el banco del comprador lo revise.",
    "Si has heredado, no vendas antes de diez años desde el fallecimiento o perderás la bonificación del 95 % de la plusvalía.",
    "Destaca los accesos, la línea de autobús más cercana y los colegios.",
  ],

  plusvalia: {
    tipoGravamen: {
      valor: 29,
      periodo: "vigente en 2026",
      fuente: "Ayuntamiento de Nuevo Baztán",
      url: ORDENANZA,
    },
    coeficientes: `${COEFICIENTES_ESTATALES_AUTOMATICOS} Desde 2024 se paga por autoliquidación en los 30 días hábiles siguientes a la venta.`,
    bonificacionHerencias:
      "En herencias de la vivienda habitual del fallecido a hijos, cónyuge o padres hay una bonificación del 95 %, pero exige mantenerla durante los diez años siguientes al fallecimiento: si la vendes antes, hay que pagar lo bonificado con intereses. El plazo en herencias es de seis meses, ampliable a un año.",
    ordenanzaUrl: ORDENANZA,
  },

  faqs: [
    {
      pregunta: "¿Cuánto es la plusvalía municipal en Nuevo Baztán?",
      respuesta:
        "El tipo de gravamen es del 29 %, con los coeficientes máximos que fija el Estado. Desde 2024 se paga por autoliquidación en 30 días hábiles. Si vendes con pérdidas, no se paga.",
    },
    {
      pregunta: "He heredado un chalet en Nuevo Baztán, ¿puedo venderlo sin perder la bonificación?",
      respuesta:
        "Solo si han pasado diez años desde el fallecimiento. La bonificación del 95 % para la vivienda habitual exige mantenerla ese tiempo; si la vendes antes, hay que devolver lo bonificado con intereses.",
    },
    {
      pregunta: "¿Cómo se va de Nuevo Baztán a Madrid?",
      respuesta:
        "En autobús con la línea 261 hasta Avenida de América, o en coche. La 260 conecta con Alcalá y la 321 con Arganda.",
    },
  ],

  vecinos: ["olmeda-de-las-fuentes", "pozuelo-del-rey", "pezuela-de-las-torres", "corpa"],

  pendiente: ["Revisar con Anderson las urbanizaciones que trabaja"],
};
