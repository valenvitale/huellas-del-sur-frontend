import { useEffect, useState } from "react";
import type { SubmitEvent } from "react";
import {
    Link,
    Navigate,
    useNavigate,
    useParams
} from "react-router-dom";
import { Heart } from "lucide-react";
import { useAuth } from "../hooks/useAuth";
import { obtenerAnimalPorId } from "../services/animalesService";
import { obtenerEncuestaActiva } from "../services/encuestasService";
import {
    crearSolicitud,
    existeSolicitudActiva
} from "../services/solicitudesService";
import type { AnimalCatalogo } from "../types/Animal";
import type { Encuesta } from "../types/Encuesta";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import "../styles/SolicitarAdopcion.css";

export default function SolicitarAdopcion() {
    const { id } = useParams<{ id: string }>();
    const { usuario } = useAuth();
    const navigate = useNavigate();

    const [animal, setAnimal] =
        useState<AnimalCatalogo | null>(null);

    const [encuesta, setEncuesta] =
        useState<Encuesta | undefined>();

    const [respuestas, setRespuestas] =
        useState<Record<string, string>>({});

    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");
    const [errorFormulario, setErrorFormulario] = useState("");

    useEffect(() => {
        if (usuario?.rol !== "adoptante") {
            return;
        }

        let activo = true;

        async function cargarDatos() {
            try {
                if (!id) {
                    throw new Error("Animal no encontrado.");
                }

                const respuesta = await obtenerAnimalPorId(id);
                const animalEncontrado = respuesta.data.animal;

                if (activo) {
                    setAnimal(animalEncontrado);

                    setEncuesta(
                        obtenerEncuestaActiva(
                            animalEncontrado.refugioId
                        )
                    );

                    setRespuestas({});
                    setError("");
                }
            } catch (error) {
                if (activo) {
                    setError(
                        error instanceof Error
                            ? error.message
                            : "No se pudo cargar la solicitud."
                    );
                }
            } finally {
                if (activo) {
                    setCargando(false);
                }
            }
        }

        cargarDatos();

        return () => {
            activo = false;
        };
    }, [id, usuario?.rol]);

    function actualizarRespuesta(
        preguntaId: string,
        contenido: string
    ) {
        setRespuestas((prev) => ({
            ...prev,
            [preguntaId]: contenido
        }));

        setErrorFormulario("");
    }

    function manejarEnvio(
        evento: SubmitEvent<HTMLFormElement>
    ) {
        evento.preventDefault();
        setErrorFormulario("");

        if (!usuario || usuario.rol !== "adoptante" || !animal) {
            return;
        }

        if (animal.estado !== "disponible") {
            setErrorFormulario(
                "Este animal no está disponible para adopción."
            );
            return;
        }

        const preguntas = encuesta?.preguntas ?? [];

        const faltantes = preguntas.some(
            (pregunta) =>
                pregunta.obligatoria &&
                !respuestas[pregunta.id]?.trim()
        );

        if (faltantes) {
            setErrorFormulario(
                "Completá todas las preguntas obligatorias."
            );
            return;
        }

        try {
            crearSolicitud({
                adoptanteId: usuario.id,
                animalId: animal.id,
                refugioId: animal.refugioId,
                respuestas: preguntas.map((pregunta) => ({
                    pregunta: pregunta.contenido,
                    respuesta:
                        respuestas[pregunta.id]?.trim() || ""
                }))
            });

            navigate("/mis-solicitudes", {
                replace: true,
                state: {
                    mensaje:
                        `Tu solicitud para adoptar a ${animal.nombre} fue enviada correctamente.`
                }
            });
        } catch (error) {
            setErrorFormulario(
                error instanceof Error
                    ? error.message
                    : "No se pudo enviar la solicitud."
            );
        }
    }

    if (!usuario) {
        return <Navigate to="/login" replace />;
    }

    if (usuario.rol !== "adoptante") {
        return <Navigate to="/perfil" replace />;
    }

    if (cargando) {
        return <p role="status">Cargando cuestionario...</p>;
    }

    if (error || !animal) {
        return (
            <section className="solicitar-adopcion">
                <p role="alert">
                    {error || "Animal no encontrado."}
                </p>

                <Link to="/animales" className="btn btn-primary">
                    Volver al catálogo
                </Link>
            </section>
        );
    }

    if (animal.estado !== "disponible") {
        return (
            <section className="solicitar-adopcion">
                <p>Este animal no está disponible para adopción.</p>

                <Link
                    to={`/animales/${animal.id}`}
                    className="btn btn-secondary"
                >
                    Volver a la ficha
                </Link>
            </section>
        );
    }

    if (existeSolicitudActiva(usuario.id, animal.id)) {
        return <Navigate to="/mis-solicitudes" replace />;
    }

    return (
        <section className="solicitar-adopcion">
            <Link
                to={`/animales/${animal.id}`}
                className="solicitar-adopcion-volver"
            >
                ← Volver a la ficha
            </Link>

            <div className="solicitar-adopcion-heading">
                <Heart size={32} />

                <h1>Adoptar a {animal.nombre}</h1>

                <p>
                    Estás dando el primer paso para brindarle
                    un nuevo hogar.
                </p>
            </div>

            <Card className="solicitar-adopcion-card">
                <div className="solicitar-adopcion-resumen">
                    <img
                        src={
                            animal.imagenUrl ||
                            "/imagenes/animales/sin-imagen.svg"
                        }
                        alt={animal.nombre}
                        onError={(evento) => {
                            const imagen = evento.currentTarget;
                            const respaldo =
                                "/imagenes/animales/sin-imagen.svg";

                            if (
                                imagen.getAttribute("src") !== respaldo
                            ) {
                                imagen.src = respaldo;
                            }
                        }}
                    />

                    <div>
                        <h2>{animal.nombre}</h2>

                        <p>{animal.especie}</p>

                        <p>
                            {animal.refugio?.nombre ||
                                "Refugio responsable"}
                        </p>
                    </div>
                </div>

                <form
                    className="solicitar-adopcion-form"
                    onSubmit={manejarEnvio}
                    noValidate
                >
                    <h2>
                        {encuesta?.nombre || "Solicitud de adopción"}
                    </h2>

                    {encuesta && encuesta.preguntas.length > 0 ? (
                        <>
                            <p>
                                Completá el cuestionario para que
                                el refugio pueda conocerte mejor.
                            </p>

                            <p className="solicitar-adopcion-ayuda">
                                Los campos marcados con * son
                                obligatorios.
                            </p>

                            {encuesta.preguntas.map((pregunta) => (
                                <div
                                    className="solicitar-adopcion-campo"
                                    key={pregunta.id}
                                >
                                    <label
                                        htmlFor={`pregunta-${pregunta.id}`}
                                    >
                                        {pregunta.contenido}

                                        {pregunta.obligatoria ? (
                                            <span className="campo-obligatorio">
                                                {" "}*
                                            </span>
                                        ) : (
                                            <span className="campo-opcional">
                                                {" "}(Opcional)
                                            </span>
                                        )}
                                    </label>

                                    <textarea
                                        id={`pregunta-${pregunta.id}`}
                                        rows={3}
                                        value={
                                            respuestas[pregunta.id] ?? ""
                                        }
                                        required={pregunta.obligatoria}
                                        placeholder="Escribí tu respuesta..."
                                        onChange={(evento) =>
                                            actualizarRespuesta(
                                                pregunta.id,
                                                evento.target.value
                                            )
                                        }
                                    />
                                </div>
                            ))}
                        </>
                    ) : (
                        <p>
                            Este refugio no tiene un cuestionario
                            activo. Podés enviar tu solicitud
                            directamente.
                        </p>
                    )}

                    <div className="solicitar-adopcion-aviso">
                        Enviar una solicitud no garantiza la adopción.
                        El refugio evaluará tu solicitud y podrá
                        comunicarse con vos.
                    </div>

                    {errorFormulario && (
                        <p className="auth-error" role="alert">
                            {errorFormulario}
                        </p>
                    )}

                    <div className="solicitar-adopcion-acciones">
                        <Link
                            to={`/animales/${animal.id}`}
                            className="btn btn-secondary"
                        >
                            Cancelar
                        </Link>

                        <Button type="submit">
                            Enviar solicitud
                        </Button>
                    </div>
                </form>
            </Card>
        </section>
    );
}