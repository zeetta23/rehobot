import type { Guia } from "./tipos";
import { miPisoNoSeVende } from "./mi-piso-no-se-vende";
import { venderCasaPadresMayores } from "./vender-casa-padres-mayores";
import { venderConHipoteca } from "./vender-con-hipoteca";
import { venderParaComprar } from "./vender-para-comprar";
import { venderPisoConInquilino } from "./vender-piso-con-inquilino";
import { venderPisoDivorcio } from "./vender-piso-divorcio";
import { venderPisoHeredado } from "./vender-piso-heredado";
import { venderPisoOcupado } from "./vender-piso-ocupado";

export type { Guia } from "./tipos";

/** Todas las guías (publicadas o en borrador). Una por archivo. */
const TODAS: Guia[] = [
  venderPisoHeredado,
  venderPisoDivorcio,
  venderPisoConInquilino,
  venderPisoOcupado,
  venderConHipoteca,
  venderParaComprar,
  miPisoNoSeVende,
  venderCasaPadresMayores,
];

/** En `npm run dev` se ven los borradores; en producción, solo las publicadas. */
const VER_BORRADORES = process.env.NODE_ENV === "development";

export function guiasVisibles(): Guia[] {
  return TODAS.filter((g) => g.publicado || VER_BORRADORES);
}

export function guiasPublicadas(): Guia[] {
  return TODAS.filter((g) => g.publicado);
}

export function obtenerGuia(slug: string): Guia | undefined {
  return guiasVisibles().find((g) => g.slug === slug);
}
