import { useState } from "react";
import type { Encuesta, EstadoEncuesta } from "../types/Encuesta";
import { encuestasMock } from "../mocks/encuestas.mock";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import "../styles/EncuestasRefugio.css";
import { useAuth } from "../hooks/useAuth";
import { Navigate, useNavigate } from "react-router-dom";

export default function EncuestasRefugio() {
    const { usuario } = useAuth();
    const navigate = useNavigate();

    const [encuestas, setEncuestas] = useState<Encuesta[]>(encuestasMock);
    const [mensaje, setMensaje] = useState("");
    const [error, setError] = useState("");

    const refugioId = usuario?.refugioId;

    function editarPregunta(
        encuestaId: string,
        preguntaId: string,
        contenido: string
    ) {
        setEncuestas((prev) => {
            return prev.map((encuesta) => {
                if (encuesta.id === encuestaId) {
                    return {
                        ...encuesta,
                        preguntas: encuesta.preguntas.map((pregunta) => {
                            if (pregunta.id === preguntaId) {
                                return {
                                    ...pregunta,
                                    contenido
                                };
                            }

                            return pregunta;
                        })
                    };
                }

                return encuesta;
            });
        });

        setMensaje("");
        setError("");
    }

    function cambiarObligatoriedad(
        encuestaId: string,
        preguntaId: string,
        obligatoria: boolean
    ) {
        setEncuestas((prev) => {
            return prev.map((encuesta) => {
                if (encuesta.id === encuestaId) {
                    return {
                        ...encuesta,
                        preguntas: encuesta.preguntas.map((pregunta) => {
                            if (pregunta.id === preguntaId) {
                                return {
                                    ...pregunta,
                                    obligatoria
                                };
                            }

                            return pregunta;
                        })
                    };
                }

                return encuesta;
            });
        });

        setMensaje("");
        setError("");
    }

    function cambiarEstadoEncuesta(
        id: string,
        nuevoEstado: EstadoEncuesta
    ) {
        setEncuestas((prev) => {
            return prev.map((encuesta) => {
                if (encuesta.id === id) {
                    return {
                        ...encuesta,
                        estado: nuevoEstado
                    };
                }

                return encuesta;
            });
        });

        setError("");
        setMensaje("Estado de la encuesta actualizado correctamente.");
    }

    function guardarCambios(encuesta: Encuesta) {
        setMensaje("");
        setError("");

        const preguntasInvalidas = encuesta.preguntas.some(
            (pregunta) => pregunta.contenido.trim() === ""
        );

        if (preguntasInvalidas) {
            setError("Las preguntas no pueden estar vacías.");
            return;
        }

        setMensaje("Cambios guardados correctamente de forma simulada.");
    }

    if (!usuario) {
        return <Navigate to="/login" replace />;
    }

    if (usuario.rol !== "refugio" || !refugioId) {
        return <Navigate to="/perfil" replace />;
    }

    const encuestasRefugio = encuestas.filter(
        (encuesta) => encuesta.refugioId === refugioId
    );

    return (
        <section className="encuestas-refugio">

            <div>
                <Button
                    variant="secondary"
                    onClick={() => navigate("/perfil")}
                >
                    ← Volver al perfil
                </Button>
            </div>

            <h1>Gestión de encuestas</h1>

            {mensaje && (
                <p className="encuestas-mensaje" role="status">
                    {mensaje}
                </p>
            )}

            {error && (
                <p className="encuestas-error" role="alert">
                    {error}
                </p>
            )}

            {encuestasRefugio.length === 0 && (
                <p>No hay encuestas disponibles.</p>
            )}

            <div className="encuestas-listado">
                {encuestasRefugio.map((encuesta) => {
                    return (
                        <Card key={encuesta.id}>
                            <h2>{encuesta.nombre}</h2>

                            <p>
                                <strong>Estado:</strong> {encuesta.estado}
                            </p>

                            <label htmlFor={`estado-${encuesta.id}`}>
                                <strong>Cambiar estado: </strong>
                            </label>

                            <select
                                className="encuestas-select"
                                id={`estado-${encuesta.id}`}
                                value={encuesta.estado}
                                onChange={(e) =>
                                    cambiarEstadoEncuesta(
                                        encuesta.id,
                                        e.target.value as EstadoEncuesta
                                    )
                                }
                            >
                                <option value="activa">Activa</option>
                                <option value="inactiva">Inactiva</option>
                            </select>

                            <h3>Preguntas de la encuesta</h3>

                            {encuesta.preguntas.map((pregunta, index) => {
                                return (
                                    <div
                                        className="encuestas-pregunta"
                                        key={pregunta.id}
                                    >
                                        <label htmlFor={`pregunta-${pregunta.id}`}>
                                            <strong>Pregunta {index + 1} </strong>
                                        </label>

                                        <input
                                            className="encuestas-input"
                                            id={`pregunta-${pregunta.id}`}
                                            type="text"
                                            value={pregunta.contenido}
                                            onChange={(e) =>
                                                editarPregunta(
                                                    encuesta.id,
                                                    pregunta.id,
                                                    e.target.value
                                                )
                                            }
                                        />

                                        <label className="encuestas-checkbox">
                                            <input
                                                type="checkbox"
                                                checked={pregunta.obligatoria}
                                                onChange={(e) =>
                                                    cambiarObligatoriedad(
                                                        encuesta.id,
                                                        pregunta.id,
                                                        e.target.checked
                                                    )
                                                }
                                            />

                                            Pregunta obligatoria
                                        </label>

                                        <p>
                                            <strong>Tipo:</strong>{" "}
                                            {pregunta.obligatoria
                                                ? "Obligatoria"
                                                : "Opcional"}
                                        </p>
                                    </div>
                                );
                            })}

                            <Button onClick={() => guardarCambios(encuesta)}>
                                Guardar cambios
                            </Button>
                        </Card>
                    );
                })}
            </div>
        </section>
    );
}