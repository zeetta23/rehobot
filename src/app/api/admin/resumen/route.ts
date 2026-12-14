import { NextResponse } from "next/server";
import { verificarAuth } from "@/lib/auth/api-auth";
import { getAdminDb } from "@/lib/firebase-admin";
import { calcularKpis } from "@/lib/admin/kpis";
import { obtenerUsoFirebase } from "@/lib/admin/uso";

export async function GET(request: Request) {
  const auth = await verificarAuth(request);
  if (!auth.ok) return auth.response;

  const esAdmin = auth.rol === "admin";
  try {
    const [kpis, uso] = await Promise.all([
      calcularKpis(getAdminDb(), esAdmin ? undefined : auth.uid),
      esAdmin ? obtenerUsoFirebase().catch(() => null) : null,
    ]);
    return NextResponse.json(
      { kpis, uso },
      { headers: { "Cache-Control": "no-store" } },
    );
  } catch (err) {
    console.error("[/api/admin/resumen]", err instanceof Error ? err.message : err);
    return NextResponse.json(
      { error: "No se pudo cargar el resumen" },
      { status: 500 },
    );
  }
}
