import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";

import Header from "../../components/layout/Header";
import { AuthContext } from "../../context/AuthContext";
import type { Usuario } from "../../types/Usuario";
import { crearContextoAuth } from "../fixtures/auth";

function crearUsuario(rol: Usuario["rol"]): Usuario {
    return {
        id: "1",
        nombre: "Usuario Demo",
        email: "demo@huellas.com",
        telefono: "2911234567",
        rol,
        ...(rol === "refugio" ? { refugioId: "1" } : {}),
    };
}

function renderizarHeader(usuario: Usuario | null = null) {
    const contexto = crearContextoAuth(usuario);

    render(
        <AuthContext.Provider value={contexto}>
            <MemoryRouter>
                <Header />
            </MemoryRouter>
        </AuthContext.Provider>
    );

    return contexto;
}

describe("Header", () => {
    it("muestra los enlaces públicos", () => {
        renderizarHeader();

        expect(
            screen.getByRole("link", { name: "Inicio" })
        ).toBeInTheDocument();

        expect(
            screen.getByRole("link", { name: "Animales" })
        ).toBeInTheDocument();

        expect(
            screen.getByRole("link", { name: "Refugios" })
        ).toBeInTheDocument();
    });

    it("muestra Ingresar cuando no hay sesión", () => {
        renderizarHeader();

        expect(
            screen.getByRole("link", { name: "Ingresar" })
        ).toBeInTheDocument();

        expect(
            screen.queryByRole("link", { name: "Dashboard" })
        ).not.toBeInTheDocument();
    });

    it("muestra el Dashboard y el perfil al iniciar sesión", () => {
        renderizarHeader(crearUsuario("adoptante"));

        expect(
            screen.getByRole("link", { name: "Dashboard" })
        ).toBeInTheDocument();

        expect(
            screen.getByRole("link", { name: /Mi perfil/i })
        ).toBeInTheDocument();

        expect(
            screen.queryByRole("link", { name: "Ingresar" })
        ).not.toBeInTheDocument();
    });

    it("muestra los enlaces exclusivos del adoptante", () => {
        renderizarHeader(crearUsuario("adoptante"));

        expect(
            screen.getByRole("link", { name: "Mis favoritos" })
        ).toBeInTheDocument();

        expect(
            screen.getByRole("link", { name: "Mis solicitudes" })
        ).toBeInTheDocument();

        expect(
            screen.queryByRole("link", { name: "Administración" })
        ).not.toBeInTheDocument();
    });

    it("muestra los enlaces exclusivos del refugio", () => {
        renderizarHeader(crearUsuario("refugio"));

        expect(
            screen.getByRole("link", { name: "Solicitudes" })
        ).toBeInTheDocument();

        expect(
            screen.getByRole("link", { name: "Encuestas" })
        ).toBeInTheDocument();

        expect(
            screen.queryByRole("link", { name: "Mis favoritos" })
        ).not.toBeInTheDocument();
    });

    it("muestra Administración al administrador", () => {
        renderizarHeader(crearUsuario("administrador"));

        expect(
            screen.getByRole("link", { name: "Administración" })
        ).toHaveAttribute("href", "/admin");

        expect(
            screen.queryByRole("link", { name: "Mis solicitudes" })
        ).not.toBeInTheDocument();
    });

    it("ejecuta logout al cerrar sesión", async () => {
        const user = userEvent.setup();
        const contexto = renderizarHeader(
            crearUsuario("adoptante")
        );

        await user.click(
            screen.getByRole("button", { name: "Cerrar sesión" })
        );

        expect(contexto.logout).toHaveBeenCalledTimes(1);
    });

    it("permite abrir y cerrar el menú hamburguesa", async () => {
        const user = userEvent.setup();

        renderizarHeader();

        const boton = screen.getByRole("button", {
            name: "Abrir menú",
        });

        expect(boton).toHaveAttribute("aria-expanded", "false");

        await user.click(boton);

        expect(boton).toHaveAttribute("aria-expanded", "true");
        expect(boton).toHaveAccessibleName("Cerrar menú");

        await user.click(boton);

        expect(boton).toHaveAttribute("aria-expanded", "false");
    });

    it("cierra el menú al seleccionar un enlace", async () => {
        const user = userEvent.setup();

        renderizarHeader();

        const boton = screen.getByRole("button", {
            name: "Abrir menú",
        });

        await user.click(boton);

        await user.click(
            screen.getByRole("link", { name: "Animales" })
        );

        expect(boton).toHaveAttribute("aria-expanded", "false");
    });
});