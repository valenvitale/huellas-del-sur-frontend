import { useEffect, useState } from "react";
import {
    Link,
    Navigate,
    useLocation
} from "react-router-dom";
import { ClipboardList } from "lucide-react";
import { useAuth } from "../hooks/useAuth";
import { obtenerSolicitudesPorAdoptante } from "../services/solicitudesService";
import { obtenerAnimalPorId } from "../services/animalesService";
import type {
    Solicitud,
    EstadoSolicitud
} from "../types/Solicitud";
import type { AnimalCatalogo } from "../types/Animal";
import Card from "../components/ui/Card";
import "../styles/MisSolicitudes.css";

interface SolicitudDetalle {
    solicitud: Solicitud;
    animal: AnimalCatalogo | null;
}

const estados: Record<
    EstadoSolicitud,
    { texto: string; clase: string }
> = {
    pendiente: {
        texto: "Pendiente",
        clase: "pendiente"
    },
    "en evaluación": {
        texto: "En evaluación",
        clase: "evaluacion"
    },
    aprobada: {
        texto: "Aprobada",
        clase: "aprobada"
    },
    rechazada: {
        texto: "Rechazada",
        clase: "rechazada"
    },
    finalizada: {
        texto: "Finalizada",
        clase: "finalizada"
    }
};

export default function MisSolicitudes() {
    const { usuario } = useAuth();
    const location = useLocation();

    const mensaje = location.state?.mensaje as
        string | undefined;

    const [solicitudes, setSolicitudes] =
        useState<SolicitudDetalle[]>([]);

    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");

    const adoptanteId = usuario?.id;
    const rol = usuario?.rol;

    useEffect(() => {
        if (!adoptanteId || rol !== "adoptante") {
            return;
        }

        let activo = true;

        async function cargarSolicitudes() {
            try {
                const solicitudesUsuario =
                    obtenerSolicitudesPorAdoptante(adoptanteId!);

                const detalles = await Promise.all(
                    solicitudesUsuario.map(async (solicitud) => {
                        try {
                            const respuesta =
                                await obtenerAnimalPorId(
                                    solicitud.animalId
                                );

                            return {
                                solicitud,
                                animal: respuesta.data.animal
                            };
                        } catch {
                            return {
                                solicitud,
                                animal: null
                            };
                        }
                    })
                );

                if (activo) {
                    setSolicitudes(detalles.reverse());
                    setError("");
                }
            } catch (error) {
                if (activo) {
                    setError(
                        error instanceof Error
                            ? error.message
                            : "No se pudieron cargar las solicitudes."
                    );
                }
            } finally {
                if (activo) {
                    setCargando(false);
                }
            }
        }

        cargarSolicitudes();

        return () => {
            activo = false;
        };
    }, [adoptanteId, rol]);

    if (!usuario) {
        return <Navigate to="/login" replace />;
    }

    if (usuario.rol !== "adoptante") {
        return <Navigate to="/perfil" replace />;
    }

    return (
        <section className="mis-solicitudes">
            <Link
                to="/perfil"
                className="mis-solicitudes-volver"
            >
                ← Volver al perfil
            </Link>

            <div className="mis-solicitudes-heading">
                <ClipboardList size={32} />

                <h1>Mis solicitudes</h1>

                <p>
                    Consultá el estado de tus solicitudes
                    de adopción.
                </p>
            </div>

            {mensaje && (
                <p
                    className="mis-solicitudes-exito"
                    role="status"
                >
                    {mensaje}
                </p>
            )}

            {cargando && (
                <p role="status">
                    Cargando solicitudes...
                </p>
            )}

            {error && (
                <p className="auth-error" role="alert">
                    {error}
                </p>
            )}

            {!cargando && !error && (
                <>
                    <p className="mis-solicitudes-total">
                        {solicitudes.length}{" "}
                        {solicitudes.length === 1
                            ? "solicitud"
                            : "solicitudes"}
                    </p>

                    {solicitudes.length === 0 ? (
                        <Card className="mis-solicitudes-vacio">
                            <ClipboardList size={40} />

                            <h2>Todavía no tenés solicitudes</h2>

                            <p>
                                Conocé a los animales que
                                están esperando una familia.
                            </p>

                            <Link
                                to="/animales"
                                className="btn btn-primary"
                            >
                                Explorar animales
                            </Link>
                        </Card>
                    ) : (
                        <div className="mis-solicitudes-listado">
                            {solicitudes.map(
                                ({ solicitud, animal }) => (
                                    <Card
                                        key={solicitud.id}
                                        className="mis-solicitudes-card"
                                    >
                                        <div className="mis-solicitudes-animal">
                                            <img
                                                src={
                                                    animal?.imagenUrl ||
                                                    "/imagenes/animales/sin-imagen.svg"
                                                }
                                                alt={
                                                    animal?.nombre ||
                                                    "Animal"
                                                }
                                                onError={(evento) => {
                                                    const imagen =
                                                        evento.currentTarget;

                                                    const respaldo =
                                                        "/imagenes/animales/sin-imagen.svg";

                                                    if (
                                                        imagen.getAttribute("src") !==
                                                        respaldo
                                                    ) {
                                                        imagen.src = respaldo;
                                                    }
                                                }}
                                            />

                                            <div className="mis-solicitudes-info">
                                                <h2>
                                                    {animal?.nombre ||
                                                        "Animal no disponible"}
                                                </h2>

                                                <p>
                                                    {animal?.especie}
                                                </p>

                                                <p>
                                                    {animal?.refugio?.nombre ||
                                                        "Refugio responsable"}
                                                </p>

                                                <span
                                                    className={`solicitud-estado solicitud-estado-${estados[solicitud.estado].clase}`}
                                                >
                                                    {estados[solicitud.estado].texto}
                                                </span>
                                            </div>
                                        </div>

                                        {solicitud.respuestas.length > 0 && (
                                            <details className="mis-solicitudes-respuestas">
                                                <summary>
                                                    Ver mis respuestas
                                                </summary>

                                                {solicitud.respuestas.map(
                                                    (respuesta, index) => (
                                                        <div key={index}>
                                                            <strong>
                                                                {respuesta.pregunta}
                                                            </strong>

                                                            <p>
                                                                {respuesta.respuesta ||
                                                                    "Sin responder"}
                                                            </p>
                                                        </div>
                                                    )
                                                )}
                                            </details>
                                        )}

                                        {animal && (
                                            <div className="mis-solicitudes-acciones">
                                                <Link
                                                    to={`/animales/${animal.id}`}
                                                    className="btn btn-secondary"
                                                >
                                                    Ver ficha del animal
                                                </Link>
                                            </div>
                                        )}
                                    </Card>
                                )
                            )}
                        </div>
                    )}
                </>
            )}
        </section>
    );
}