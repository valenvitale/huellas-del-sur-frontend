import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { actualizarAnimal, crearAnimal, obtenerAnimales } from "../../services/animalesService";
import { luna } from "../fixtures/animales";

describe("animalesService", () => {
    const fetchMock = vi.fn<typeof fetch>();

    beforeEach(() => {
        fetchMock.mockReset();
        fetchMock.mockImplementation(async () => Response.json({ msg: "OK", code: 200 }));
        vi.stubGlobal("fetch", fetchMock);
    });

    afterEach(() => vi.unstubAllGlobals());

    it("serializa los filtros y mantiene los valores de paginación del frontend", async () => {
        await obtenerAnimales({ nombre: "  ", especie: "", localidad: "" });
        await obtenerAnimales({
            nombre: " Luna ", refugioId: "1", especie: "perro", tamanio: "mediano",
            estado: "disponible", localidad: "Bahía Blanca", page: 2, limit: 100
        });

        const [primera, segunda] = fetchMock.mock.calls;
        expect(Object.fromEntries(new URL(String(primera[0])).searchParams)).toEqual({
            page: "1", limit: "6"
        });
        expect(Object.fromEntries(new URL(String(segunda[0])).searchParams)).toEqual({
            nombre: "Luna", refugioId: "1", especie: "perro", tamanio: "mediano",
            estado: "disponible", localidad: "Bahía Blanca", page: "2", limit: "100"
        });
    });

    it.each(["POST", "PUT"])("proyecta exclusivamente los campos de escritura en %s", async (metodo) => {
        const animal = {
            ...luna, edad: 2.5, vacunado: false, compatibleConNinos: false,
            compatibleConPerros: true, raza: undefined
        };

        if (metodo === "POST") {
            await crearAnimal(animal);
        } else {
            await actualizarAnimal(animal.id, animal);
        }

        const [[url, opciones]] = fetchMock.mock.calls;
        expect(new URL(String(url)).pathname.endsWith(metodo === "POST" ? "/animales" : "/animales/1")).toBe(true);
        expect(opciones?.method).toBe(metodo);
        expect(JSON.parse(String(opciones?.body))).toEqual({
            nombre: luna.nombre, especie: luna.especie, refugioId: luna.refugioId,
            descripcion: luna.descripcion, edad: 2.5, sexo: luna.sexo,
            tamanio: luna.tamanio, estado: luna.estado, imagenUrl: luna.imagenUrl,
            vacunado: false, compatibleConNinos: false, compatibleConPerros: true
        });
    });
});
