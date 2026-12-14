// Ubicación aproximada que se publica en la web. Este archivo lo usa también
// scripts/migrar-ubicaciones.mjs, así que no debe importar nada del proyecto.

/** Radio del círculo que se pinta en el mapa. Siempre contiene el punto real. */
export const RADIO_PRIVACIDAD_M = 300;

const DESPLAZAMIENTO_MIN_M = 100;
const DESPLAZAMIENTO_MAX_M = 250;
const METROS_POR_GRADO = 111_320;

/**
 * Mueve el punto entre 100 y 250 m en una dirección al azar. Al ser aleatorio
 * no se puede deshacer, pero por eso mismo hay que guardar el resultado y no
 * recalcularlo mientras el punto exacto no cambie.
 */
export function aproximarCoordenadas(exactas: { lat: number; lng: number }): {
  lat: number;
  lng: number;
} {
  if (exactas.lat === 0 && exactas.lng === 0) return { lat: 0, lng: 0 };
  const angulo = Math.random() * 2 * Math.PI;
  const metros =
    DESPLAZAMIENTO_MIN_M +
    Math.random() * (DESPLAZAMIENTO_MAX_M - DESPLAZAMIENTO_MIN_M);
  const dLat = (metros * Math.cos(angulo)) / METROS_POR_GRADO;
  const dLng =
    (metros * Math.sin(angulo)) /
    (METROS_POR_GRADO * Math.cos((exactas.lat * Math.PI) / 180));
  return {
    lat: Number((exactas.lat + dLat).toFixed(5)),
    lng: Number((exactas.lng + dLng).toFixed(5)),
  };
}
