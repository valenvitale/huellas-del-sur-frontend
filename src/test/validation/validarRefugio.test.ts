import { describe, expect, it } from "vitest";
import { validarRefugio } from "../../validation/validarRefugio";
import type { RefugioInput } from "../../types/Refugio";

const refugioValido: RefugioInput = {
    nombre: "Refugio Patitas Felices",
    direccion: "Av. Alem 1250",
    localidad: "Bahía Blanca",
    telefono: "2910000001",
    email: "patitas@example.com",
    descripcion: "Refugio dedicado al rescate y adopción de animales.",
    estado: "activo"
};

describe("validarRefugio", () => {
    it("Debe validar correctamente un refugio válido", () => {
        const resultado = validarRefugio(refugioValido);

        expect(resultado).toBe("");
    });

    it("Debe rechazar un nombre vacío", () => {
        const refugio = {
            ...refugioValido,
            nombre: ""
        };

        const resultado = validarRefugio(refugio);

        expect(resultado).toBe("El nombre es obligatorio.");
    });

    it("Debe rechazar una dirección vacía", () => {
        const refugio = {
            ...refugioValido,
            direccion: ""
        };

        const resultado = validarRefugio(refugio);

        expect(resultado).toBe("La dirección es obligatoria.");
    });

    it("Debe rechazar una localidad vacía", () => {
        const refugio = {
            ...refugioValido,
            localidad: ""
        };

        const resultado = validarRefugio(refugio);

        expect(resultado).toBe("La localidad es obligatoria.");
    });

    it("Debe rechazar un teléfono vacío", () => {
        const refugio = {
            ...refugioValido,
            telefono: ""
        };

        const resultado = validarRefugio(refugio);

        expect(resultado).toBe("El teléfono es obligatorio.");
    });

    it("Debe rechazar un teléfono que contiene letras", () => {
        const refugio = {
            ...refugioValido,
            telefono: "291ABC1234"
        };

        const resultado = validarRefugio(refugio);

        expect(resultado).toBe("Ingresá un teléfono válido.");
    });

    it("Debe rechazar un teléfono con menos de 7 dígitos", () => {
        const refugio = {
            ...refugioValido,
            telefono: "123456"
        };

        const resultado = validarRefugio(refugio);

        expect(resultado).toBe("Ingresá un teléfono válido.");
    });

    it("Debe aceptar un teléfono con exactamente 7 dígitos", () => {
        const refugio = {
            ...refugioValido,
            telefono: "1234567"
        };

        const resultado = validarRefugio(refugio);

        expect(resultado).toBe("");
    });

    it("Debe rechazar un email inválido", () => {
        const refugio = {
            ...refugioValido,
            email: "correo-invalido"
        };

        const resultado = validarRefugio(refugio);

        expect(resultado).toBe("Ingresá un email válido.");
    });

    it("Debe aceptar un email vacío", () => {
        const refugio = {
            ...refugioValido,
            email: ""
        };

        const resultado = validarRefugio(refugio);

        expect(resultado).toBe("");
    });

    it("Debe aceptar un email no informado", () => {
        const refugio = {
            ...refugioValido,
            email: undefined
        };

        const resultado = validarRefugio(refugio);

        expect(resultado).toBe("");
    });

    it("Debe rechazar una descripción vacía", () => {
        const refugio = {
            ...refugioValido,
            descripcion: ""
        };

        const resultado = validarRefugio(refugio);

        expect(resultado).toBe("La descripción es obligatoria.");
    });

    it("Debe rechazar un nombre compuesto únicamente por espacios", () => {
        const refugio = {
            ...refugioValido,
            nombre: "   "
        };

        const resultado = validarRefugio(refugio);

        expect(resultado).toBe("El nombre es obligatorio.");
    });

    it("Debe aceptar un teléfono con formato válido", () => {
        const refugio = {
            ...refugioValido,
            telefono: "+54 (291) 456-7890"
        };

        const resultado = validarRefugio(refugio);

        expect(resultado).toBe("");
    });
});