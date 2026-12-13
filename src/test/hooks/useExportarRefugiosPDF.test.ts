import { beforeEach, afterEach, describe, expect, it, vi } from "vitest";
import { renderHook, act } from "@testing-library/react";
import { useExportarRefugiosPDF } from "../../hooks/useExportarRefugiosPDF";
import { obtenerRefugios } from "../../services/refugiosService";
import { generarRefugiosPDF } from "../../utils/refugiosPdf";
import type { RefugiosResponse } from "../../types/Refugio";
import { refugio1, refugio2 } from "../fixtures/refugios";

vi.mock("../../services/refugiosService", () => ({
    obtenerRefugios: vi.fn(),
}));

vi.mock("../../utils/refugiosPdf", () => ({
    generarRefugiosPDF: vi.fn(),
}));

const obtenerRefugiosMock = vi.mocked(obtenerRefugios);
const generarRefugiosPDFMock = vi.mocked(generarRefugiosPDF);

const respuesta: RefugiosResponse = {
    msg: "OK",
    code: 200,
    data: {
        refugios: [refugio1, refugio2],
        pagination: {
            page: 1,
            limit: 2,
            total: 2,
            totalPages: 1,
        },
    },
};

describe("useExportarRefugiosPDF", () => {
    beforeEach(() => {
        obtenerRefugiosMock.mockReset();
        generarRefugiosPDFMock.mockReset();

        obtenerRefugiosMock.mockResolvedValue(respuesta);

        vi.spyOn(window, "alert").mockImplementation(() => {});
    });

    afterEach(() => {
        vi.restoreAllMocks();
    });

    it("Debe inicializar el estado exportando en false", () => {
        const { result: resultado } = renderHook(() =>
            useExportarRefugiosPDF("", "", 2, true)
        );

        expect(resultado.current.exportando).toBe(false);
    });

    it("Debe exportar los refugios correctamente", async () => {
        const { result: resultado } = renderHook(() =>
            useExportarRefugiosPDF("", "", 2, true)
        );

        await act(async () => {
            await resultado.current.handleExportarPDF();
        });

        expect(obtenerRefugiosMock).toHaveBeenCalledWith({
            nombre: "",
            localidad: "",
            page: 1,
            limit: 2,
        });

        expect(generarRefugiosPDFMock).toHaveBeenCalledWith([
            refugio1,
            refugio2,
        ]);

        expect(resultado.current.exportando).toBe(false);
    });

    it("Debe respetar los filtros al exportar los refugios", async () => {
        const { result: resultado } = renderHook(() =>
            useExportarRefugiosPDF("Patitas", "Punta Alta", 2, true)
        );

        await act(async () => {
            await resultado.current.handleExportarPDF();
        });

        expect(obtenerRefugiosMock).toHaveBeenCalledWith({
            nombre: "Patitas",
            localidad: "Punta Alta",
            page: 1,
            limit: 2,
        });
    });

    it("No debe exportar si el usuario no tiene permisos", async () => {
        const { result: resultado } = renderHook(() =>
            useExportarRefugiosPDF("", "", 2, false)
        );

        await act(async () => {
            await resultado.current.handleExportarPDF();
        });

        expect(obtenerRefugiosMock).not.toHaveBeenCalled();
        expect(generarRefugiosPDFMock).not.toHaveBeenCalled();
    });

    it("No debe exportar si no hay refugios", async () => {
        const { result: resultado } = renderHook(() =>
            useExportarRefugiosPDF("", "", 0, true)
        );

        await act(async () => {
            await resultado.current.handleExportarPDF();
        });

        expect(obtenerRefugiosMock).not.toHaveBeenCalled();
        expect(generarRefugiosPDFMock).not.toHaveBeenCalled();
    });

    it("Debe mostrar un error si falla la petición", async () => {
        obtenerRefugiosMock.mockRejectedValue(
            new Error("Error de conexión")
        );

        const { result: resultado } = renderHook(() =>
            useExportarRefugiosPDF("", "", 2, true)
        );

        await act(async () => {
            await resultado.current.handleExportarPDF();
        });

        expect(window.alert).toHaveBeenCalledWith("Error de conexión");
        expect(generarRefugiosPDFMock).not.toHaveBeenCalled();
        expect(resultado.current.exportando).toBe(false);
    });

    it("Debe mostrar el mensaje alternativo ante un error desconocido", async () => {
        obtenerRefugiosMock.mockRejectedValue(null);

        const { result: resultado } = renderHook(() =>
            useExportarRefugiosPDF("", "", 2, true)
        );

        await act(async () => {
            await resultado.current.handleExportarPDF();
        });

        expect(window.alert).toHaveBeenCalledWith(
            "No se pudo generar el reporte PDF."
        );

        expect(resultado.current.exportando).toBe(false);
    });

    it("Debe impedir una segunda exportación mientras está exportando", async () => {
        let resolver!: (valor: RefugiosResponse) => void;

        obtenerRefugiosMock.mockReturnValue(
            new Promise<RefugiosResponse>((resolve) => {
                resolver = resolve;
            })
        );

        const { result: resultado } = renderHook(() =>
            useExportarRefugiosPDF("", "", 2, true)
        );

        let exportacion!: Promise<void>;

        act(() => {
            exportacion = resultado.current.handleExportarPDF();
        });

        expect(resultado.current.exportando).toBe(true);

        await act(async () => {
            await resultado.current.handleExportarPDF();
        });

        expect(obtenerRefugiosMock).toHaveBeenCalledTimes(1);

        await act(async () => {
            resolver(respuesta);
            await exportacion;
        });

        expect(generarRefugiosPDFMock).toHaveBeenCalledTimes(1);
        expect(resultado.current.exportando).toBe(false);
    });
});