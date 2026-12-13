import { filtrosRefugioSchema } from "../validation/refugio.schema";
import type {
    RefugiosResponse,
    RefugioResponse,
    EliminarRefugioResponse,
} from "../types/Refugio";

import type {
    CrearRefugioDTO,
    ActualizarRefugioDTO,
    FiltrarRefugiosDTO,
} from "../dtos/refugio.dto";

const API_URL = `${import.meta.env.VITE_API_URL}/refugios`;

// Procesar respuestas HTTP y centralizar el manejo de errores
async function procesarRespuesta<T>(
    respuesta: Response,
    mensajeError: string
): Promise<T> {
    const datos = await respuesta.json().catch(() => {
        throw new Error(mensajeError);
    });

    if (!respuesta.ok) {
        throw new Error(datos?.msg || mensajeError);
    }

    return datos as T;
}

// Obtener listado de refugios
export async function obtenerRefugios(
    filtros: FiltrarRefugiosDTO = {}
): Promise<RefugiosResponse> {
    const resultado = filtrosRefugioSchema.safeParse(filtros);

    if (!resultado.success) {
        throw new Error("Los filtros de refugios son inválidos.");
    }

    const {
        nombre,
        localidad,
        page = 1,
        limit = 2,
        sortBy,
        order
    } = resultado.data;

    const url = new URL(API_URL);

    if (nombre) {
        url.searchParams.set("nombre", nombre);
    }

    if (localidad) {
        url.searchParams.set("localidad", localidad);
    }

    url.searchParams.set("page", String(page));
    url.searchParams.set("limit", String(limit));

    if (sortBy) {
        url.searchParams.set("sortBy", sortBy);
    }

    if (order) {
        url.searchParams.set("order", order);
    }

    const respuesta = await fetch(url.toString());

    return procesarRespuesta<RefugiosResponse>(
        respuesta,
        "Error al obtener los refugios"
    );
}

// Obtener un refugio por ID
export async function obtenerRefugioPorId(
    id: string
): Promise<RefugioResponse> {
    const respuesta = await fetch(`${API_URL}/${id}`);

    return procesarRespuesta<RefugioResponse>(
        respuesta,
        "Error al obtener el refugio"
    );
}

// Crear un refugio
export async function crearRefugio(
    refugio: CrearRefugioDTO
): Promise<RefugioResponse> {
    const respuesta = await fetch(API_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(refugio),
    });

    return procesarRespuesta<RefugioResponse>(
        respuesta,
        "Error al crear el refugio"
    );
}

// Actualizar un refugio
export async function actualizarRefugio(
    id: string,
    refugio: ActualizarRefugioDTO
): Promise<RefugioResponse> {
    const respuesta = await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(refugio),
    });

    return procesarRespuesta<RefugioResponse>(
        respuesta,
        "Error al actualizar el refugio"
    );
}

// Eliminar un refugio
export async function eliminarRefugio(
    id: string
): Promise<EliminarRefugioResponse> {
    const respuesta = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
    });

    return procesarRespuesta<EliminarRefugioResponse>(
        respuesta,
        "Error al eliminar el refugio"
    );
}