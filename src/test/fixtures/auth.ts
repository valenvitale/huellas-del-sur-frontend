import { vi } from "vitest";
import type { AuthContextType } from "../../context/AuthContext";
import type { Usuario } from "../../types/Usuario";

export function crearContextoAuth(
    usuario: Usuario | null = null
): AuthContextType {
    return {
        usuario,
        autenticado: usuario !== null,
        login: vi.fn(),
        registro: vi.fn(),
        logout: vi.fn(),
        editarPerfil: vi.fn(),
    };
}