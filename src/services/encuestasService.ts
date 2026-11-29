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
        encuestaActualizada.preguntas.some(
            (pregunta) => pregunta.contenido.trim() === ""
        )
    ) {
        throw new Error("Las preguntas no pueden estar vacías.");
    }

    const actualizadas = encuestas.map((encuesta) =>
        encuesta.id === encuestaActualizada.id
            ? encuestaActualizada
            : encuesta
    );

    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(actualizadas)
    );

    return actualizadas;
}