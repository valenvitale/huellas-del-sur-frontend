import { beforeEach, describe, expect, it, vi } from "vitest";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Route, Routes, useLocation } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";
import AnimalDetalle from "../../pages/AnimalDetalle";
import AnimalEditar from "../../pages/AnimalEditar";
import { actualizarAnimal, eliminarAnimal, obtenerAnimalPorId } from "../../services/animalesService";
import { obtenerRefugios } from "../../services/refugiosService";
import { luna } from "../fixtures/animales";
import { crearContextoAuth } from "../fixtures/auth";
import { refugio1, refugio2 } from "../fixtures/refugios";

vi.mock("../../services/animalesService", () => ({
    actualizarAnimal: vi.fn(),
    eliminarAnimal: vi.fn(),
    obtenerAnimalPorId: vi.fn(),
}));

vi.mock("../../services/refugiosService", () => ({
    obtenerRefugios: vi.fn(),
}));

function Catalogo() {
    return <p role="status">{useLocation().state?.mensaje}</p>;
}

function renderizarGestion(ruta: string, refugioId: string) {
    return render(
        <AuthContext.Provider value={crearContextoAuth({
            id: "usuario-refugio", nombre: "Refugio", email: "refugio@example.com",
            telefono: "2910000000", rol: "refugio", refugioId
        })}>
            <MemoryRouter initialEntries={[ruta]}>
                <Routes>
                    <Route path="/animales/:id/editar" element={<AnimalEditar />} />
                    <Route path="/animales/:id" element={<AnimalDetalle />} />
                    <Route path="/animales" element={<Catalogo />} />
                </Routes>
            </MemoryRouter>
        </AuthContext.Provider>
    );
}

describe("Gestión de animales", () => {
    const respuestaAnimal = { code: 200, msg: "OK", data: { animal: luna } };

    beforeEach(() => {
        vi.resetAllMocks();
        vi.mocked(obtenerAnimalPorId).mockResolvedValue(respuestaAnimal);
        vi.mocked(actualizarAnimal).mockResolvedValue(respuestaAnimal);
        vi.mocked(obtenerRefugios).mockResolvedValue({
            code: 200, msg: "OK",
            data: {
                refugios: [{ ...refugio1, estado: "inactivo" }, refugio2],
                pagination: { page: 1, limit: 100, total: 2, totalPages: 1 }
            }
        });
    });

    it("rechaza la edición de un animal ajeno antes de consultar refugios", async () => {
        renderizarGestion("/animales/1/editar", "2");

        expect(await screen.findByRole("alert")).toHaveTextContent("No tenés permisos para editar este animal.");
        expect(obtenerRefugios).not.toHaveBeenCalled();
        expect(screen.queryByRole("button", { name: "Guardar cambios" })).not.toBeInTheDocument();
    });

    it("carga y conserva el refugio propio inactivo al editar", async () => {
        renderizarGestion("/animales/1/editar", "1");

        const guardar = await screen.findByRole("button", { name: "Guardar cambios" });
        const refugio = screen.getByLabelText(/Refugio responsable/);
        expect(refugio).toBeDisabled();
        expect(refugio).toHaveValue("1");
        expect(within(refugio).getByRole("option", { name: refugio1.nombre })).toBeInTheDocument();
        expect(obtenerAnimalPorId).toHaveBeenCalledExactlyOnceWith("1");
        expect(obtenerRefugios).toHaveBeenCalledExactlyOnceWith({ page: 1, limit: 100 });

        await userEvent.click(guardar);

        expect(actualizarAnimal).toHaveBeenCalledExactlyOnceWith("1", expect.objectContaining({
            refugioId: "1"
        }));
        expect(await screen.findByText("Animal actualizado correctamente.")).toBeInTheDocument();
    });

    it("oculta edición y eliminación al refugio que no es responsable", async () => {
        renderizarGestion("/animales/1", "2");

        await screen.findByRole("heading", { name: "Conocé a Luna" });
        expect(screen.queryByRole("link", { name: "Editar animal" })).not.toBeInTheDocument();
        expect(screen.queryByRole("button", { name: "Eliminar animal" })).not.toBeInTheDocument();
    });

    it("confirma la eliminación, muestra el error y navega al completar el reintento", async () => {
        vi.mocked(eliminarAnimal)
            .mockRejectedValueOnce(new Error("Falló la eliminación"))
            .mockResolvedValueOnce({ code: 200, msg: "OK", data: null });
        renderizarGestion("/animales/1", "1");

        const eliminar = await screen.findByRole("button", { name: "Eliminar animal" });
        await userEvent.click(eliminar);
        const dialogo = await screen.findByRole("alertdialog");
        expect(eliminarAnimal).not.toHaveBeenCalled();

        await userEvent.click(within(dialogo).getByRole("button", { name: "Cancelar" }));
        expect(screen.queryByRole("alertdialog")).not.toBeInTheDocument();
        expect(eliminarAnimal).not.toHaveBeenCalled();

        await userEvent.click(eliminar);
        const confirmar = within(await screen.findByRole("alertdialog"))
            .getByRole("button", { name: "Eliminar animal" });
        await userEvent.click(confirmar);
        expect(await screen.findByRole("alert")).toHaveTextContent("Falló la eliminación");

        await userEvent.click(confirmar);
        expect(await screen.findByRole("status")).toHaveTextContent("Animal eliminado correctamente.");
        expect(eliminarAnimal).toHaveBeenNthCalledWith(1, "1");
        expect(eliminarAnimal).toHaveBeenNthCalledWith(2, "1");
    });
});
