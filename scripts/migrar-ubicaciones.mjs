// Separa la dirección y el punto exactos de cada inmueble: los copia a
// inmuebles/{id}/privado/ubicacion y deja en el documento público solo la zona
// aproximada (y la dirección, si está marcada como publicable).
//
//   node scripts/migrar-ubicaciones.mjs            → solo enseña qué haría
//   node scripts/migrar-ubicaciones.mjs --aplicar  → copia de seguridad y cambios
//
// Se puede repetir: los inmuebles ya migrados se saltan. Necesita Node 22.18+.
import { mkdirSync, writeFileSync } from "node:fs";
import { cert, initializeApp } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";
import { aproximarCoordenadas, RADIO_PRIVACIDAD_M } from "../src/lib/ubicacion.ts";

const aplicar = process.argv.includes("--aplicar");

if (!process.env.FIREBASE_SERVICE_ACCOUNT_KEY) process.loadEnvFile(".env.local");
const clave = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT_KEY);
clave.private_key = clave.private_key.replace(/\\n/g, "\n");
const db = getFirestore(initializeApp({ credential: cert(clave) }));

const { docs } = await db.collection("inmuebles").get();
const roles = new Map(
  (await db.collection("usuarios").get()).docs.map((d) => [d.id, d.data().rol]),
);
const pendientes = [];
for (const d of docs) {
  const privada = await d.ref.collection("privado").doc("ubicacion").get();
  const { ref, estado, ubicacion, agente } = d.data();
  console.log(
    `${ref} · ${estado} · responsable: ${roles.get(agente) ?? "DESCONOCIDO"} · ` +
      (privada.exists ? "ya migrado" : "se migrará") +
      (ubicacion?.direccion && !ubicacion.mostrarDireccion
        ? " · dirección oculta pero legible"
        : ""),
  );
  if (!privada.exists) pendientes.push(d);
}
console.log(`\n${docs.length} inmuebles, ${pendientes.length} por migrar.`);

if (!aplicar) {
  console.log("Modo prueba: no se ha cambiado nada. Usa --aplicar para hacerlo.");
} else if (pendientes.length > 0) {
  mkdirSync("copias", { recursive: true });
  const archivo = `copias/inmuebles-${new Date().toISOString().replace(/[:.]/g, "-")}.json`;
  writeFileSync(
    archivo,
    JSON.stringify(Object.fromEntries(docs.map((d) => [d.id, d.data()])), null, 2),
  );
  console.log(`Copia de seguridad: ${archivo}`);

  const lote = db.batch();
  for (const d of pendientes) {
    const u = d.data().ubicacion ?? {};
    const direccion = u.direccion ?? "";
    const coordenadas = u.coordenadas ?? { lat: 0, lng: 0 };
    lote.set(d.ref.collection("privado").doc("ubicacion"), { direccion, coordenadas });
    lote.update(
      d.ref,
      {
        "ubicacion.direccion": u.mostrarDireccion ? direccion : "",
        "ubicacion.coordenadas": aproximarCoordenadas(coordenadas),
        "ubicacion.radioPrivacidad": RADIO_PRIVACIDAD_M,
      },
      // Si alguien lo edita justo ahora, se cancela todo sin cambiar nada.
      { lastUpdateTime: d.updateTime },
    );
  }
  await lote.commit();
  console.log(`Hecho: ${pendientes.length} inmuebles migrados.`);
}
