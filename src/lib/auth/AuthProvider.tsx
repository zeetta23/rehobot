"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut as fbSignOut,
  type User,
} from "firebase/auth";
import { auth } from "@/lib/firebase";
import { obtenerUsuarioPorId } from "@/lib/firestore/usuarios";
import type { RolUsuario } from "@/lib/types";

interface AuthContextValue {
  user: User | null;
  /** null si la cuenta no tiene perfil, está desactivada o aún no se sabe. */
  rol: RolUsuario | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [rol, setRol] = useState<RolUsuario | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    return onAuthStateChanged(auth, async (u) => {
      let nuevoRol: RolUsuario | null = null;
      if (u) {
        setLoading(true);
        const perfil = await obtenerUsuarioPorId(u.uid).catch(() => null);
        // Si mientras tanto ha cambiado la sesión, manda el aviso más reciente.
        if (auth.currentUser?.uid !== u.uid) return;
        nuevoRol = perfil?.activo ? perfil.rol : null;
      }
      setRol(nuevoRol);
      setUser(u);
      setLoading(false);
    });
  }, []);

  const value: AuthContextValue = {
    user,
    rol,
    loading,
    async signIn(email, password) {
      await signInWithEmailAndPassword(auth, email, password);
    },
    async signOut() {
      await fbSignOut(auth);
    },
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth debe usarse dentro de un AuthProvider");
  }
  return ctx;
}
