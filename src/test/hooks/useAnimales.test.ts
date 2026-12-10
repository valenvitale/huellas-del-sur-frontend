import { beforeEach, describe, expect, it, vi } from "vitest";
import { renderHook, act, waitFor } from "@testing-library/react";
import { useAnimales } from "../../hooks/useAnimales";
import { obtenerAnimales } from "../../services/animalesService";

import type {
    AnimalCatalogo,
    AnimalesResponse
} from "../../types/Animal";

vi.mock("../../services/animalesService", () => ({
    obtenerAnimales: vi.fn(),
}));

const obtenerAnimalesMock = vi.mocked(obtenerAnimales);

// Datos de prueba
const animal1 = {
    id: "1",
    nombre: "Luna",
    especie: "perro",
    raza: "Mestizo",
    edad: 3,
    sexo: "hembra",
    tamanio: "mediano",
    estado: "disponible",
    descripcion: "Animal tranquilo y cariñoso.",
    refugioId: "1",
    refugio: {
        id: "1",
        nombre: "Refugio Patitas Felices",
        localidad: "Bahía Blanca"
    }
} as AnimalCatalogo;

const animal2 = {
    id: "2",
    nombre: "Milo",
    especie: "gato",
    raza: "Mestizo",
    edad: 2,
    sexo: "macho",
    tamanio: "pequeno",
    estado: "en_proceso",
    descripcion: "Animal juguetón.",
    refugioId: "2",
    refugio: {
        id: "2",
        nombre: "Refugio Esperanza Animal",
        localidad: "Punta Alta"
    }
} as AnimalCatalogo;

const animal3: AnimalCatalogo = {
    ...animal1,
    id: "3",
    nombre: "Toby"
};

// Crear una respuesta simulada del servicio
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
                totalPages
            }
        }
    };
}

describe("useAnimales", () => {
    beforeEach(() => {
        obtenerAnimalesMock.mockReset();

        obtenerAnimalesMock.mockResolvedValue(
            crearRespuesta([animal1, animal2])
        );
    });

    it("Debe cargar los animales correctamente", async () => {
        const { result: resultado } = renderHook(() => useAnimales());

        await waitFor(() => {
            expect(resultado.current.cargando).toBe(false);
        });

        expect(resultado.current.animales).toEqual([animal1, animal2]);
        expect(resultado.current.total).toBe(2);
        expect(resultado.current.totalPages).toBe(1);
        expect(resultado.current.pagina).toBe(1);
        expect(resultado.current.error).toBe("");

        expect(obtenerAnimalesMock).toHaveBeenCalledWith({
            nombre: "",
            especie: "",
            localidad: "",
            estado: undefined,
            page: 1,
            limit: 6
        });
    });

    it("Debe manejar correctamente un error del servicio", async () => {
        obtenerAnimalesMock.mockRejectedValue(
            new Error("Error de conexión")
        );

        const { result: resultado } = renderHook(() => useAnimales());

        await waitFor(() => {
            expect(resultado.current.cargando).toBe(false);
        });

        expect(resultado.current.error).toBe(
            "No pudimos cargar los animales. Intentá nuevamente."
        );
        expect(resultado.current.animales).toEqual([]);
        expect(resultado.current.total).toBe(0);
    });

    it("Debe manejar correctamente un listado vacío", async () => {
        obtenerAnimalesMock.mockResolvedValue(
            crearRespuesta([], 1, 0, 0)
        );

        const { result: resultado } = renderHook(() => useAnimales());

        await waitFor(() => {
            expect(resultado.current.cargando).toBe(false);
        });

        expect(resultado.current.animales).toEqual([]);
        expect(resultado.current.total).toBe(0);
        expect(resultado.current.error).toBe("");
    });

    it("Debe utilizar correctamente los filtros iniciales", async () => {
        obtenerAnimalesMock.mockResolvedValue(
            crearRespuesta([animal1])
        );

        const { result: resultado } = renderHook(() =>
            useAnimales("Luna", "perro")
        );

        await waitFor(() => {
            expect(resultado.current.cargando).toBe(false);
        });

        expect(resultado.current.filtros.nombre).toBe("Luna");
        expect(resultado.current.filtros.especie).toBe("perro");
        expect(resultado.current.animales).toEqual([animal1]);

        expect(obtenerAnimalesMock).toHaveBeenCalledWith(
            expect.objectContaining({
                nombre: "Luna",
                especie: "perro",
                page: 1,
                limit: 6
            })
        );
    });

    it("Debe filtrar los animales por nombre correctamente", async () => {
        const { result: resultado } = renderHook(() => useAnimales());

        await waitFor(() => {
            expect(resultado.current.cargando).toBe(false);
        });

        obtenerAnimalesMock.mockResolvedValue(
            crearRespuesta([animal1])
        );

        act(() => {
            resultado.current.actualizarFiltro("nombre", "Luna");
        });

        await waitFor(() => {
            expect(resultado.current.cargando).toBe(false);
        });

        expect(resultado.current.filtros.nombre).toBe("Luna");
        expect(resultado.current.animales).toEqual([animal1]);
        expect(resultado.current.total).toBe(1);
        expect(resultado.current.pagina).toBe(1);

        expect(obtenerAnimalesMock).toHaveBeenLastCalledWith(
            expect.objectContaining({
                nombre: "Luna",
                page: 1
            })
        );
    });

    it("Debe filtrar los animales por especie correctamente", async () => {
        const { result: resultado } = renderHook(() => useAnimales());

        await waitFor(() => {
            expect(resultado.current.cargando).toBe(false);
        });

        obtenerAnimalesMock.mockResolvedValue(
            crearRespuesta([animal2])
        );

        act(() => {
            resultado.current.actualizarFiltro("especie", "gato");
        });

        await waitFor(() => {
            expect(resultado.current.cargando).toBe(false);
        });

        expect(resultado.current.filtros.especie).toBe("gato");
        expect(resultado.current.animales).toEqual([animal2]);
        expect(resultado.current.total).toBe(1);

        expect(obtenerAnimalesMock).toHaveBeenLastCalledWith(
            expect.objectContaining({
                especie: "gato",
                page: 1
            })
        );
    });

    it("Debe filtrar los animales por tamaño correctamente", async () => {
        const { result: resultado } = renderHook(() => useAnimales());

        await waitFor(() => {
            expect(resultado.current.cargando).toBe(false);
        });

        obtenerAnimalesMock.mockResolvedValue(
            crearRespuesta([animal1])
        );

        act(() => {
            resultado.current.actualizarFiltro("tamanio", "mediano");
        });

        await waitFor(() => {
            expect(resultado.current.cargando).toBe(false);
        });

        expect(resultado.current.filtros.tamanio).toBe("mediano");
        expect(resultado.current.animales).toEqual([animal1]);
        expect(resultado.current.total).toBe(1);

        expect(obtenerAnimalesMock).toHaveBeenLastCalledWith(
            expect.objectContaining({
                tamanio: "mediano",
                page: 1
            })
        );
    });

    it("Debe filtrar los animales por localidad correctamente", async () => {
        const { result: resultado } = renderHook(() => useAnimales());

        await waitFor(() => {
            expect(resultado.current.cargando).toBe(false);
        });

        obtenerAnimalesMock.mockResolvedValue(
            crearRespuesta([animal2])
        );

        act(() => {
            resultado.current.actualizarFiltro("localidad", "Punta Alta");
        });

        await waitFor(() => {
            expect(resultado.current.cargando).toBe(false);
        });

        expect(resultado.current.filtros.localidad).toBe("Punta Alta");
        expect(resultado.current.animales).toEqual([animal2]);
        expect(resultado.current.total).toBe(1);

        expect(obtenerAnimalesMock).toHaveBeenLastCalledWith(
            expect.objectContaining({
                localidad: "Punta Alta",
                page: 1
            })
        );
    });

    it("Debe filtrar los animales por estado correctamente", async () => {
        const { result: resultado } = renderHook(() => useAnimales());

        await waitFor(() => {
            expect(resultado.current.cargando).toBe(false);
        });

        obtenerAnimalesMock.mockResolvedValue(
            crearRespuesta([animal1])
        );

        act(() => {
            resultado.current.actualizarFiltro("estado", "disponible");
        });

        await waitFor(() => {
            expect(resultado.current.cargando).toBe(false);
        });

        expect(resultado.current.filtros.estado).toBe("disponible");
        expect(resultado.current.animales).toEqual([animal1]);
        expect(resultado.current.total).toBe(1);

        expect(obtenerAnimalesMock).toHaveBeenLastCalledWith(
            expect.objectContaining({
                estado: "disponible",
                page: 1
            })
        );
    });

    it("Debe restablecer los filtros correctamente", async () => {
        obtenerAnimalesMock.mockResolvedValue(
            crearRespuesta([animal1])
        );

        const { result: resultado } = renderHook(() =>
            useAnimales("Luna", "perro")
        );

        await waitFor(() => {
            expect(resultado.current.cargando).toBe(false);
        });

        obtenerAnimalesMock.mockResolvedValue(
            crearRespuesta([animal1, animal2])
        );

        act(() => {
            resultado.current.limpiarFiltros();
        });

        await waitFor(() => {
            expect(resultado.current.cargando).toBe(false);
        });

        expect(resultado.current.filtros.nombre).toBe("");
        expect(resultado.current.filtros.especie).toBe("");
        expect(resultado.current.filtros.localidad).toBe("");
        expect(resultado.current.filtros.estado).toBeUndefined();
        expect(resultado.current.filtros.tamanio).toBeUndefined();
        expect(resultado.current.pagina).toBe(1);
        expect(resultado.current.animales).toEqual([animal1, animal2]);
        expect(resultado.current.total).toBe(2);

        expect(obtenerAnimalesMock).toHaveBeenLastCalledWith({
            nombre: "",
            especie: "",
            localidad: "",
            estado: undefined,
            page: 1,
            limit: 6
        });
    });

    it("Debe avanzar a la siguiente página correctamente", async () => {
        obtenerAnimalesMock.mockResolvedValue(
            crearRespuesta([animal1, animal2], 1, 2, 7)
        );

        const { result: resultado } = renderHook(() => useAnimales());

        await waitFor(() => {
            expect(resultado.current.cargando).toBe(false);
        });

        obtenerAnimalesMock.mockResolvedValue(
            crearRespuesta([animal3], 2, 2, 7)
        );

        act(() => {
            resultado.current.cambiarPagina(2);
        });

        await waitFor(() => {
            expect(resultado.current.cargando).toBe(false);
        });

        expect(resultado.current.pagina).toBe(2);
        expect(resultado.current.totalPages).toBe(2);
        expect(resultado.current.total).toBe(7);
        expect(resultado.current.animales).toEqual([animal3]);

        expect(obtenerAnimalesMock).toHaveBeenLastCalledWith(
            expect.objectContaining({
                page: 2,
                limit: 6
            })
        );
    });

    it("Debe retroceder a la página anterior correctamente", async () => {
        obtenerAnimalesMock.mockResolvedValue(
            crearRespuesta([animal1, animal2], 1, 2, 7)
        );

        const { result: resultado } = renderHook(() => useAnimales());

        await waitFor(() => {
            expect(resultado.current.cargando).toBe(false);
        });

        obtenerAnimalesMock.mockResolvedValue(
            crearRespuesta([animal3], 2, 2, 7)
        );

        act(() => {
            resultado.current.cambiarPagina(2);
        });

        await waitFor(() => {
            expect(resultado.current.cargando).toBe(false);
        });

        expect(resultado.current.pagina).toBe(2);

        obtenerAnimalesMock.mockResolvedValue(
            crearRespuesta([animal1, animal2], 1, 2, 7)
        );

        act(() => {
            resultado.current.cambiarPagina(1);
        });

        await waitFor(() => {
            expect(resultado.current.cargando).toBe(false);
        });

        expect(resultado.current.pagina).toBe(1);
        expect(resultado.current.animales).toEqual([animal1, animal2]);

        expect(obtenerAnimalesMock).toHaveBeenLastCalledWith(
            expect.objectContaining({
                page: 1,
                limit: 6
            })
        );
    });

    it("No debe cambiar a una página inferior a la primera", async () => {
        const { result: resultado } = renderHook(() => useAnimales());

        await waitFor(() => {
            expect(resultado.current.cargando).toBe(false);
        });

        act(() => {
            resultado.current.cambiarPagina(0);
        });

        expect(resultado.current.pagina).toBe(1);
        expect(resultado.current.cargando).toBe(false);

        expect(obtenerAnimalesMock).toHaveBeenCalledTimes(1);
    });

    it("No debe cambiar a una página superior a la última", async () => {
        const { result: resultado } = renderHook(() => useAnimales());

        await waitFor(() => {
            expect(resultado.current.cargando).toBe(false);
        });

        act(() => {
            resultado.current.cambiarPagina(2);
        });

        expect(resultado.current.pagina).toBe(1);
        expect(resultado.current.totalPages).toBe(1);
        expect(resultado.current.cargando).toBe(false);

        expect(obtenerAnimalesMock).toHaveBeenCalledTimes(1);
    });

    it("Debe reiniciar la paginación al modificar un filtro", async () => {
        obtenerAnimalesMock.mockResolvedValue(
            crearRespuesta([animal1, animal2], 1, 2, 7)
        );

        const { result: resultado } = renderHook(() => useAnimales());

        await waitFor(() => {
            expect(resultado.current.cargando).toBe(false);
        });

        obtenerAnimalesMock.mockResolvedValue(
            crearRespuesta([animal3], 2, 2, 7)
        );

        act(() => {
            resultado.current.cambiarPagina(2);
        });

        await waitFor(() => {
            expect(resultado.current.cargando).toBe(false);
        });

        expect(resultado.current.pagina).toBe(2);

        obtenerAnimalesMock.mockResolvedValue(
            crearRespuesta([animal1])
        );

        act(() => {
            resultado.current.actualizarFiltro("nombre", "Luna");
        });

        await waitFor(() => {
            expect(resultado.current.cargando).toBe(false);
        });

        expect(resultado.current.pagina).toBe(1);
        expect(resultado.current.filtros.nombre).toBe("Luna");
        expect(resultado.current.animales).toEqual([animal1]);
        expect(resultado.current.totalPages).toBe(1);

        expect(obtenerAnimalesMock).toHaveBeenLastCalledWith(
            expect.objectContaining({
                nombre: "Luna",
                page: 1
            })
        );
    });

    it("Debe reintentar correctamente después de un error", async () => {
        obtenerAnimalesMock.mockRejectedValue(
            new Error("Error de conexión")
        );

        const { result: resultado } = renderHook(() => useAnimales());

        await waitFor(() => {
            expect(resultado.current.cargando).toBe(false);
        });

        expect(resultado.current.error).toBe(
            "No pudimos cargar los animales. Intentá nuevamente."
        );

        obtenerAnimalesMock.mockResolvedValue(
            crearRespuesta([animal1, animal2])
        );

        act(() => {
            resultado.current.reintentar();
        });

        await waitFor(() => {
            expect(resultado.current.cargando).toBe(false);
        });

        expect(resultado.current.error).toBe("");
        expect(resultado.current.animales).toEqual([animal1, animal2]);
        expect(resultado.current.total).toBe(2);
        expect(resultado.current.pagina).toBe(1);

        expect(obtenerAnimalesMock).toHaveBeenCalledTimes(2);
    });
});