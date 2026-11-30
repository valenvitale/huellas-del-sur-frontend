
import { useState, useEffect } from "react";
import type { ReactNode } from "react";
import { AuthContext } from "./AuthContext";
import type {
    Usuario,
    CredencialesLogin,
    DatosRegistro,
} from "../types/Usuario";

import {
    iniciarSesion,
    registrarUsuario,
    actualizarPerfil,
} from "../services/authService";

interface AuthProviderProps {
    children: ReactNode;
}

const SESSION_KEY = "hds_usuario";

export default function AuthProvider({ children }: AuthProviderProps) {
    const [usuario, setUsuario] = useState<Usuario | null>(() => {
        try {
            const usuarioGuardado = sessionStorage.getItem(SESSION_KEY);

            return usuarioGuardado
                ? JSON.parse(usuarioGuardado)
                : null;
        } catch {
            return null;
        }
    });

    // Mantener la sesión durante la navegación y recarga
    useEffect(() => {
        if (usuario) {
            sessionStorage.setItem(
                SESSION_KEY,
                JSON.stringify(usuario)
            );
        } else {
            sessionStorage.removeItem(SESSION_KEY);
        }
    }, [usuario]);

    function login(credenciales: CredencialesLogin) {
        const usuarioAutenticado = iniciarSesion(credenciales);
        setUsuario(usuarioAutenticado);
    }

    function registro(datos: DatosRegistro) {
        const nuevoUsuario = registrarUsuario(datos);
        setUsuario(nuevoUsuario);
    }

    function logout() {
        setUsuario(null);
    }

    function editarPerfil(
        datos: Pick<Usuario, "nombre" | "telefono" | "email">
    ) {
        if (!usuario) {
            throw new Error("No hay una sesión iniciada.");
        }

        const usuarioActualizado = actualizarPerfil(usuario.id, datos);
        setUsuario(usuarioActualizado);
    }

    return (
        <AuthContext.Provider
            value={{
                usuario,
                autenticado: usuario !== null,
                login,
                registro,
                logout,
                editarPerfil,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}
