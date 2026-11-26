"use client";

import { useEffect } from "react";
import { registrarPrimeraVisita } from "@/lib/origen";

/**
 * Recuerda la página de entrada y la fuente de la visita para adjuntarlas al
 * lead si la persona envía un formulario. Ver `@/lib/origen`.
 */
export function OrigenTracker() {
  useEffect(() => {
    registrarPrimeraVisita();
  }, []);
  return null;
}
