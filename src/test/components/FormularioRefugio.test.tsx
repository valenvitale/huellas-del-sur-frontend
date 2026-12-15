import { beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Routes, Route, useParams } from "react-router-dom";
import FormularioRefugio from "../../components/refugios/FormularioRefugio";
import { AuthContext } from "../../context/AuthContext";
import type { Usuario } from "../../types/Usuario";
import { crearContextoAuth } from "../fixtures/auth";
import { useFormularioRefugio } from "../../hooks/useFormularioRefugio";
import type { RefugioInput } from "../../types/Refugio";

vi.mock("../../hooks/useFormularioRefugio", () => ({
    useFormularioRefugio: vi.fn()
}));

const useFormularioRefugioMock = vi.mocked(useFormularioRefugio);

const refugioInicial: RefugioInput = {
    nombre: "",
    direccion: "",
    localidad: "",
    telefono: "",
    email: "",
    descripcion: "",
    estado: "activo"
};

const handleChangeMock = vi.fn();
const guardarMock = vi.fn();

function crearUsuario(
    rol: Usuario["rol"],
    refugioId?: string
): Usuario {
    return {
        id: "1",
        nombre: "Usuario Demo",
        email: "demo@huellas.com",
        telefono: "2911234567",
        rol,
        ...(refugioId !== undefined ? { refugioId } : {})
    };
}

function DetalleRefugioPrueba() {
    const { id } = useParams();

    return <h1>Detalle del refugio {id}</h1>;
}

function renderizarFormulario(
    usuario: Usuario | null = null,
    ruta: string = "/refugios/nuevo"
) {
    const contexto = crearContextoAuth(usuario);

    render(
        <AuthContext.Provider value={contexto}>
            <MemoryRouter initialEntries={[ruta]}>
                <Routes>
                    <Route
                        path="/refugios/nuevo"
                        element={<FormularioRefugio />}
                    />
                    <Route
                        path="/refugios/:id/editar"
                        element={<FormularioRefugio />}
                    />
                    <Route
                        path="/refugios/:id"
                        element={<DetalleRefugioPrueba />}
                    />
                    <Route
                        path="/refugios"
                        element={<h1>Listado de refugios</h1>}
                    />
                    <Route
                        path="/login"
                        element={<h1>Iniciar sesión</h1>}
                    />
                </Routes>
            </MemoryRouter>
        </AuthContext.Provider>
    );
}

describe("FormularioRefugio", () => {
    beforeEach(() => {
        vi.resetAllMocks();

        useFormularioRefugioMock.mockReturnValue({
            refugio: { ...refugioInicial },
            cargando: false,
            guardando: false,
            error: "",
            errorCarga: "",
            handleChange: handleChangeMock,
            guardar: guardarMock
        });
    });

    it("Debe renderizar el formulario de creación", () => {
        renderizarFormulario(crearUsuario("administrador"));

        expect(
            screen.getByRole("heading", { name: "Nuevo refugio" })
        ).toBeInTheDocument();

        expect(
            screen.getByRole("button", { name: "Guardar" })
        ).toBeInTheDocument();

        expect(
            screen.getByRole("button", { name: "Cancelar" })
        ).toBeInTheDocument();

        expect(useFormularioRefugioMock).toHaveBeenCalledWith(
            undefined,
            true
        );
    });

    it("Debe renderizar el formulario de edición", () => {
        renderizarFormulario(
            crearUsuario("administrador"),
            "/refugios/1/editar"
        );

        expect(
            screen.getByRole("heading", { name: "Editar refugio" })
        ).toBeInTheDocument();

        expect(
            screen.getByRole("button", { name: "Guardar" })
        ).toBeInTheDocument();

        expect(
            screen.getByRole("button", { name: "Cancelar" })
        ).toBeInTheDocument();

        expect(useFormularioRefugioMock).toHaveBeenCalledWith(
            "1",
            true
        );
    });

    it("Debe redirigir al login cuando no hay sesión", async () => {
        renderizarFormulario();

        expect(
            await screen.findByRole("heading", {
                name: "Iniciar sesión"
            })
        ).toBeInTheDocument();

        expect(useFormularioRefugioMock).toHaveBeenCalledWith(
            undefined,
            false
        );
    });

    it("Debe impedir el acceso a un usuario adoptante", async () => {
        renderizarFormulario(crearUsuario("adoptante"));

        expect(
            await screen.findByRole("heading", {
                name: "Listado de refugios"
            })
        ).toBeInTheDocument();

        expect(useFormularioRefugioMock).toHaveBeenCalledWith(
            undefined,
            false
        );
    });

    it("Debe permitir que un refugio edite sus propios datos", () => {
        renderizarFormulario(
            crearUsuario("refugio", "1"),
            "/refugios/1/editar"
        );

        expect(
            screen.getByRole("heading", { name: "Editar refugio" })
        ).toBeInTheDocument();

        expect(useFormularioRefugioMock).toHaveBeenCalledWith(
            "1",
            true
        );
    });

    it("Debe impedir que un refugio edite los datos de otro", async () => {
        renderizarFormulario(
            crearUsuario("refugio", "2"),
            "/refugios/1/editar"
        );

        expect(
            await screen.findByRole("heading", {
                name: "Listado de refugios"
            })
        ).toBeInTheDocument();

        expect(useFormularioRefugioMock).toHaveBeenCalledWith(
            "1",
            false
        );
    });

    it("Debe mostrar el estado de carga", () => {
        useFormularioRefugioMock.mockReturnValue({
            refugio: { ...refugioInicial },
            cargando: true,
            guardando: false,
            error: "",
            errorCarga: "",
            handleChange: handleChangeMock,
            guardar: guardarMock
        });

        renderizarFormulario(
            crearUsuario("administrador"),
            "/refugios/1/editar"
        );

        expect(
            screen.getByText("Cargando refugio...")
        ).toBeInTheDocument();

        expect(
            screen.queryByRole("button", { name: "Guardar" })
        ).not.toBeInTheDocument();
    });

    it("Debe mostrar los errores de carga", () => {
        useFormularioRefugioMock.mockReturnValue({
            refugio: { ...refugioInicial },
            cargando: false,
            guardando: false,
            error: "",
            errorCarga: "Refugio no encontrado.",
            handleChange: handleChangeMock,
            guardar: guardarMock
        });

        renderizarFormulario(
            crearUsuario("administrador"),
            "/refugios/999/editar"
        );

        expect(screen.getByRole("alert")).toHaveTextContent(
            "Refugio no encontrado."
        );

        expect(
            screen.getByRole("button", { name: "Volver" })
        ).toBeInTheDocument();

        expect(
            screen.queryByRole("button", { name: "Guardar" })
        ).not.toBeInTheDocument();
    });

    it("Debe ejecutar handleChange al modificar un campo", async () => {
        const user = userEvent.setup();

        renderizarFormulario(crearUsuario("administrador"));

        const nombre = screen.getByPlaceholderText(
            "Ingresá el nombre del refugio"
        );

        await user.type(nombre, "R");

        expect(handleChangeMock).toHaveBeenCalledWith(
            "nombre",
            "R"
        );
    });

    it("Debe mostrar los errores de validación", () => {
        useFormularioRefugioMock.mockReturnValue({
            refugio: { ...refugioInicial },
            cargando: false,
            guardando: false,
            error: "El nombre es obligatorio.",
            errorCarga: "",
            handleChange: handleChangeMock,
            guardar: guardarMock
        });

        renderizarFormulario(crearUsuario("administrador"));

        expect(screen.getByRole("alert")).toHaveTextContent(
            "El nombre es obligatorio."
        );
    });

    it("Debe deshabilitar los botones durante el guardado", () => {
        useFormularioRefugioMock.mockReturnValue({
            refugio: { ...refugioInicial },
            cargando: false,
            guardando: true,
            error: "",
            errorCarga: "",
            handleChange: handleChangeMock,
            guardar: guardarMock
        });

        renderizarFormulario(crearUsuario("administrador"));

        expect(
            screen.getByRole("button", { name: "Guardando..." })
        ).toBeDisabled();

        expect(
            screen.getByRole("button", { name: "Cancelar" })
        ).toBeDisabled();
    });

    it("Debe guardar y navegar al detalle del refugio", async () => {
        const user = userEvent.setup();

        const alertMock = vi
            .spyOn(window, "alert")
            .mockImplementation(() => {});

        guardarMock.mockResolvedValue({
            msg: "Refugio creado correctamente",
            code: 201,
            data: {
                refugio: {
                    id: "3",
                    ...refugioInicial
                }
            }
        });

        try {
            renderizarFormulario(crearUsuario("administrador"));

            await user.click(
                screen.getByRole("button", { name: "Guardar" })
            );

            expect(guardarMock).toHaveBeenCalledTimes(1);

            expect(alertMock).toHaveBeenCalledWith(
                "Refugio creado correctamente"
            );

            expect(
                await screen.findByRole("heading", {
                    name: "Detalle del refugio 3"
                })
            ).toBeInTheDocument();
        } finally {
            alertMock.mockRestore();
        }
    });

    it("Debe cancelar el formulario de creación", async () => {
        const user = userEvent.setup();

        renderizarFormulario(crearUsuario("administrador"));

        await user.click(
            screen.getByRole("button", { name: "Cancelar" })
        );

        expect(
            await screen.findByRole("heading", {
                name: "Listado de refugios"
            })
        ).toBeInTheDocument();

        expect(guardarMock).not.toHaveBeenCalled();
    });

    it("Debe cancelar el formulario de edición", async () => {
        const user = userEvent.setup();

        renderizarFormulario(
            crearUsuario("administrador"),
            "/refugios/1/editar"
        );

        await user.click(
            screen.getByRole("button", { name: "Cancelar" })
        );

        expect(
            await screen.findByRole("heading", {
                name: "Detalle del refugio 1"
            })
        ).toBeInTheDocument();

        expect(guardarMock).not.toHaveBeenCalled();
    });
});