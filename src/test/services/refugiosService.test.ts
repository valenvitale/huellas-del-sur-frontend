import { beforeEach, afterEach, describe, expect, it, vi } from "vitest";
import {
    obtenerRefugios,
    obtenerRefugioPorId,
    crearRefugio,
    actualizarRefugio,
    eliminarRefugio,
} from "../../services/refugiosService";
import { refugio1, refugio2 } from "../fixtures/refugios";

const fetchMock = vi.fn();

const { id, ...refugioInput } = refugio1;

const respuestaListado = {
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

const respuestaDetalle = {
    msg: "OK",
    code: 200,
    data: {
        refugio: refugio1,
    },
};

function crearRespuesta(datos: unknown, status = 200): Response {
    return new Response(JSON.stringify(datos), {
        status,
        headers: {
            "Content-Type": "application/json",
        },
    });
}

describe("refugiosService", () => {
    beforeEach(() => {
        fetchMock.mockReset();
        vi.stubGlobal("fetch", fetchMock);
    });

    afterEach(() => {
        vi.unstubAllGlobals();
    });

    it("Debe obtener el listado de refugios correctamente", async () => {
        fetchMock.mockResolvedValue(
            crearRespuesta(respuestaListado)
        );

        const resultado = await obtenerRefugios();

        expect(resultado).toEqual(respuestaListado);
        expect(fetchMock).toHaveBeenCalledTimes(1);
    });

    it("Debe utilizar los valores predeterminados de paginación", async () => {
        fetchMock.mockResolvedValue(
            crearRespuesta(respuestaListado)
        );

        await obtenerRefugios();

        const url = new URL(fetchMock.mock.calls[0][0]);

        expect(url.searchParams.get("page")).toBe("1");
        expect(url.searchParams.get("limit")).toBe("2");
    });

    it("Debe enviar correctamente los filtros de nombre y localidad", async () => {
        fetchMock.mockResolvedValue(
            crearRespuesta(respuestaListado)
        );

        await obtenerRefugios({
            nombre: "Patitas",
            localidad: "Punta Alta",
        });

        const url = new URL(fetchMock.mock.calls[0][0]);

        expect(url.searchParams.get("nombre")).toBe("Patitas");
        expect(url.searchParams.get("localidad")).toBe("Punta Alta");
    });

    it("Debe enviar correctamente los parámetros de paginación", async () => {
        fetchMock.mockResolvedValue(
            crearRespuesta(respuestaListado)
        );

        await obtenerRefugios({
            page: 2,
            limit: 5,
        });

        const url = new URL(fetchMock.mock.calls[0][0]);

        expect(url.searchParams.get("page")).toBe("2");
        expect(url.searchParams.get("limit")).toBe("5");
    });

    it("Debe enviar correctamente los parámetros de ordenamiento", async () => {
        fetchMock.mockResolvedValue(
            crearRespuesta(respuestaListado)
        );

        await obtenerRefugios({
            sortBy: "localidad",
            order: "desc",
        });

        const url = new URL(fetchMock.mock.calls[0][0]);

        expect(url.searchParams.get("sortBy")).toBe("localidad");
        expect(url.searchParams.get("order")).toBe("desc");
    });

    it("Debe rechazar una página inválida sin realizar la petición", async () => {
        await expect(
            obtenerRefugios({ page: 0 })
        ).rejects.toThrow("Los filtros de refugios son inválidos.");

        expect(fetchMock).not.toHaveBeenCalled();
    });

    it("Debe rechazar un límite inválido sin realizar la petición", async () => {
        await expect(
            obtenerRefugios({ limit: -1 })
        ).rejects.toThrow("Los filtros de refugios son inválidos.");

        expect(fetchMock).not.toHaveBeenCalled();
    });

    it("Debe rechazar una página decimal", async () => {
        await expect(
            obtenerRefugios({ page: 1.5 })
        ).rejects.toThrow("Los filtros de refugios son inválidos.");

        expect(fetchMock).not.toHaveBeenCalled();
    });

    it("Debe obtener un refugio por ID correctamente", async () => {
        fetchMock.mockResolvedValue(
            crearRespuesta(respuestaDetalle)
        );

        const resultado = await obtenerRefugioPorId(id);

        expect(resultado).toEqual(respuestaDetalle);
        expect(fetchMock).toHaveBeenCalledWith(
            expect.stringContaining(`/refugios/${id}`)
        );
    });

    it("Debe crear un refugio correctamente", async () => {
        fetchMock.mockResolvedValue(
            crearRespuesta(respuestaDetalle, 201)
        );

        const resultado = await crearRefugio(refugioInput);

        expect(resultado).toEqual(respuestaDetalle);

        expect(fetchMock).toHaveBeenCalledWith(
            expect.stringContaining("/refugios"),
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(refugioInput),
            }
        );
    });

    it("Debe actualizar un refugio correctamente", async () => {
        fetchMock.mockResolvedValue(
            crearRespuesta(respuestaDetalle)
        );

        const resultado = await actualizarRefugio(id, refugioInput);

        expect(resultado).toEqual(respuestaDetalle);

        expect(fetchMock).toHaveBeenCalledWith(
            expect.stringContaining(`/refugios/${id}`),
            {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(refugioInput),
            }
        );
    });

    it("Debe eliminar un refugio correctamente", async () => {
        const respuesta = {
            msg: "Refugio eliminado correctamente",
            code: 200,
            data: null,
        };

        fetchMock.mockResolvedValue(
            crearRespuesta(respuesta)
        );

        const resultado = await eliminarRefugio(id);

        expect(resultado).toEqual(respuesta);

        expect(fetchMock).toHaveBeenCalledWith(
            expect.stringContaining(`/refugios/${id}`),
            {
                method: "DELETE",
            }
        );
    });

    it("Debe retornar el mensaje de error del backend", async () => {
        fetchMock.mockResolvedValue(
            crearRespuesta(
                {
                    msg: "Refugio no encontrado",
                    code: 404,
                    data: null,
                },
                404
            )
        );

        await expect(
            obtenerRefugioPorId("inexistente")
        ).rejects.toThrow("Refugio no encontrado");
    });

    it("Debe utilizar el mensaje alternativo si el backend no devuelve uno", async () => {
        fetchMock.mockResolvedValue(
            crearRespuesta({}, 500)
        );

        await expect(
            obtenerRefugios()
        ).rejects.toThrow("Error al obtener los refugios");
    });

    it("Debe manejar respuestas de error con datos nulos", async () => {
        fetchMock.mockResolvedValue(
            crearRespuesta(null, 500)
        );

        await expect(
            obtenerRefugios()
        ).rejects.toThrow("Error al obtener los refugios");
    });

    it("Debe manejar respuestas que no contienen JSON válido", async () => {
        fetchMock.mockResolvedValue(
            new Response("Error interno del servidor", {
                status: 500,
            })
        );

        await expect(
            obtenerRefugios()
        ).rejects.toThrow("Error al obtener los refugios");
    });

    it("Debe propagar los errores de conexión", async () => {
        fetchMock.mockRejectedValue(
            new Error("Error de conexión")
        );

        await expect(
            obtenerRefugios()
        ).rejects.toThrow("Error de conexión");
    });
});