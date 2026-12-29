import type {
    AnimalesResponse,
    AnimalResponse,
    EliminarAnimalResponse
} from "../types/Animal";

import type {
    ActualizarAnimalDTO,
    CrearAnimalDTO,
    FiltrosAnimalDTO
} from "../dtos/animal.dto";

const API_URL = import.meta.env.VITE_API_URL;

function proyectarDatosAnimal(animal: CrearAnimalDTO): CrearAnimalDTO {
    return {
        nombre: animal.nombre,
        especie: animal.especie,
        refugioId: animal.refugioId,
        descripcion: animal.descripcion,
        edad: animal.edad,
        sexo: animal.sexo,
        tamanio: animal.tamanio,
        estado: animal.estado,
        raza: animal.raza,
        imagenUrl: animal.imagenUrl,
        vacunado: animal.vacunado,
        castrado: animal.castrado,
        desparasitado: animal.desparasitado,
        estadoSalud: animal.estadoSalud,
        comportamiento: animal.comportamiento,
        compatibleConNinos: animal.compatibleConNinos,
        compatibleConPerros: animal.compatibleConPerros,
        compatibleConGatos: animal.compatibleConGatos
    };
}

async function procesarRespuesta<T>(respuesta: Response, mensajeError: string): Promise<T> {
    const datos = await respuesta.json();

    if (!respuesta.ok) {
        throw new Error(datos.msg || mensajeError);
    }

    return datos;
}

export async function obtenerAnimales(
    filtros: FiltrosAnimalDTO = {}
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
    animal: CrearAnimalDTO
): Promise<AnimalResponse> {
    const respuesta = await fetch(`${API_URL}/animales`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(proyectarDatosAnimal(animal))
    });

    return procesarRespuesta(respuesta, "Error al crear el animal");
}

// Actualizar un animal existente
export async function actualizarAnimal(
    id: string,
    animal: ActualizarAnimalDTO
): Promise<AnimalResponse> {
    const respuesta = await fetch(
        `${API_URL}/animales/${id}`,
        {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(proyectarDatosAnimal(animal))
        }
    );

    return procesarRespuesta(respuesta, "Error al actualizar el animal");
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

    return procesarRespuesta(respuesta, "Error al eliminar el animal");
}

// Obtener el detalle de un animal
export async function obtenerAnimalPorId(
    id: string
): Promise<AnimalResponse> {
    const respuesta = await fetch(
        `${API_URL}/animales/${id}`
    );

    return procesarRespuesta(respuesta, "Error al obtener el animal");
}