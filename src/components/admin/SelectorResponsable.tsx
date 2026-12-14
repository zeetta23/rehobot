"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/lib/auth/AuthProvider";
import { listarStaff, type UsuarioStaff } from "@/lib/firestore/usuarios";

/** Solo lo ven los admins: un agente es siempre responsable de lo que crea. */
export function SelectorResponsable({
  value,
  onChange,
}: {
  value: string;
  onChange: (uid: string) => void;
}) {
  const { rol } = useAuth();
  const [staff, setStaff] = useState<UsuarioStaff[]>([]);

  useEffect(() => {
    if (rol !== "admin") return;
    listarStaff()
      .then(setStaff)
      .catch(() => setStaff([]));
  }, [rol]);

  if (rol !== "admin") return null;

  return (
    <label className="mt-6 block">
      <span className="font-body text-xs font-semibold uppercase tracking-widest text-navy">
        Responsable
      </span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1.5 w-full rounded-lg border border-black/10 bg-white px-4 py-2.5 font-body text-sm outline-none focus:border-navy"
      >
        {!staff.some((u) => u.uid === value) && (
          <option value={value}>Responsable actual</option>
        )}
        {staff.map((u) => (
          <option key={u.uid} value={u.uid}>
            {u.nombre}
          </option>
        ))}
      </select>
      <p className="mt-2 font-body text-xs text-gray-text">
        Además de los administradores, solo el responsable puede editar o borrar
        este inmueble.
      </p>
    </label>
  );
}
