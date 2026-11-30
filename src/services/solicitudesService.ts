import type {
    Solicitud,
    EstadoSolicitud
} from "../types/Solicitud";
import { solicitudesMock } from "../mocks/solicitudes.mock";

const STORAGE_KEY = "huellas-del-sur-solicitudes";

export function obtenerSolicitudes(): Solicitud[] {
    const datos = localStorage.getItem(STORAGE_KEY);

    if (!datos) {
        return structuredClone(solicitudesMock);
    }

    return JSON.parse(datos) as Solicitud[];
}

function guardarSolicitudes(solicitudes: Solicitud[]): void {
    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(solicitudes)
    );
}

export function obtenerSolicitudesPorAdoptante(
    adoptanteId: string
): Solicitud[] {
    return obtenerSolicitudes().filter(
        (solicitud) => solicitud.adoptanteId === adoptanteId
    );
}

export function obtenerSolicitudesPorRefugio(
    refugioId: string
): Solicitud[] {
    return obtenerSolicitudes().filter(
        (solicitud) => solicitud.refugioId === refugioId
    );
}

export function existeSolicitudActiva(
    adoptanteId: string,
    animalId: string
): boolean {
    return obtenerSolicitudes().some(
        (solicitud) =>
            solicitud.adoptanteId === adoptanteId &&
            solicitud.animalId === animalId &&
            (
                solicitud.estado === "pendiente" ||
                solicitud.estado === "en evaluación" ||
                solicitud.estado === "aprobada"
            )
    );
}

export function crearSolicitud(
    datos: Omit<Solicitud, "id" | "estado">
): Solicitud {
    if (
        existeSolicitudActiva(
            datos.adoptanteId,
            datos.animalId
        )
    ) {
        throw new Error(
            "Ya tenés una solicitud activa para este animal."
        );
    }

    const solicitudes = obtenerSolicitudes();

    const nuevaSolicitud: Solicitud = {
        ...datos,
        id: crypto.randomUUID(),
        estado: "pendiente"
    };

    guardarSolicitudes([
        ...solicitudes,
        nuevaSolicitud
    ]);

    return nuevaSolicitud;
}

export function actualizarEstadoSolicitud(
    id: string,
    refugioId: string,
    estado: EstadoSolicitud
): Solicitud[] {
    const solicitudes = obtenerSolicitudes();

    const solicitud = solicitudes.find(
        (item) =>
            item.id === id &&
            item.refugioId === refugioId
    );

    if (!solicitud) {
        throw new Error("Solicitud no encontrada.");
    }

    const actualizadas = solicitudes.map((item) =>
        item.id === id
            ? { ...item, estado }
            : item
    );

    guardarSolicitudes(actualizadas);

    return actualizadas;
}