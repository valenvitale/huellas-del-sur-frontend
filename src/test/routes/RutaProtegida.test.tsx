import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter, Routes, Route } from "react-router-dom";

import { AuthContext } from "../../context/AuthContext";
import type { AuthContextType } from "../../context/AuthContext";
import type { Usuario } from "../../types/Usuario";
import RutaProtegida from "../../routes/RutaProtegida";

type Rol = Usuario["rol"];

function crearUsuario(rol: Rol): Usuario {
    return {
        id: "1",
        nombre: "Usuario Demo",
        email: "demo@huellas.com",
        telefono: "2911234567",
        rol,
        ...(rol === "refugio" ? { refugioId: "1" } : {}),
    };
}

function renderizarRuta(
    usuario: Usuario | null,
    rolesPermitidos?: Rol[]
) {
    const contexto: AuthContextType = {
        usuario,
        autenticado: usuario !== null,
        login: vi.fn(),
        registro: vi.fn(),
        logout: vi.fn(),
        editarPerfil: vi.fn(),
    };

    return render(
        <AuthContext.Provider value={contexto}>
            <MemoryRouter initialEntries={["/protegida"]}>
                <Routes>
                    <Route
                        path="/protegida"
                        element={
                            <RutaProtegida
                                rolesPermitidos={rolesPermitidos}
                            >
                                <h1>Contenido protegido</h1>
                            </RutaProtegida>
                        }
                    />

                    <Route
                        path="/login"
                        element={<h1>Iniciar sesión</h1>}
                    />

                    <Route
                        path="/perfil"
                        element={<h1>Mi perfil</h1>}
                    />
                </Routes>
            </MemoryRouter>
        </AuthContext.Provider>
    );
}

describe("RutaProtegida", () => {
    it("redirige al login si el usuario no está autenticado", () => {
        renderizarRuta(null);

        expect(
            screen.getByText("Iniciar sesión")
        ).toBeInTheDocument();

        expect(
            screen.queryByText("Contenido protegido")
        ).not.toBeInTheDocument();
    });

    it("permite acceder a un usuario autenticado sin restricción de rol", () => {
        renderizarRuta(crearUsuario("adoptante"));

        expect(
            screen.getByText("Contenido protegido")
        ).toBeInTheDocument();
    });

    it("permite al adoptante acceder a sus rutas", () => {
        renderizarRuta(
            crearUsuario("adoptante"),
            ["adoptante"]
        );

        expect(
            screen.getByText("Contenido protegido")
        ).toBeInTheDocument();
    });

    it("impide al adoptante acceder a rutas del refugio", () => {
        renderizarRuta(
            crearUsuario("adoptante"),
            ["refugio"]
        );

        expect(
            screen.getByText("Mi perfil")
        ).toBeInTheDocument();

        expect(
            screen.queryByText("Contenido protegido")
        ).not.toBeInTheDocument();
    });

    it("permite al refugio acceder a sus rutas", () => {
        renderizarRuta(
            crearUsuario("refugio"),
            ["refugio"]
        );

        expect(
            screen.getByText("Contenido protegido")
        ).toBeInTheDocument();
    });

    it("impide al refugio acceder a rutas administrativas", () => {
        renderizarRuta(
            crearUsuario("refugio"),
            ["administrador"]
        );

        expect(
            screen.getByText("Mi perfil")
        ).toBeInTheDocument();

        expect(
            screen.queryByText("Contenido protegido")
        ).not.toBeInTheDocument();
    });

    it("permite al administrador acceder a rutas administrativas", () => {
        renderizarRuta(
            crearUsuario("administrador"),
            ["administrador"]
        );

        expect(
            screen.getByText("Contenido protegido")
        ).toBeInTheDocument();
    });

    it("permite acceder a rutas compartidas entre refugio y administrador", () => {
        renderizarRuta(
            crearUsuario("refugio"),
            ["refugio", "administrador"]
        );

        expect(
            screen.getByText("Contenido protegido")
        ).toBeInTheDocument();
    });

    it("impide al administrador acceder a rutas exclusivas del adoptante", () => {
        renderizarRuta(
            crearUsuario("administrador"),
            ["adoptante"]
        );

        expect(
            screen.getByText("Mi perfil")
        ).toBeInTheDocument();

        expect(
            screen.queryByText("Contenido protegido")
        ).not.toBeInTheDocument();
    });
});