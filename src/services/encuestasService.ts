import type { Encuesta } from "../types/Encuesta";
import { encuestasMock } from "../mocks/encuestas.mock";

const STORAGE_KEY = "huellas-del-sur-encuestas";

export function obtenerEncuestas(): Encuesta[] {
    const datos = localStorage.getItem(STORAGE_KEY);

    if (!datos) {
        return structuredClone(encuestasMock);
    }

    return JSON.parse(datos) as Encuesta[];
}

export function obtenerEncuestasPorRefugio(
    refugioId: string
): Encuesta[] {
    return obtenerEncuestas().filter(
        (encuesta) => encuesta.refugioId === refugioId
    );
}

export function obtenerEncuestaActiva(
    refugioId: string
): Encuesta | undefined {
    return obtenerEncuestas().find(
        (encuesta) =>
            encuesta.refugioId === refugioId &&
            encuesta.estado === "activa"
    );
}

export function crearEncuesta(
    refugioId: string
): Encuesta {
    const encuestas = obtenerEncuestas();

    if (!refugioId) {
        throw new Error("No hay un refugio asociado.");
    }

    const existe = encuestas.some(
        (encuesta) => encuesta.refugioId === refugioId
    );

    if (existe) {
        throw new Error("El refugio ya tiene una encuesta.");
    }

    const nuevaEncuesta: Encuesta = {
        id: crypto.randomUUID(),
        refugioId,
        nombre: "Encuesta de adopción",
        estado: "inactiva",
        preguntas: []
    };

    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify([...encuestas, nuevaEncuesta])
    );

    return nuevaEncuesta;
}

export function actualizarEncuesta(
    encuestaActualizada: Encuesta
): Encuesta[] {
    const encuestas = obtenerEncuestas();

    const existe = encuestas.some(
        (encuesta) =>
            encuesta.id === encuestaActualizada.id &&
            encuesta.refugioId === encuestaActualizada.refugioId
    );

    if (!existe) {
        throw new Error("Encuesta no encontrada.");
    }

    if (
        encuestaActualizada.estado === "activa" &&
        encuestaActualizada.preguntas.length === 0
    ) {
        throw new Error(
            "La encuesta debe tener al menos una pregunta para activarse."
        );
    }

    if (
        encuestaActualizada.preguntas.some(
            (pregunta) => pregunta.contenido.trim() === ""
        )
    ) {
        throw new Error("Las preguntas no pueden estar vacías.");
    }

    const actualizadas = encuestas.map((encuesta) =>
        encuesta.id === encuestaActualizada.id &&
        encuesta.refugioId === encuestaActualizada.refugioId
            ? encuestaActualizada
            : encuesta
    );

    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(actualizadas)
    );

    return actualizadas;
}