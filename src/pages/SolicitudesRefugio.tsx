import { useState, useEffect } from "react";
import type { Solicitud, EstadoSolicitud } from "../types/Solicitud";
import type { AnimalCatalogo } from "../types/Animal";
import {
    obtenerSolicitudes,
    actualizarEstadoSolicitud
} from "../services/solicitudesService";
import { usuariosMock } from "../mocks/usuarios.mock";
import { obtenerAnimales } from "../services/animalesService";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import "../styles/SolicitudesRefugio.css";
import { useAuth } from "../hooks/useAuth";
import { Navigate, useNavigate } from "react-router-dom";

export default function SolicitudesRefugio() {
    const { usuario } = useAuth();
    const navigate = useNavigate();

    const [solicitudes, setSolicitudes] = useState<Solicitud[]>(
        obtenerSolicitudes
    );
    const [animales, setAnimales] = useState<AnimalCatalogo[]>([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");
    const [mensaje, setMensaje] = useState("");

    const refugioId = usuario?.refugioId;

    useEffect(() => {
        if (usuario?.rol !== "refugio" || !refugioId) {
            return;
        }

        let activo = true;

        async function cargarAnimales() {
            setCargando(true);
            setError("");

            try {
                const respuesta = await obtenerAnimales({ refugioId });

                if (activo) {
                    setAnimales(respuesta.data.animales);
                }
            } catch (error) {
                if (activo) {
                    if (error instanceof Error) {
                        setError(error.message);
                    } else {
                        setError("Error al obtener los animales.");
                    }
                }
            } finally {
                if (activo) {
                    setCargando(false);
                }
            }
        }

        cargarAnimales();

        return () => {
            activo = false;
        };

    }, [refugioId, usuario?.rol]);

    function cambiarEstadoSolicitud(
        id: string,
        nuevoEstado: EstadoSolicitud
    ) {
        if (!refugioId) {
            return;
        }

        setMensaje("");
        setError("");

        try {
            const actualizadas = actualizarEstadoSolicitud(
                id,
                refugioId,
                nuevoEstado
            );

            setSolicitudes(actualizadas);

            setMensaje(
                "Estado de la solicitud actualizado correctamente."
            );
        } catch (error) {
            setError(
                error instanceof Error
                    ? error.message
                    : "No se pudo actualizar la solicitud."
            );
        }
    }
    
    if (!usuario) {
        return <Navigate to="/login" replace />;
    }

    if (usuario.rol !== "refugio" || !refugioId) {
        return <Navigate to="/perfil" replace />;
    }

    const solicitudesRefugio = solicitudes.filter(
        (solicitud) => solicitud.refugioId === refugioId
    );

    return (
        <section className="solicitudes-refugio">

            <div>
                <Button
                    variant="secondary"
                    onClick={() => navigate("/perfil")}
                >
                    ← Volver al perfil
                </Button>
            </div>

            <h1>Solicitudes de adopción</h1>

            {cargando && <p>Cargando solicitudes...</p>}

            {error && <p role="alert">{error}</p>}

            {mensaje && (
                <p className="solicitudes-mensaje" role="status">
                    {mensaje}
                </p>
            )}

            {!cargando && !error && solicitudesRefugio.length === 0 && (
                <p>No hay solicitudes de adopción.</p>
            )}

            {!cargando && !error && (
                <div className="solicitudes-listado">
                    {solicitudesRefugio.map((solicitud) => {
                        const adoptante = usuariosMock.find(
                            (usuario) => usuario.id === solicitud.adoptanteId
                        );

                        const animal = animales.find(
                            (animal) => animal.id === solicitud.animalId
                        );

                        return (
                            <Card key={solicitud.id}>
                                <h2>Solicitud #{solicitud.id}</h2>

                                <p>
                                    <strong>Adoptante:</strong> {adoptante?.nombre || "No encontrado"}
                                </p>

                                <p>
                                    <strong>Email:</strong> {adoptante?.email || "No encontrado"}
                                </p>

                                <p>
                                    <strong>Teléfono:</strong> {adoptante?.telefono || "No encontrado"}
                                </p>

                                <p>
                                    <strong>Animal:</strong> {animal?.nombre || "No encontrado"}
                                </p>

                                <p>
                                    <strong>Especie:</strong> {animal?.especie || "No encontrado"}
                                </p>

                                <p>
                                    <strong>Refugio:</strong> {animal?.refugio?.nombre || "No encontrado"}
                                </p>

                                <p>
                                    <strong>Estado:</strong> {solicitud.estado}
                                </p>

                                <h3>Respuestas del cuestionario</h3>

                                {solicitud.respuestas.map((respuesta, index) => {
                                    return (
                                        <div key={index}>
                                            <p>
                                                <strong>{respuesta.pregunta}</strong>
                                            </p>

                                            <p>{respuesta.respuesta}</p>
                                        </div>
                                    );
                                })}

                                <label htmlFor={`estado-${solicitud.id}`}>
                                    <strong>Cambiar estado: </strong>
                                </label>

                                <select
                                    className="solicitudes-select"
                                    id={`estado-${solicitud.id}`}
                                    value={solicitud.estado}
                                    onChange={(e) =>
                                        cambiarEstadoSolicitud(
                                            solicitud.id,
                                            e.target.value as EstadoSolicitud
                                        )
                                    }
                                >
                                    <option value="pendiente">Pendiente</option>
                                    <option value="en evaluación">En evaluación</option>
                                    <option value="aprobada">Aprobada</option>
                                    <option value="rechazada">Rechazada</option>
                                    <option value="finalizada">Finalizada</option>
                                </select>
                            </Card>
                        );
                    })}
                </div>
            )}
        </section>
    );
}