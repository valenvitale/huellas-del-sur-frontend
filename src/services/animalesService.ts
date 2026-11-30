import type {
    AnimalesResponse,
    FiltrosAnimales,
    DatosAnimal,
    AnimalResponse,
    EliminarAnimalResponse
} from "../types/Animal";

const API_URL = import.meta.env.VITE_API_URL;

export async function obtenerAnimales(
    filtros: FiltrosAnimales = {}
): Promise<AnimalesResponse> {
    const url = new URL(`${API_URL}/animales`);

    const {
        refugioId,
        nombre,
        especie,
        tamanio,
        estado,
        localidad,
        page = 1,
        limit = 6
    } = filtros;

    if (refugioId) {
        url.searchParams.set("refugioId", refugioId);
    }   

    if (nombre?.trim()) {
        url.searchParams.set("nombre", nombre.trim());
    }

    if (especie) {
        url.searchParams.set("especie", especie);
    }

    if (tamanio) {
        url.searchParams.set("tamanio", tamanio);
    }

    if (estado) {
        url.searchParams.set("estado", estado);
    }

    if (localidad) {
        url.searchParams.set("localidad", localidad);
    }

    url.searchParams.set("page", String(page));
    url.searchParams.set("limit", String(limit));

    const respuesta = await fetch(url.toString());

    if (!respuesta.ok) {
        throw new Error("Error al obtener los animales");
    }

    const datos: AnimalesResponse = await respuesta.json();

    return datos;
}

// Crear un nuevo animal
export async function crearAnimal(
    animal: DatosAnimal
): Promise<AnimalResponse> {
    const respuesta = await fetch(`${API_URL}/animales`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(animal)
    });

    const datos = await respuesta.json();

    if (!respuesta.ok) {
        throw new Error(
            datos.msg || "Error al crear el animal"
        );
    }

    return datos;
}

// Actualizar un animal existente
export async function actualizarAnimal(
    id: string,
    animal: DatosAnimal
): Promise<AnimalResponse> {
    const respuesta = await fetch(
        `${API_URL}/animales/${id}`,
        {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(animal)
        }
    );

    const datos = await respuesta.json();

    if (!respuesta.ok) {
        throw new Error(
            datos.msg || "Error al actualizar el animal"
        );
    }

    return datos;
}

// Eliminar un animal existente
export async function eliminarAnimal(
    id: string
): Promise<EliminarAnimalResponse> {
    const respuesta = await fetch(
        `${API_URL}/animales/${id}`,
        {
            method: "DELETE"
        }
    );

    const datos = await respuesta.json();

    if (!respuesta.ok) {
        throw new Error(
            datos.msg || "Error al eliminar el animal"
        );
    }

    return datos;
}

// Obtener el detalle de un animal
export async function obtenerAnimalPorId(
    id: string
): Promise<AnimalResponse> {
    const respuesta = await fetch(
        `${API_URL}/animales/${id}`
    );

    const datos = await respuesta.json();

    if (!respuesta.ok) {
        throw new Error(
            datos.msg || "Error al obtener el animal"
        );
    }

    return datos;
}