import { useEffect, useState } from "react";
import { Link, useParams, useLocation, useNavigate } from "react-router-dom";
import { obtenerAnimalPorId, eliminarAnimal } from "../services/animalesService";
import ConfirmarEliminacion from "../components/animales/ConfirmarEliminacion";
import type { AnimalCatalogo } from "../types/Animal";
import "../styles/AnimalDetalle.css";
import { useAuth } from "../hooks/useAuth";
import { existeSolicitudActiva } from "../services/solicitudesService";
import { Heart } from "lucide-react";
import BotonFavorito from "../components/animales/BotonFavorito";

const estados = {
    disponible: "Disponible",
    en_proceso: "Reservado",
    adoptado: "Adoptado"
};

const tamanios = {
    pequeno: "Pequeño",
    mediano: "Mediano",
    grande: "Grande"
};

const imagenRespaldo = "/imagenes/animales/sin-imagen.svg";

function mostrarBooleano(valor?: boolean): string {
    if (valor === undefined) {
        return "Sin información";
    }

    return valor ? "Sí" : "No";
}

export default function AnimalDetalle() {
    const { id } = useParams<{ id: string }>();

    const location = useLocation();

    const navigate = useNavigate();

    const { usuario } = useAuth();

    const mensaje = location.state?.mensaje as string | undefined;

    const [animal, setAnimal] = useState<AnimalCatalogo | null>(null);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");
    const [mostrarConfirmacion, setMostrarConfirmacion] = useState(false);

    const puedeEditar =
        usuario?.rol === "administrador" ||
        (
            usuario?.rol === "refugio" &&
            Boolean(usuario.refugioId) &&
            usuario.refugioId === animal?.refugioId
        );

    const esAdoptante = usuario?.rol === "adoptante";

    const tieneSolicitudActiva =
        usuario && animal && esAdoptante
            ? existeSolicitudActiva(usuario.id, animal.id)
            : false;

    const puedeSolicitarAdopcion =
        esAdoptante &&
        animal?.estado === "disponible" &&
        !tieneSolicitudActiva;    

    useEffect(() => {
        let activo = true;

        async function cargarAnimal() {
            try {
                if (!id) {
                    throw new Error("Identificador de animal inválido");
                }

                const respuesta = await obtenerAnimalPorId(id);

                if (activo) {
                    setAnimal(respuesta.data.animal);
                    setError("");
                }
            } catch (error) {
                if (activo) {
                    setError(
                        error instanceof Error
                            ? error.message
                            : "No se pudo obtener el animal"
                    );
                }
            } finally {
                if (activo) {
                    setCargando(false);
                }
            }
        }

        cargarAnimal();

        return () => {
            activo = false;
        };
    }, [id]);

    async function manejarEliminacion() {
        if (!animal || !puedeEditar) {
            throw new Error(
                "No tenés permisos para eliminar este animal."
            );
        }

        await eliminarAnimal(animal.id);

        navigate("/animales", {
            replace: true,
            state: {
                mensaje: "Animal eliminado correctamente."
            }
        });
    }

    if (cargando) {
        return (
            <div className="animal-detalle-mensaje" role="status">
                Cargando información del animal...
            </div>
        );
    }

    if (error || !animal) {
        return (
            <div className="animal-detalle-mensaje">
                <p role="alert">
                    {error || "Animal no encontrado"}
                </p>

                <Link to="/animales" className="btn btn-primary">
                    Volver al catálogo
                </Link>
            </div>
        );
    }

    return (
        <section className="animal-detalle">
            <Link to="/animales" className="animal-detalle-volver">
                ← Volver al catálogo
            </Link>

            {mensaje && (
                <p className="formulario-animal-exito" role="status">
                    {mensaje}
                </p>
            )}

            {puedeEditar && (
                <div className="animal-detalle-acciones">
                    <Link
                        to={`/animales/${animal.id}/editar`}
                        className="btn btn-primary"
                    >
                        Editar animal
                    </Link>

                    <button
                        type="button"
                        className="btn btn-danger"
                        onClick={() => setMostrarConfirmacion(true)}
                    >
                        Eliminar animal
                    </button>
                </div>
            )}

            <div className="animal-detalle-principal">
                <div className="animal-detalle-imagen-container">
                    <img
                        className="animal-detalle-imagen"
                        src={animal.imagenUrl || imagenRespaldo}
                        alt={`Fotografía de ${animal.nombre}`}
                        onError={(evento) => {
                            const imagen = evento.currentTarget;

                            if (
                                imagen.getAttribute("src") !== imagenRespaldo
                            ) {
                                imagen.src = imagenRespaldo;
                            }
                        }}
                    />
                </div>

                <div className="animal-detalle-informacion">
                    <span
                        className={`animal-status animal-status-${animal.estado}`}
                    >
                        {estados[animal.estado]}
                    </span>

                    <h1>Conocé a {animal.nombre}</h1>

                    <p className="animal-detalle-especie">
                        {animal.especie}
                        {animal.raza && ` · ${animal.raza}`}
                    </p>

                    <div className="animal-detalle-caracteristicas">
                        <div>
                            <span>Edad</span>
                            <strong>
                                {animal.edad}{" "}
                                {animal.edad === 1 ? "año" : "años"}
                            </strong>
                        </div>

                        <div>
                            <span>Sexo</span>
                            <strong>
                                {animal.sexo === "macho"
                                    ? "Macho"
                                    : "Hembra"}
                            </strong>
                        </div>

                        <div>
                            <span>Tamaño</span>
                            <strong>{tamanios[animal.tamanio]}</strong>
                        </div>
                    </div>

                    <h2>Sobre {animal.nombre}</h2>

                    <p>{animal.descripcion}</p>

                    {usuario?.rol === "adoptante" && (
                        <div className="animal-detalle-favorito">
                            <BotonFavorito
                                key={`${usuario.id}-${animal.id}`}
                                animalId={animal.id}
                                animalNombre={animal.nombre}
                            />

                            <span>Mis favoritos</span>
                        </div>
                    )}

                    <div className="animal-detalle-adopcion">
                        {puedeSolicitarAdopcion && (
                            <Link
                                to={`/animales/${animal.id}/solicitar-adopcion`}
                                className="btn btn-primary"
                            >
                                <Heart size={20} />

                                {animal.sexo === "hembra"
                                    ? "Quiero adoptarla"
                                    : "Quiero adoptarlo"}
                            </Link>
                        )}

                        {!usuario && animal.estado === "disponible" && (
                            <Link to="/login" className="btn btn-primary">
                                <Heart size={20} />
                                Ingresá para adoptar
                            </Link>
                        )}

                        {esAdoptante && tieneSolicitudActiva && (
                            <>
                                <p className="animal-detalle-aviso-adopcion">
                                    Ya tenés una solicitud activa para {animal.nombre}.
                                </p>

                                <Link
                                    to="/mis-solicitudes"
                                    className="btn btn-secondary"
                                >
                                    Ver mis solicitudes
                                </Link>
                            </>
                        )}

                        {animal.estado === "en_proceso" && (
                            <p className="animal-detalle-aviso-adopcion">
                                {animal.nombre} se encuentra en proceso de adopción.
                            </p>
                        )}

                        {animal.estado === "adoptado" && (
                            <p className="animal-detalle-aviso-adopcion">
                                ¡{animal.nombre} ya encontró una familia!
                            </p>
                        )}
                    </div>
                </div>
            </div>

            <div className="animal-detalle-secciones">
                <article className="animal-detalle-card">
                    <h2>Salud y cuidados</h2>

                    <dl className="animal-detalle-datos">
                        <div>
                            <dt>Vacunación</dt>
                            <dd>{mostrarBooleano(animal.vacunado)}</dd>
                        </div>

                        <div>
                            <dt>Castración</dt>
                            <dd>{mostrarBooleano(animal.castrado)}</dd>
                        </div>

                        <div>
                            <dt>Desparasitación</dt>
                            <dd>{mostrarBooleano(animal.desparasitado)}</dd>
                        </div>
                    </dl>

                    <h3>Estado de salud</h3>

                    <p>
                        {animal.estadoSalud || "Sin información disponible."}
                    </p>
                </article>

                <article className="animal-detalle-card">
                    <h2>Personalidad y comportamiento</h2>

                    <p>
                        {animal.comportamiento ||
                            "Sin información disponible."}
                    </p>

                    <h3>Compatibilidad</h3>

                    <dl className="animal-detalle-datos">
                        <div>
                            <dt>Con niños</dt>
                            <dd>
                                {mostrarBooleano(animal.compatibleConNinos)}
                            </dd>
                        </div>

                        <div>
                            <dt>Con perros</dt>
                            <dd>
                                {mostrarBooleano(animal.compatibleConPerros)}
                            </dd>
                        </div>

                        <div>
                            <dt>Con gatos</dt>
                            <dd>
                                {mostrarBooleano(animal.compatibleConGatos)}
                            </dd>
                        </div>
                    </dl>
                </article>
            </div>

            <article className="animal-detalle-card animal-detalle-refugio">
                <h2>Refugio responsable</h2>

                {animal.refugio ? (
                    <>
                        <h3>{animal.refugio.nombre}</h3>
                        <p>{animal.refugio.localidad}</p>
                    </>
                ) : (
                    <p>Información del refugio no disponible.</p>
                )}
            </article>

            {mostrarConfirmacion && puedeEditar && (
                <ConfirmarEliminacion
                    nombre={animal.nombre}
                    onConfirmar={manejarEliminacion}
                    onCancelar={() => setMostrarConfirmacion(false)}
                />
            )}
        </section>
    );
}