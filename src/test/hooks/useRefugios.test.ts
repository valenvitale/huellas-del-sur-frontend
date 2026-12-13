import { beforeEach, describe, expect, it, vi } from "vitest";
import { renderHook, act, waitFor } from "@testing-library/react";
import { useRefugios } from "../../hooks/useRefugios";
import { obtenerRefugios } from "../../services/refugiosService";
import type { Refugio, RefugiosResponse } from "../../types/Refugio";
import { refugio1, refugio2 } from "../fixtures/refugios";

vi.mock("../../services/refugiosService", () => ({
    obtenerRefugios: vi.fn(),
}));

const obtenerRefugiosMock = vi.mocked(obtenerRefugios);

function crearRespuesta(
    refugios: Refugio[],
    page = 1,
    totalPages = 1,
    total = refugios.length
): RefugiosResponse {
    return {
        msg: "OK",
        code: 200,
        data: {
            refugios,
            pagination: {
                page,
                limit: 2,
                total,
                totalPages,
            },
        },
    };
}

describe("useRefugios", () => {
    beforeEach(() => {
        obtenerRefugiosMock.mockReset();
        obtenerRefugiosMock.mockResolvedValue(
            crearRespuesta([refugio1, refugio2])
        );
    });

    it("Debe obtener el listado de refugios correctamente", async () => {
        const { result: resultado } = renderHook(() => useRefugios());

        await waitFor(() => {
            expect(resultado.current.cargando).toBe(false);
        });

        expect(resultado.current.refugios).toEqual([refugio1, refugio2]);
        expect(resultado.current.totalRefugios).toBe(2);
        expect(resultado.current.totalPaginas).toBe(1);
        expect(resultado.current.pagina).toBe(1);
        expect(resultado.current.error).toBeNull();

        expect(obtenerRefugiosMock).toHaveBeenCalledWith({
            nombre: "",
            localidad: "",
            page: 1,
            limit: 2
        });
    });

    it("Debe devolver un error al obtener los refugios", async () => {
        obtenerRefugiosMock.mockRejectedValue(
            new Error("Error de conexión")
        );

        const { result: resultado } = renderHook(() => useRefugios());

        await waitFor(() => {
            expect(resultado.current.cargando).toBe(false);
        });

        expect(resultado.current.error).toBe("Error de conexión");
        expect(resultado.current.refugios).toEqual([]);
        expect(resultado.current.totalRefugios).toBe(0);
    });

    it("Debe obtener un listado vacio de refugios", async () => {
        obtenerRefugiosMock.mockResolvedValue(
            crearRespuesta([])
        );
        const { result: resultado } = renderHook(() => useRefugios());

        await waitFor(() => {
            expect(resultado.current.cargando).toBe(false);
        });

        expect(resultado.current.refugios).toEqual([]);
        expect(resultado.current.totalRefugios).toBe(0);
        expect(resultado.current.error).toBeNull();
    });

    it("Debe filtrar los refugios por nombre correctamente", async () => {
        const { result: resultado } = renderHook(() => useRefugios());

        await waitFor(() => {
            expect(resultado.current.cargando).toBe(false);
        });

        obtenerRefugiosMock.mockResolvedValue(
            crearRespuesta([refugio1])
        );

        act(() => {
            resultado.current.cambiarBusqueda("Patitas");
        });

        await waitFor(() => {
            expect(resultado.current.cargando).toBe(false);
        });

        expect(resultado.current.busqueda).toBe("Patitas");
        expect(resultado.current.refugios).toEqual([refugio1]);
        expect(resultado.current.totalRefugios).toBe(1);
        expect(resultado.current.pagina).toBe(1);
        expect(resultado.current.error).toBeNull();

        expect(obtenerRefugiosMock).toHaveBeenLastCalledWith({
            nombre: "Patitas",
            localidad: "",
            page: 1,
            limit: 2
        });
    });

    it("Debe filtrar los refugios por localidad correctamente", async () => {
        const { result: resultado } = renderHook(() => useRefugios());

        await waitFor(() => {
            expect(resultado.current.cargando).toBe(false);
        });

        obtenerRefugiosMock.mockResolvedValue(
            crearRespuesta([refugio2])
        );

        act(() => {
            resultado.current.cambiarLocalidad("Punta Alta");
        });

        await waitFor(() => {
            expect(resultado.current.cargando).toBe(false);
        });

        expect(resultado.current.localidad).toBe("Punta Alta");
        expect(resultado.current.refugios).toEqual([refugio2]);
        expect(resultado.current.totalRefugios).toBe(1);
        expect(resultado.current.pagina).toBe(1);
        expect(resultado.current.error).toBeNull();

        expect(obtenerRefugiosMock).toHaveBeenLastCalledWith({
            nombre: "",
            localidad: "Punta Alta",
            page: 1,
            limit: 2
        });
    });

    it("Debe avanzar a la siguiente página correctamente", async () => {
        obtenerRefugiosMock.mockResolvedValue(
            crearRespuesta([refugio1, refugio2], 1, 2, 3)
        );

        const { result: resultado } = renderHook(() => useRefugios());

        await waitFor(() => {
            expect(resultado.current.cargando).toBe(false);
        });

        obtenerRefugiosMock.mockResolvedValue(
            crearRespuesta([refugio2], 2, 2, 3)
        );

        act(() => {
            resultado.current.paginaSiguiente();
        });

        await waitFor(() => {
            expect(resultado.current.cargando).toBe(false);
        });

        expect(resultado.current.pagina).toBe(2);
        expect(resultado.current.totalPaginas).toBe(2);
        expect(resultado.current.totalRefugios).toBe(3);
        expect(resultado.current.refugios).toEqual([refugio2]);

        expect(obtenerRefugiosMock).toHaveBeenLastCalledWith({
            nombre: "",
            localidad: "",
            page: 2,
            limit: 2
        });
    });

    it("Debe retroceder a la página anterior correctamente", async () => {
        obtenerRefugiosMock.mockResolvedValue(
            crearRespuesta([refugio1, refugio2], 1, 2, 3)
        );

        const { result: resultado } = renderHook(() => useRefugios());

        await waitFor(() => {
            expect(resultado.current.cargando).toBe(false);
        });

        obtenerRefugiosMock.mockResolvedValue(
            crearRespuesta([refugio2], 2, 2, 3)
        );

        act(() => {
            resultado.current.paginaSiguiente();
        });

        await waitFor(() => {
            expect(resultado.current.cargando).toBe(false);
        });

        expect(resultado.current.pagina).toBe(2);

        obtenerRefugiosMock.mockResolvedValue(
            crearRespuesta([refugio1, refugio2], 1, 2, 3)
        );

        act(() => {
            resultado.current.paginaAnterior();
        });

        await waitFor(() => {
            expect(resultado.current.cargando).toBe(false);
        });

        expect(resultado.current.pagina).toBe(1);
        expect(resultado.current.refugios).toEqual([refugio1, refugio2]);

        expect(obtenerRefugiosMock).toHaveBeenLastCalledWith({
            nombre: "",
            localidad: "",
            page: 1,
            limit: 2
        });
    });

    it("No debe retroceder si se encuentra en la primera página", async () => {
        const { result: resultado } = renderHook(() => useRefugios());

        await waitFor(() => {
            expect(resultado.current.cargando).toBe(false);
        });

        act(() => {
            resultado.current.paginaAnterior();
        });

        expect(resultado.current.pagina).toBe(1);
        expect(resultado.current.cargando).toBe(false);

        expect(obtenerRefugiosMock).toHaveBeenCalledTimes(1);
    });

    it("No debe avanzar si se encuentra en la última página", async () => {
        const { result: resultado } = renderHook(() => useRefugios());

        await waitFor(() => {
            expect(resultado.current.cargando).toBe(false);
        });

        act(() => {
            resultado.current.paginaSiguiente();
        });

        expect(resultado.current.pagina).toBe(1);
        expect(resultado.current.totalPaginas).toBe(1);
        expect(resultado.current.cargando).toBe(false);

        expect(obtenerRefugiosMock).toHaveBeenCalledTimes(1);
    });

    it("Debe reiniciar la paginación al cambiar el filtro de búsqueda", async () => {
        obtenerRefugiosMock.mockResolvedValue(
            crearRespuesta([refugio1, refugio2], 1, 2, 3)
        );

        const { result: resultado } = renderHook(() => useRefugios());

        await waitFor(() => {
            expect(resultado.current.cargando).toBe(false);
        });

        obtenerRefugiosMock.mockResolvedValue(
            crearRespuesta([refugio2], 2, 2, 3)
        );

        act(() => {
            resultado.current.paginaSiguiente();
        });

        await waitFor(() => {
            expect(resultado.current.cargando).toBe(false);
        });

        expect(resultado.current.pagina).toBe(2);

        obtenerRefugiosMock.mockResolvedValue(
            crearRespuesta([refugio1])
        );

        act(() => {
            resultado.current.cambiarBusqueda("Patitas");
        });

        await waitFor(() => {
            expect(resultado.current.cargando).toBe(false);
        });

        expect(resultado.current.pagina).toBe(1);
        expect(resultado.current.busqueda).toBe("Patitas");
        expect(resultado.current.totalPaginas).toBe(1);
        expect(resultado.current.refugios).toEqual([refugio1]);

        expect(obtenerRefugiosMock).toHaveBeenLastCalledWith({
            nombre: "Patitas",
            localidad: "",
            page: 1,
            limit: 2
        });
    });

    it("No debe realizar otra petición si los filtros no cambian", async () => {
        const { result: resultado } = renderHook(() => useRefugios());

        await waitFor(() => {
            expect(resultado.current.cargando).toBe(false);
        });

        act(() => {
            resultado.current.cambiarBusqueda("");
            resultado.current.cambiarLocalidad("");
        });

        expect(resultado.current.busqueda).toBe("");
        expect(resultado.current.localidad).toBe("");
        expect(resultado.current.pagina).toBe(1);
        expect(resultado.current.cargando).toBe(false);
        expect(resultado.current.refugios).toEqual([refugio1, refugio2]);

        expect(obtenerRefugiosMock).toHaveBeenCalledTimes(1);
    });
});