import { describe, expect, it } from "vitest";
import {
    crearRefugioSchema,
    actualizarRefugioSchema,
    filtrosRefugioSchema,
} from "../../validation/refugio.schema";

const refugioValido = {
    nombre: "Patitas",
    direccion: "San Martín 123",
    localidad: "Bahía Blanca",
    telefono: "2914567890",
    email: "patitas@email.com",
    descripcion: "Refugio de animales",
    estado: "activo",
};

describe("crearRefugioSchema", () => {
    it("Debe aceptar un refugio válido", () => {
        const resultado = crearRefugioSchema.safeParse(refugioValido);

        expect(resultado.success).toBe(true);
    });

    it("Debe rechazar un estado inválido", () => {
        const resultado = crearRefugioSchema.safeParse({
            ...refugioValido,
            estado: "pendiente",
        });

        expect(resultado.success).toBe(false);
    });

    it("Debe aceptar el estado inactivo", () => {
        const resultado = crearRefugioSchema.safeParse({
            ...refugioValido,
            estado: "inactivo",
        });

        expect(resultado.success).toBe(true);
    });

    it("Debe rechazar un campo obligatorio no informado", () => {
        const resultado = crearRefugioSchema.safeParse({
            ...refugioValido,
            nombre: undefined,
        });

        expect(resultado.success).toBe(false);
    });

    it("Debe rechazar un teléfono de tipo numérico", () => {
        const resultado = crearRefugioSchema.safeParse({
            ...refugioValido,
            telefono: 2914567890,
        });

        expect(resultado.success).toBe(false);
    });

    it("Debe eliminar los espacios al inicio y al final de los textos", () => {
        const resultado = crearRefugioSchema.parse({
            ...refugioValido,
            nombre: "  Patitas  ",
            localidad: "  Bahía Blanca  ",
        });

        expect(resultado.nombre).toBe("Patitas");
        expect(resultado.localidad).toBe("Bahía Blanca");
    });
});

describe("actualizarRefugioSchema", () => {
    it("Debe aceptar los datos completos de un refugio", () => {
        const resultado = actualizarRefugioSchema.safeParse(refugioValido);

        expect(resultado.success).toBe(true);
    });

    it("Debe rechazar una actualización incompleta", () => {
        const resultado = actualizarRefugioSchema.safeParse({
            nombre: "Patitas",
        });

        expect(resultado.success).toBe(false);
    });
});

describe("filtrosRefugioSchema", () => {
    it("Debe aceptar un objeto sin filtros", () => {
        const resultado = filtrosRefugioSchema.safeParse({});

        expect(resultado.success).toBe(true);
    });

    it("Debe aceptar todos los filtros válidos", () => {
        const resultado = filtrosRefugioSchema.safeParse({
            nombre: "Patitas",
            localidad: "Bahía Blanca",
            page: 1,
            limit: 2,
            sortBy: "nombre",
            order: "asc",
        });

        expect(resultado.success).toBe(true);
    });

    it("Debe rechazar una página igual a cero", () => {
        const resultado = filtrosRefugioSchema.safeParse({
            page: 0,
        });

        expect(resultado.success).toBe(false);
    });

    it("Debe rechazar un límite negativo", () => {
        const resultado = filtrosRefugioSchema.safeParse({
            limit: -1,
        });

        expect(resultado.success).toBe(false);
    });

    it("Debe rechazar una página decimal", () => {
        const resultado = filtrosRefugioSchema.safeParse({
            page: 1.5,
        });

        expect(resultado.success).toBe(false);
    });

    it("Debe rechazar una página de tipo string", () => {
        const resultado = filtrosRefugioSchema.safeParse({
            page: "1",
        });

        expect(resultado.success).toBe(false);
    });

    it("Debe rechazar un campo de ordenamiento inválido", () => {
        const resultado = filtrosRefugioSchema.safeParse({
            sortBy: "telefono",
        });

        expect(resultado.success).toBe(false);
    });

    it("Debe rechazar un orden inválido", () => {
        const resultado = filtrosRefugioSchema.safeParse({
            order: "incorrecto",
        });

        expect(resultado.success).toBe(false);
    });

    it("Debe aceptar el ordenamiento descendente por localidad", () => {
        const resultado = filtrosRefugioSchema.safeParse({
            sortBy: "localidad",
            order: "desc",
        });

        expect(resultado.success).toBe(true);
    });
});