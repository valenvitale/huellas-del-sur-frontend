import { beforeEach, describe, expect, it, vi } from "vitest";
import { renderHook, act, waitFor } from "@testing-library/react";
import { useRefugioDetalle } from "../../hooks/useRefugioDetalle";

import {
    obtenerRefugioPorId,
    eliminarRefugio
} from "../../services/refugiosService";

import type {
    Refugio,
    RefugioResponse,
    EliminarRefugioResponse
} from "../../types/Refugio";

import { refugio1, refugio2 } from "../fixtures/refugios";

vi.mock("../../services/refugiosService", () => ({
    obtenerRefugioPorId: vi.fn(),
    eliminarRefugio: vi.fn()
}));

const obtenerRefugioPorIdMock = vi.mocked(obtenerRefugioPorId);
const eliminarRefugioMock = vi.mocked(eliminarRefugio);

// Crear una respuesta simulada del servicio
function crearRespuesta(refugio: Refugio): RefugioResponse {
    return {
        msg: "OK",
        code: 200,
        data: {
            refugio
        }
    };
}

const respuestaEliminar = {
    msg: "Refugio eliminado correctamente",
    code: 200
} as EliminarRefugioResponse;

describe("useRefugioDetalle", () => {
    beforeEach(() => {
        obtenerRefugioPorIdMock.mockReset();
        eliminarRefugioMock.mockReset();

        obtenerRefugioPorIdMock.mockResolvedValue(
            crearRespuesta(refugio1)
        );

        eliminarRefugioMock.mockResolvedValue(
            respuestaEliminar
        );
    });

    it("Debe obtener un refugio correctamente", async () => {
        const { result: resultado } = renderHook(() =>
            useRefugioDetalle("1")
        );

        await waitFor(() => {
            expect(resultado.current.cargando).toBe(false);
        });

        expect(resultado.current.refugio).toEqual(refugio1);
        expect(resultado.current.error).toBe("");
        expect(resultado.current.eliminando).toBe(false);

        expect(obtenerRefugioPorIdMock).toHaveBeenCalledWith("1");
        expect(obtenerRefugioPorIdMock).toHaveBeenCalledTimes(1);
    });

    it("Debe manejar correctamente un ID indefinido", async () => {
        const { result: resultado } = renderHook(() =>
            useRefugioDetalle()
        );

        await waitFor(() => {
            expect(resultado.current.cargando).toBe(false);
        });

        expect(resultado.current.refugio).toBeNull();
        expect(resultado.current.error).toBe(
            "El ID de refugio es inválido."
        );

        expect(obtenerRefugioPorIdMock).not.toHaveBeenCalled();
    });

    it("Debe manejar correctamente un ID vacío", async () => {
        const { result: resultado } = renderHook(() =>
            useRefugioDetalle("")
        );

        await waitFor(() => {
            expect(resultado.current.cargando).toBe(false);
        });

        expect(resultado.current.refugio).toBeNull();
        expect(resultado.current.error).toBe(
            "El ID de refugio es inválido."
        );

        expect(obtenerRefugioPorIdMock).not.toHaveBeenCalled();
    });

    it("Debe manejar un error al obtener el refugio", async () => {
        obtenerRefugioPorIdMock.mockRejectedValue(
            new Error("Refugio no encontrado.")
        );

        const { result: resultado } = renderHook(() =>
            useRefugioDetalle("999")
        );

        await waitFor(() => {
            expect(resultado.current.cargando).toBe(false);
        });

        expect(resultado.current.refugio).toBeNull();
        expect(resultado.current.error).toBe(
            "Refugio no encontrado."
        );

        expect(obtenerRefugioPorIdMock).toHaveBeenCalledWith("999");
    });

    it("Debe manejar un error que no sea instancia de Error", async () => {
        obtenerRefugioPorIdMock.mockRejectedValue(
            "Error desconocido"
        );

        const { result: resultado } = renderHook(() =>
            useRefugioDetalle("1")
        );

        await waitFor(() => {
            expect(resultado.current.cargando).toBe(false);
        });

        expect(resultado.current.refugio).toBeNull();
        expect(resultado.current.error).toBe(
            "Error al obtener el refugio."
        );
    });

    it("Debe obtener otro refugio cuando cambia el ID", async () => {
        const { result: resultado, rerender } = renderHook(
            ({ id }) => useRefugioDetalle(id),
            {
                initialProps: { id: "1" }
            }
        );

        await waitFor(() => {
            expect(resultado.current.cargando).toBe(false);
        });

        expect(resultado.current.refugio).toEqual(refugio1);

        obtenerRefugioPorIdMock.mockResolvedValue(
            crearRespuesta(refugio2)
        );

        rerender({ id: "2" });

        await waitFor(() => {
            expect(resultado.current.refugio).toEqual(refugio2);
            expect(resultado.current.cargando).toBe(false);
        });

        expect(resultado.current.error).toBe("");

        expect(obtenerRefugioPorIdMock).toHaveBeenLastCalledWith("2");
        expect(obtenerRefugioPorIdMock).toHaveBeenCalledTimes(2);
    });

    it("Debe eliminar un refugio correctamente", async () => {
        const { result: resultado } = renderHook(() =>
            useRefugioDetalle("1")
        );

        await waitFor(() => {
            expect(resultado.current.cargando).toBe(false);
        });

        await act(async () => {
            const respuesta = await resultado.current.eliminar();

            expect(respuesta).toEqual(respuestaEliminar);
        });

        expect(resultado.current.eliminando).toBe(false);

        expect(eliminarRefugioMock).toHaveBeenCalledWith("1");
        expect(eliminarRefugioMock).toHaveBeenCalledTimes(1);
    });

    it("Debe actualizar el estado durante la eliminación", async () => {
        const { result: resultado } = renderHook(() =>
            useRefugioDetalle("1")
        );

        await waitFor(() => {
            expect(resultado.current.cargando).toBe(false);
        });

        let resolverEliminacion!: (
            respuesta: EliminarRefugioResponse
        ) => void;

        eliminarRefugioMock.mockReturnValue(
            new Promise<EliminarRefugioResponse>((resolve) => {
                resolverEliminacion = resolve;
            })
        );

        let eliminacion!: Promise<EliminarRefugioResponse>;

        act(() => {
            eliminacion = resultado.current.eliminar();
        });

        expect(resultado.current.eliminando).toBe(true);

        await act(async () => {
            resolverEliminacion(respuestaEliminar);
            await eliminacion;
        });

        expect(resultado.current.eliminando).toBe(false);
    });

    it("Debe propagar un error durante la eliminación", async () => {
        eliminarRefugioMock.mockRejectedValue(
            new Error("No se pudo eliminar el refugio.")
        );

        const { result: resultado } = renderHook(() =>
            useRefugioDetalle("1")
        );

        await waitFor(() => {
            expect(resultado.current.cargando).toBe(false);
        });

        await act(async () => {
            await expect(
                resultado.current.eliminar()
            ).rejects.toThrow(
                "No se pudo eliminar el refugio."
            );
        });

        expect(resultado.current.eliminando).toBe(false);

        expect(eliminarRefugioMock).toHaveBeenCalledWith("1");
    });

    it("No debe eliminar un refugio sin un ID válido", async () => {
        const { result: resultado } = renderHook(() =>
            useRefugioDetalle()
        );

        await waitFor(() => {
            expect(resultado.current.cargando).toBe(false);
        });

        await expect(
            resultado.current.eliminar()
        ).rejects.toThrow(
            "El ID de refugio es inválido."
        );

        expect(resultado.current.eliminando).toBe(false);

        expect(eliminarRefugioMock).not.toHaveBeenCalled();
    });
});