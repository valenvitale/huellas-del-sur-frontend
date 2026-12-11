import { beforeEach, describe, expect, it, vi } from "vitest";
import { renderHook, act, waitFor } from "@testing-library/react";
import { useFormularioRefugio } from "../../hooks/useFormularioRefugio";

import {
    obtenerRefugioPorId,
    crearRefugio,
    actualizarRefugio
} from "../../services/refugiosService";

import type {
    RefugioInput,
    Refugio,
    RefugioResponse
} from "../../types/Refugio";

import { refugio1 } from "../fixtures/refugios";

vi.mock("../../services/refugiosService", () => ({
    obtenerRefugioPorId: vi.fn(),
    crearRefugio: vi.fn(),
    actualizarRefugio: vi.fn()
}));

const obtenerRefugioPorIdMock = vi.mocked(obtenerRefugioPorId);
const crearRefugioMock = vi.mocked(crearRefugio);
const actualizarRefugioMock = vi.mocked(actualizarRefugio);

const refugioValido: RefugioInput = {
    nombre: refugio1.nombre,
    direccion: refugio1.direccion,
    localidad: refugio1.localidad,
    telefono: refugio1.telefono,
    email: refugio1.email || "",
    descripcion: refugio1.descripcion,
    estado: refugio1.estado
};

function crearRespuesta(refugio: Refugio): RefugioResponse {
    return {
        msg: "OK",
        code: 200,
        data: {
            refugio
        }
    };
}

describe("useFormularioRefugio", () => {
    beforeEach(() => {
        obtenerRefugioPorIdMock.mockReset();
        crearRefugioMock.mockReset();
        actualizarRefugioMock.mockReset();

        obtenerRefugioPorIdMock.mockResolvedValue(
            crearRespuesta(refugio1)
        );

        crearRefugioMock.mockResolvedValue(
            crearRespuesta(refugio1)
        );

        actualizarRefugioMock.mockResolvedValue(
            crearRespuesta(refugio1)
        );
    });

    it("Debe inicializar correctamente un formulario de creación", async () => {
        const { result: resultado } = renderHook(() =>
            useFormularioRefugio(undefined, true)
        );

        await waitFor(() => {
            expect(resultado.current.cargando).toBe(false);
        });

        expect(resultado.current.refugio).toEqual({
            nombre: "",
            direccion: "",
            localidad: "",
            telefono: "",
            email: "",
            descripcion: "",
            estado: "activo"
        });

        expect(resultado.current.guardando).toBe(false);
        expect(resultado.current.error).toBe("");
        expect(resultado.current.errorCarga).toBe("");

        expect(obtenerRefugioPorIdMock).not.toHaveBeenCalled();
    });

    it("Debe cargar correctamente los datos de un refugio existente", async () => {
        const { result: resultado } = renderHook(() =>
            useFormularioRefugio("1", true)
        );

        await waitFor(() => {
            expect(resultado.current.cargando).toBe(false);
        });

        expect(resultado.current.refugio).toEqual(refugioValido);
        expect(resultado.current.errorCarga).toBe("");
        expect(resultado.current.error).toBe("");

        expect(obtenerRefugioPorIdMock).toHaveBeenCalledWith("1");
        expect(obtenerRefugioPorIdMock).toHaveBeenCalledTimes(1);
    });

    it("No debe cargar los datos si el usuario no tiene permisos", () => {
        renderHook(() =>
            useFormularioRefugio("1", false)
        );

        expect(obtenerRefugioPorIdMock).not.toHaveBeenCalled();
    });

    it("Debe manejar correctamente un error durante la carga", async () => {
        obtenerRefugioPorIdMock.mockRejectedValue(
            new Error("Refugio no encontrado.")
        );

        const { result: resultado } = renderHook(() =>
            useFormularioRefugio("999", true)
        );

        await waitFor(() => {
            expect(resultado.current.cargando).toBe(false);
        });

        expect(resultado.current.errorCarga).toBe(
            "Refugio no encontrado."
        );
    });

    it("Debe manejar un error de carga que no sea instancia de Error", async () => {
        obtenerRefugioPorIdMock.mockRejectedValue(
            "Error desconocido"
        );

        const { result: resultado } = renderHook(() =>
            useFormularioRefugio("1", true)
        );

        await waitFor(() => {
            expect(resultado.current.cargando).toBe(false);
        });

        expect(resultado.current.errorCarga).toBe(
            "Error al cargar el refugio."
        );
    });

    it("Debe actualizar correctamente un campo del formulario", () => {
        const { result: resultado } = renderHook(() =>
            useFormularioRefugio(undefined, true)
        );

        act(() => {
            resultado.current.handleChange(
                "nombre",
                "Nuevo refugio"
            );
        });

        expect(resultado.current.refugio.nombre).toBe(
            "Nuevo refugio"
        );
    });

    it("Debe actualizar correctamente múltiples campos", () => {
        const { result: resultado } = renderHook(() =>
            useFormularioRefugio(undefined, true)
        );

        act(() => {
            resultado.current.handleChange("nombre", "Nuevo refugio");
            resultado.current.handleChange("localidad", "Punta Alta");
            resultado.current.handleChange("telefono", "2932000000");
            resultado.current.handleChange("estado", "inactivo");
        });

        expect(resultado.current.refugio.nombre).toBe("Nuevo refugio");
        expect(resultado.current.refugio.localidad).toBe("Punta Alta");
        expect(resultado.current.refugio.telefono).toBe("2932000000");
        expect(resultado.current.refugio.estado).toBe("inactivo");
    });

    it("No debe guardar un refugio si el usuario no tiene permisos", async () => {
        const { result: resultado } = renderHook(() =>
            useFormularioRefugio(undefined, false)
        );

        await act(async () => {
            const respuesta = await resultado.current.guardar();

            expect(respuesta).toBeUndefined();
        });

        expect(resultado.current.error).toBe(
            "No tenés permisos para gestionar este refugio."
        );

        expect(crearRefugioMock).not.toHaveBeenCalled();
        expect(actualizarRefugioMock).not.toHaveBeenCalled();
    });

    it("No debe guardar un refugio con datos inválidos", async () => {
        const { result: resultado } = renderHook(() =>
            useFormularioRefugio(undefined, true)
        );

        await act(async () => {
            const respuesta = await resultado.current.guardar();

            expect(respuesta).toBeUndefined();
        });

        expect(resultado.current.error).toBe(
            "El nombre es obligatorio."
        );

        expect(crearRefugioMock).not.toHaveBeenCalled();
        expect(actualizarRefugioMock).not.toHaveBeenCalled();
    });

    it("Debe crear un refugio correctamente", async () => {
        const { result: resultado } = renderHook(() =>
            useFormularioRefugio(undefined, true)
        );

        act(() => {
            resultado.current.handleChange("nombre", refugioValido.nombre);
            resultado.current.handleChange("direccion", refugioValido.direccion);
            resultado.current.handleChange("localidad", refugioValido.localidad);
            resultado.current.handleChange("telefono", refugioValido.telefono);
            resultado.current.handleChange("email", refugioValido.email);
            resultado.current.handleChange("descripcion", refugioValido.descripcion);
            resultado.current.handleChange("estado", refugioValido.estado);
        });

        await act(async () => {
            const respuesta = await resultado.current.guardar();

            expect(respuesta).toEqual(crearRespuesta(refugio1));
        });

        expect(crearRefugioMock).toHaveBeenCalledWith(refugioValido);
        expect(crearRefugioMock).toHaveBeenCalledTimes(1);
        expect(actualizarRefugioMock).not.toHaveBeenCalled();

        expect(resultado.current.guardando).toBe(false);
        expect(resultado.current.error).toBe("");
    });

    it("Debe actualizar un refugio correctamente", async () => {
        const { result: resultado } = renderHook(() =>
            useFormularioRefugio("1", true)
        );

        await waitFor(() => {
            expect(resultado.current.cargando).toBe(false);
        });

        act(() => {
            resultado.current.handleChange(
                "nombre",
                "Refugio actualizado"
            );
        });

        const refugioActualizado: Refugio = {
            ...refugio1,
            nombre: "Refugio actualizado"
        };

        actualizarRefugioMock.mockResolvedValue(
            crearRespuesta(refugioActualizado)
        );

        await act(async () => {
            const respuesta = await resultado.current.guardar();

            expect(respuesta).toEqual(
                crearRespuesta(refugioActualizado)
            );
        });

        expect(actualizarRefugioMock).toHaveBeenCalledWith("1", {
            ...refugioValido,
            nombre: "Refugio actualizado"
        });

        expect(actualizarRefugioMock).toHaveBeenCalledTimes(1);
        expect(crearRefugioMock).not.toHaveBeenCalled();
        expect(resultado.current.guardando).toBe(false);
        expect(resultado.current.error).toBe("");
    });

    it("Debe normalizar los datos antes de guardar", async () => {
        const { result: resultado } = renderHook(() =>
            useFormularioRefugio("1", true)
        );

        await waitFor(() => {
            expect(resultado.current.cargando).toBe(false);
        });

        act(() => {
            resultado.current.handleChange("nombre", `  ${refugioValido.nombre}  `);
            resultado.current.handleChange("direccion", `  ${refugioValido.direccion}  `);
            resultado.current.handleChange("localidad", `  ${refugioValido.localidad}  `);
            resultado.current.handleChange("telefono", `  ${refugioValido.telefono}  `);
            resultado.current.handleChange("email", `  ${refugioValido.email}  `);
            resultado.current.handleChange("descripcion", `  ${refugioValido.descripcion}  `);
        });

        await act(async () => {
            await resultado.current.guardar();
        });

        expect(actualizarRefugioMock).toHaveBeenCalledWith(
            "1",
            refugioValido
        );

        expect(resultado.current.error).toBe("");
    });

    it("Debe actualizar correctamente el estado durante el guardado", async () => {
        const { result: resultado } = renderHook(() =>
            useFormularioRefugio("1", true)
        );

        await waitFor(() => {
            expect(resultado.current.cargando).toBe(false);
        });

        let resolverGuardado!: (
            respuesta: RefugioResponse
        ) => void;

        actualizarRefugioMock.mockReturnValue(
            new Promise<RefugioResponse>((resolve) => {
                resolverGuardado = resolve;
            })
        );

        let guardado!: ReturnType<typeof resultado.current.guardar>;

        act(() => {
            guardado = resultado.current.guardar();
        });

        expect(resultado.current.guardando).toBe(true);

        await act(async () => {
            resolverGuardado(crearRespuesta(refugio1));
            await guardado;
        });

        expect(resultado.current.guardando).toBe(false);
    });

    it("Debe manejar correctamente un error durante el guardado", async () => {
        actualizarRefugioMock.mockRejectedValue(
            new Error("No se pudo actualizar el refugio.")
        );

        const { result: resultado } = renderHook(() =>
            useFormularioRefugio("1", true)
        );

        await waitFor(() => {
            expect(resultado.current.cargando).toBe(false);
        });

        await act(async () => {
            const respuesta = await resultado.current.guardar();

            expect(respuesta).toBeUndefined();
        });

        expect(resultado.current.error).toBe(
            "No se pudo actualizar el refugio."
        );

        expect(resultado.current.guardando).toBe(false);
    });

    it("Debe manejar un error de guardado que no sea instancia de Error", async () => {
        actualizarRefugioMock.mockRejectedValue(
            "Error desconocido"
        );

        const { result: resultado } = renderHook(() =>
            useFormularioRefugio("1", true)
        );

        await waitFor(() => {
            expect(resultado.current.cargando).toBe(false);
        });

        await act(async () => {
            const respuesta = await resultado.current.guardar();

            expect(respuesta).toBeUndefined();
        });

        expect(resultado.current.error).toBe(
            "No se pudo guardar el refugio."
        );

        expect(resultado.current.guardando).toBe(false);
    });

    it("No debe guardar un refugio cuando existe un error de carga", async () => {
        obtenerRefugioPorIdMock.mockRejectedValue(
            new Error("Refugio no encontrado.")
        );

        const { result: resultado } = renderHook(() =>
            useFormularioRefugio("999", true)
        );

        await waitFor(() => {
            expect(resultado.current.cargando).toBe(false);
        });

        expect(resultado.current.errorCarga).toBe(
            "Refugio no encontrado."
        );

        await act(async () => {
            const respuesta = await resultado.current.guardar();

            expect(respuesta).toBeUndefined();
        });

        expect(crearRefugioMock).not.toHaveBeenCalled();
        expect(actualizarRefugioMock).not.toHaveBeenCalled();
        expect(resultado.current.guardando).toBe(false);
    });
});