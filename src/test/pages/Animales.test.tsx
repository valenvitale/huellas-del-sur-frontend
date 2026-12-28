import { beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";

import { generarAnimalesPDF } from "../../utils/animalesPdf";
import Animales from "../../pages/Animales";
import { AuthContext } from "../../context/AuthContext";
import { obtenerAnimales } from "../../services/animalesService";
import type {
    AnimalCatalogo,
    AnimalesResponse,
} from "../../types/Animal";

import { luna, simon } from "../fixtures/animales";
import { crearContextoAuth } from "../fixtures/auth";

vi.mock("../../services/animalesService", () => ({
    obtenerAnimales: vi.fn(),
}));

vi.mock("../../utils/animalesPdf", () => ({
    generarAnimalesPDF: vi.fn(),
}));

const obtenerAnimalesMock = vi.mocked(obtenerAnimales);

function crearRespuesta(
    animales: AnimalCatalogo[],
    page = 1,
    totalPages = 1,
    total = animales.length
): AnimalesResponse {
    return {
        msg: "OK",
        code: 200,
        data: {
            animales,
            pagination: {
                page,
                limit: 6,
                total,
                totalPages,
            },
        },
    };
}

function renderizarCatalogo(
    ruta = "/animales",
    usuario: Parameters<typeof crearContextoAuth>[0] = null
) {
    return render(
        <AuthContext.Provider value={crearContextoAuth(usuario)}>
            <MemoryRouter initialEntries={[ruta]}>
                <Animales />
            </MemoryRouter>
        </AuthContext.Provider>
    );
}

describe("Animales", () => {
    beforeEach(() => {
        obtenerAnimalesMock.mockReset();
        vi.mocked(generarAnimalesPDF).mockClear();

        obtenerAnimalesMock.mockResolvedValue(
            crearRespuesta([luna, simon])
        );
    });

    it("renderiza el listado de animales", async () => {
        renderizarCatalogo();

        expect(
            await screen.findByRole("heading", { name: "Luna" })
        ).toBeInTheDocument();

        expect(
            screen.getByRole("heading", { name: "Simón" })
        ).toBeInTheDocument();
    });

    it("muestra la cantidad de animales encontrados", async () => {
        renderizarCatalogo();

        expect(
            await screen.findByText("2 animales encontrados")
        ).toBeInTheDocument();
    });

    it("muestra el mensaje de carga inicial", async () => {
        renderizarCatalogo();

        expect(
            screen.getByText("Cargando animales...")
        ).toBeInTheDocument();

        await screen.findByText("2 animales encontrados");
    });

    it("envía el filtro de búsqueda por nombre", async () => {
        const user = userEvent.setup();

        renderizarCatalogo();

        await screen.findByText("2 animales encontrados");

        obtenerAnimalesMock.mockResolvedValue(
            crearRespuesta([luna])
        );

        await user.type(
            screen.getByLabelText("Buscar por nombre"),
            "Luna"
        );

        await waitFor(() => {
            expect(obtenerAnimalesMock).toHaveBeenLastCalledWith(
                expect.objectContaining({
                    nombre: "Luna",
                    page: 1,
                })
            );
        });

        expect(
            await screen.findByText("1 animal encontrado")
        ).toBeInTheDocument();

        expect(
            screen.queryByRole("heading", { name: "Simón" })
        ).not.toBeInTheDocument();
    });

    it("envía el filtro por especie", async () => {
        const user = userEvent.setup();

        renderizarCatalogo();

        await screen.findByText("2 animales encontrados");

        obtenerAnimalesMock.mockResolvedValue(
            crearRespuesta([simon])
        );

        await user.selectOptions(
            screen.getByLabelText("Especie"),
            "gato"
        );

        await waitFor(() => {
            expect(obtenerAnimalesMock).toHaveBeenLastCalledWith(
                expect.objectContaining({
                    especie: "gato",
                    page: 1,
                })
            );
        });

        expect(
            await screen.findByRole("heading", { name: "Simón" })
        ).toBeInTheDocument();

        expect(
            screen.queryByRole("heading", { name: "Luna" })
        ).not.toBeInTheDocument();
    });

    it("envía el filtro por tamaño", async () => {
        const user = userEvent.setup();

        renderizarCatalogo();

        await screen.findByText("2 animales encontrados");

        await user.selectOptions(
            screen.getByLabelText("Tamaño"),
            "pequeno"
        );

        await waitFor(() => {
            expect(obtenerAnimalesMock).toHaveBeenLastCalledWith(
                expect.objectContaining({
                    tamanio: "pequeno",
                    page: 1,
                })
            );
        });
    });

    it("envía el filtro por localidad", async () => {
        const user = userEvent.setup();

        renderizarCatalogo();

        await screen.findByText("2 animales encontrados");

        await user.selectOptions(
            screen.getByLabelText("Localidad"),
            "Bahía Blanca"
        );

        await waitFor(() => {
            expect(obtenerAnimalesMock).toHaveBeenLastCalledWith(
                expect.objectContaining({
                    localidad: "Bahía Blanca",
                    page: 1,
                })
            );
        });
    });

    it("envía el filtro por estado de adopción", async () => {
        const user = userEvent.setup();

        renderizarCatalogo();

        await screen.findByText("2 animales encontrados");

        await user.selectOptions(
            screen.getByLabelText("Estado de adopción"),
            "disponible"
        );

        await waitFor(() => {
            expect(obtenerAnimalesMock).toHaveBeenLastCalledWith(
                expect.objectContaining({
                    estado: "disponible",
                    page: 1,
                })
            );
        });
    });

    it("permite restablecer los filtros", async () => {
        const user = userEvent.setup();

        renderizarCatalogo();

        await screen.findByText("2 animales encontrados");

        await user.selectOptions(
            screen.getByLabelText("Especie"),
            "gato"
        );

        await user.click(
            screen.getByRole("button", {
                name: "Restablecer filtros",
            })
        );

        expect(
            screen.getByLabelText("Especie")
        ).toHaveValue("");

        await waitFor(() => {
            expect(obtenerAnimalesMock).toHaveBeenLastCalledWith(
                expect.objectContaining({
                    nombre: "",
                    especie: "",
                    localidad: "",
                    estado: undefined,
                    page: 1,
                })
            );
        });
    });

    it("permite avanzar a la siguiente página", async () => {
        const user = userEvent.setup();

        obtenerAnimalesMock.mockResolvedValue(
            crearRespuesta([luna], 1, 2, 7)
        );

        renderizarCatalogo();

        expect(
            await screen.findByText("Página 1 de 2")
        ).toBeInTheDocument();

        expect(
            screen.getByRole("button", { name: "Anterior" })
        ).toBeDisabled();

        obtenerAnimalesMock.mockResolvedValue(
            crearRespuesta([simon], 2, 2, 7)
        );

        await user.click(
            screen.getByRole("button", { name: "Siguiente" })
        );

        expect(
            await screen.findByText("Página 2 de 2")
        ).toBeInTheDocument();

        expect(
            screen.getByRole("button", { name: "Siguiente" })
        ).toBeDisabled();

        expect(obtenerAnimalesMock).toHaveBeenLastCalledWith(
            expect.objectContaining({ page: 2 })
        );
    });

    it("muestra un mensaje cuando no hay resultados", async () => {
        obtenerAnimalesMock.mockResolvedValue(
            crearRespuesta([], 1, 0)
        );

        renderizarCatalogo();

        expect(
            await screen.findByText("No encontramos animales")
        ).toBeInTheDocument();
    });

    it("muestra un mensaje cuando falla el servicio", async () => {
        obtenerAnimalesMock.mockRejectedValue(
            new Error("Error de conexión")
        );

        renderizarCatalogo();

        expect(
            await screen.findByRole("alert")
        ).toHaveTextContent(
            "No pudimos cargar los animales"
        );
    });

    it("permite reintentar después de un error", async () => {
        const user = userEvent.setup();

        obtenerAnimalesMock.mockRejectedValueOnce(
            new Error("Error de conexión")
        );

        renderizarCatalogo();

        await screen.findByRole("alert");

        await user.click(
            screen.getByRole("button", { name: "Reintentar" })
        );

        expect(
            await screen.findByText("2 animales encontrados")
        ).toBeInTheDocument();
    });

    it("recibe el filtro de especie desde la URL", async () => {
        renderizarCatalogo("/animales?especie=gato");

        await screen.findByText("2 animales encontrados");

        expect(obtenerAnimalesMock).toHaveBeenCalledWith(
            expect.objectContaining({
                especie: "gato",
            })
        );

        expect(
            screen.getByLabelText("Especie")
        ).toHaveValue("gato");
    });

    it("no muestra acciones administrativas a visitantes", async () => {
        renderizarCatalogo();

        await screen.findByText("2 animales encontrados");

        expect(
            screen.queryByRole("link", {
                name: "Registrar animal",
            })
        ).not.toBeInTheDocument();

        expect(
            screen.queryByRole("button", {
                name: "Exportar PDF",
            })
        ).not.toBeInTheDocument();
    });

    it("permite exportar PDF al adoptante sin registrar animales", async () => {
        renderizarCatalogo("/animales", {
            id: "1",
            nombre: "Adoptante Demo",
            email: "adoptante@huellas.com",
            telefono: "2910000000",
            rol: "adoptante",
        });

        await screen.findByText("2 animales encontrados");

        expect(
            screen.getByRole("button", {
                name: "Exportar PDF",
            })
        ).toBeEnabled();

        expect(
            screen.queryByRole("link", {
                name: "Registrar animal",
            })
        ).not.toBeInTheDocument();
    });

    it("permite exportar PDF y registrar animales al refugio", async () => {
        renderizarCatalogo("/animales", {
            id: "2",
            nombre: "Refugio Demo",
            email: "refugio@huellas.com",
            telefono: "2910000000",
            rol: "refugio",
            refugioId: "1",
        });

        await screen.findByText("2 animales encontrados");

        expect(
            screen.getByRole("button", {
                name: "Exportar PDF",
            })
        ).toBeEnabled();

        expect(
            screen.getByRole("link", {
                name: "Registrar animal",
            })
        ).toBeInTheDocument();
    });

    it("permite exportar PDF y registrar animales al administrador", async () => {
        renderizarCatalogo("/animales", {
            id: "3",
            nombre: "Administrador Demo",
            email: "admin@huellas.com",
            telefono: "2910000000",
            rol: "administrador",
        });

        await screen.findByText("2 animales encontrados");

        expect(
            screen.getByRole("button", {
                name: "Exportar PDF",
            })
        ).toBeEnabled();

        expect(
            screen.getByRole("link", {
                name: "Registrar animal",
            })
        ).toBeInTheDocument();
    });

    const refugio = {
        id: "2",
        nombre: "Refugio Demo",
        email: "refugio@huellas.com",
        telefono: "2910000000",
        rol: "refugio",
        refugioId: "1",
    } as const;

    it("exporta todas las páginas con los filtros actuales en lotes de 100", async () => {
        obtenerAnimalesMock
            .mockResolvedValueOnce(crearRespuesta([luna]))
            .mockResolvedValueOnce(crearRespuesta([luna], 1, 2, 101))
            .mockResolvedValueOnce(crearRespuesta([simon], 2, 2, 101));

        renderizarCatalogo("/animales?nombre=Luna&especie=perro", refugio);
        await screen.findByText("1 animal encontrado");
        await userEvent.click(screen.getByRole("button", { name: "Exportar PDF" }));

        expect(obtenerAnimalesMock).toHaveBeenCalledTimes(3);
        expect(obtenerAnimalesMock).toHaveBeenNthCalledWith(2,
            expect.objectContaining({ nombre: "Luna", especie: "perro", page: 1, limit: 100 })
        );
        expect(obtenerAnimalesMock).toHaveBeenNthCalledWith(3,
            expect.objectContaining({ nombre: "Luna", especie: "perro", page: 2, limit: 100 })
        );
        expect(generarAnimalesPDF).toHaveBeenCalledExactlyOnceWith([luna, simon]);
    });

    it("muestra el error de exportación y permite volver a intentarlo", async () => {
        obtenerAnimalesMock
            .mockResolvedValueOnce(crearRespuesta([luna]))
            .mockResolvedValueOnce(crearRespuesta([luna], 1, 2, 101))
            .mockRejectedValueOnce(new Error("Falló la descarga"));

        renderizarCatalogo("/animales", refugio);
        await screen.findByText("1 animal encontrado");
        await userEvent.click(screen.getByRole("button", { name: "Exportar PDF" }));

        expect(await screen.findByRole("alert")).toHaveTextContent("Falló la descarga");
        expect(generarAnimalesPDF).not.toHaveBeenCalled();
        expect(screen.getByRole("button", { name: "Exportar PDF" })).toBeEnabled();
    });

    it("oculta la exportación a una cuenta de refugio sin refugio asignado", async () => {
        renderizarCatalogo("/animales", { ...refugio, refugioId: undefined });
        await screen.findByText("2 animales encontrados");

        expect(screen.queryByRole("button", { name: "Exportar PDF" })).not.toBeInTheDocument();
    });
});
