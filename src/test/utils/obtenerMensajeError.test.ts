import { describe, expect, it } from "vitest";
import { obtenerMensajeError } from "../../utils/obtenerMensajeError";

describe("obtenerMensajeError", () => {
    it("Debe retornar el mensaje original del error", () => {
        const resultado = obtenerMensajeError(
            new Error("Error de conexión"),
            "Error desconocido"
        );

        expect(resultado).toBe("Error de conexión");
    });

    it("Debe retornar el mensaje alternativo si el error no tiene mensaje", () => {
        const resultado = obtenerMensajeError(
            new Error(""),
            "Error desconocido"
        );

        expect(resultado).toBe("Error desconocido");
    });

    it("Debe retornar el mensaje alternativo si el mensaje contiene únicamente espacios", () => {
        const resultado = obtenerMensajeError(
            new Error("   "),
            "Error desconocido"
        );

        expect(resultado).toBe("Error desconocido");
    });

    it("Debe retornar el mensaje alternativo si el error es un string", () => {
        const resultado = obtenerMensajeError(
            "Error de conexión",
            "Error desconocido"
        );

        expect(resultado).toBe("Error desconocido");
    });

    it("Debe retornar el mensaje alternativo si el error es null", () => {
        const resultado = obtenerMensajeError(
            null,
            "Error desconocido"
        );

        expect(resultado).toBe("Error desconocido");
    });

    it("Debe retornar el mensaje alternativo si el error es undefined", () => {
        const resultado = obtenerMensajeError(
            undefined,
            "Error desconocido"
        );

        expect(resultado).toBe("Error desconocido");
    });
});