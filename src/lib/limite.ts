import { createHmac } from "node:crypto";
import type { Firestore } from "firebase-admin/firestore";

const COL = "limites";

/**
 * Cuenta un uso de `clave` y dice si sigue dentro del máximo por ventana.
 * Se guarda en Firestore porque en Vercel cada petición puede caer en una
 * máquina distinta y un contador en memoria no serviría.
 */
export async function dentroDelLimite(
  db: Firestore,
  clave: string,
  maximo: number,
  ventanaMs: number,
): Promise<boolean> {
  // Clave cifrada: así no guardamos direcciones IP.
  const id = createHmac("sha256", process.env.FIREBASE_SERVICE_ACCOUNT_KEY ?? "")
    .update(clave)
    .digest("hex")
    .slice(0, 40);
  const ref = db.collection(COL).doc(id);
  const ahora = Date.now();

  return db.runTransaction(async (tx) => {
    const data = (await tx.get(ref)).data();
    if (!data || data.caduca <= ahora) {
      tx.set(ref, { usos: 1, caduca: ahora + ventanaMs });
      return true;
    }
    if (data.usos >= maximo) return false;
    tx.update(ref, { usos: data.usos + 1 });
    return true;
  });
}

/** Borra contadores caducados para que la colección no crezca sin fin. */
export async function limpiarLimites(db: Firestore): Promise<void> {
  const viejos = await db
    .collection(COL)
    .where("caduca", "<", Date.now())
    .limit(20)
    .get();
  await Promise.all(viejos.docs.map((d) => d.ref.delete()));
}
