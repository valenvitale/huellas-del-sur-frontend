import { useState } from "react";
import type { Encuesta, EstadoEncuesta } from "../types/Encuesta";
import {
    obtenerEncuestas,
    crearEncuesta,
    actualizarEncuesta
} from "../services/encuestasService";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import "../styles/EncuestasRefugio.css";
import { useAuth } from "../hooks/useAuth";
import { Navigate, useNavigate } from "react-router-dom";
import { Plus, Trash2 } from "lucide-react";

export default function EncuestasRefugio() {
    const { usuario } = useAuth();
    const navigate = useNavigate();

    const [encuestas, setEncuestas] = useState<Encuesta[]>(
        obtenerEncuestas
    );
    const [mensaje, setMensaje] = useState("");
    const [error, setError] = useState("");

    const refugioId = usuario?.refugioId;

    function limpiarMensajes() {
        setMensaje("");
        setError("");
    }

    function crearNuevaEncuesta() {
        limpiarMensajes();

        if (!refugioId) return;

        try {
            const nuevaEncuesta = crearEncuesta(refugioId);

            setEncuestas((prev) => [...prev, nuevaEncuesta]);

            setMensaje(
                "Encuesta creada. Agregá preguntas y activala cuando esté lista."
            );
        } catch (error) {
            setError(
                error instanceof Error
                    ? error.message
                    : "No se pudo crear la encuesta."
            );
        }
    }

    function agregarPregunta(encuestaId: string) {
        limpiarMensajes();

        const nuevaPregunta = {
            id: crypto.randomUUID(),
            encuestaId,
            contenido: "",
            obligatoria: false
        };

        setEncuestas((prev) =>
            prev.map((encuesta) =>
                encuesta.id === encuestaId
                    ? {
                        ...encuesta,
                        preguntas: [
                            ...encuesta.preguntas,
                            nuevaPregunta
                        ]
                    }
                    : encuesta
            )
        );
    }

    function eliminarPregunta(
        encuestaId: string,
        preguntaId: string
    ) {
        limpiarMensajes();

        setEncuestas((prev) =>
            prev.map((encuesta) =>
                encuesta.id === encuestaId
                    ? {
                        ...encuesta,
                        preguntas: encuesta.preguntas.filter(
                            (pregunta) => pregunta.id !== preguntaId
                        )
                    }
                    : encuesta
            )
        );
    }

    function editarPregunta(
        encuestaId: string,
        preguntaId: string,
        contenido: string
    ) {
        limpiarMensajes();

        setEncuestas((prev) =>
            prev.map((encuesta) =>
                encuesta.id === encuestaId
                    ? {
                        ...encuesta,
                        preguntas: encuesta.preguntas.map(
                            (pregunta) =>
                                pregunta.id === preguntaId
                                    ? { ...pregunta, contenido }
                                    : pregunta
                        )
                    }
                    : encuesta
            )
        );
    }

    function cambiarObligatoriedad(
        encuestaId: string,
        preguntaId: string,
        obligatoria: boolean
    ) {
        limpiarMensajes();

        setEncuestas((prev) =>
            prev.map((encuesta) =>
                encuesta.id === encuestaId
                    ? {
                        ...encuesta,
                        preguntas: encuesta.preguntas.map(
                            (pregunta) =>
                                pregunta.id === preguntaId
                                    ? { ...pregunta, obligatoria }
                                    : pregunta
                        )
                    }
                    : encuesta
            )
        );
    }

    function cambiarEstadoEncuesta(
        id: string,
        nuevoEstado: EstadoEncuesta
    ) {
        limpiarMensajes();

        setEncuestas((prev) =>
            prev.map((encuesta) =>
                encuesta.id === id
                    ? { ...encuesta, estado: nuevoEstado }
                    : encuesta
            )
        );
    }

    function guardarCambios(encuesta: Encuesta) {
        limpiarMensajes();

        try {
            const encuestaActualizada: Encuesta = {
                ...encuesta,
                preguntas: encuesta.preguntas.map((pregunta) => ({
                    ...pregunta,
                    contenido: pregunta.contenido.trim()
                }))
            };

            const actualizadas = actualizarEncuesta(
                encuestaActualizada
            );

            setEncuestas(actualizadas);

            setMensaje("Cambios guardados correctamente.");
        } catch (error) {
            setError(
                error instanceof Error
                    ? error.message
                    : "No se pudieron guardar los cambios."
            );
        }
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

            <p>
                Personalizá las preguntas que deberán responder
                los adoptantes al enviar una solicitud.
            </p>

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
                <Card>
                    <h2>Todavía no tenés una encuesta</h2>

                    <p>
                        Los adoptantes pueden enviar solicitudes
                        directamente, sin completar un cuestionario.
                    </p>

                    <p>
                        Si querés conocer mejor a los interesados,
                        podés crear tu propia encuesta de adopción.
                    </p>

                    <Button onClick={crearNuevaEncuesta}>
                        Crear encuesta
                    </Button>
                </Card>
            )}

            <div className="encuestas-listado">
                {encuestasRefugio.map((encuesta) => (
                    <Card key={encuesta.id}>
                        <h2>{encuesta.nombre}</h2>

                        <label htmlFor={`estado-${encuesta.id}`}>
                            <strong>Estado de la encuesta: </strong>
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

                        <p className="encuestas-informacion">
                            {encuesta.estado === "activa"
                                ? "Al guardar, los adoptantes deberán completar esta encuesta."
                                : "Al guardar, los adoptantes podrán enviar solicitudes sin completar una encuesta."}
                        </p>

                        <h3>Preguntas de la encuesta</h3>

                        {encuesta.preguntas.length === 0 && (
                            <p>Todavía no agregaste preguntas.</p>
                        )}

                        {encuesta.preguntas.map((pregunta, index) => (
                            <div
                                className="encuestas-pregunta"
                                key={pregunta.id}
                            >
                                <div className="encuestas-pregunta-header">
                                    <label
                                        htmlFor={`pregunta-${pregunta.id}`}
                                    >
                                        <strong>
                                            Pregunta {index + 1}
                                        </strong>
                                    </label>

                                    <button
                                        type="button"
                                        className="encuestas-eliminar"
                                        aria-label={`Eliminar pregunta ${index + 1}`}
                                        title="Eliminar pregunta"
                                        onClick={() =>
                                            eliminarPregunta(
                                                encuesta.id,
                                                pregunta.id
                                            )
                                        }
                                    >
                                        <Trash2 size={18} />
                                    </button>
                                </div>

                                <input
                                    className="encuestas-input"
                                    id={`pregunta-${pregunta.id}`}
                                    type="text"
                                    placeholder="Escribí una pregunta"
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
                            </div>
                        ))}

                        <div className="encuestas-acciones">
                            <Button
                                variant="secondary"
                                onClick={() =>
                                    agregarPregunta(encuesta.id)
                                }
                            >
                                <Plus size={18} />
                                Agregar pregunta
                            </Button>

                            <Button
                                onClick={() =>
                                    guardarCambios(encuesta)
                                }
                            >
                                Guardar cambios
                            </Button>
                        </div>
                    </Card>
                ))}
            </div>
        </section>
    );
}