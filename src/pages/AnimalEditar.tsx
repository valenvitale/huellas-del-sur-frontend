import { useEffect, useState } from "react";
import {
    Link,
    Navigate,
    useNavigate,
    useParams
} from "react-router-dom";
import FormularioAnimal from "../components/animales/FormularioAnimal";
import {
    obtenerAnimalPorId,
    actualizarAnimal
} from "../services/animalesService";
import { obtenerRefugios } from "../services/refugiosService";
import { useAuth } from "../hooks/useAuth";
import type { AnimalCatalogo, DatosAnimal } from "../types/Animal";

interface OpcionRefugio {
    id: string;
    nombre: string;
}

export default function AnimalEditar() {
    const { id } = useParams<{ id: string }>();
    const { usuario } = useAuth();
    const navigate = useNavigate();

    const [animal, setAnimal] = useState<AnimalCatalogo | null>(null);
    const [refugios, setRefugios] = useState<OpcionRefugio[]>([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");

    const esAdministrador = usuario?.rol === "administrador";
    const esRefugio = usuario?.rol === "refugio";

    const refugioFijo = esRefugio
        ? usuario?.refugioId
        : undefined;

    const puedeGestionar =
        esAdministrador ||
        (esRefugio && Boolean(refugioFijo));

    useEffect(() => {
        if (!puedeGestionar) return;

        let activo = true;

        async function cargarDatos() {
            try {
                if (!id) {
                    throw new Error("Identificador de animal inválido.");
                }

                const respuestaAnimal = await obtenerAnimalPorId(id);
                const animalEncontrado = respuestaAnimal.data.animal;

                if (
                    !esAdministrador &&
                    animalEncontrado.refugioId !== refugioFijo
                ) {
                    throw new Error(
                        "No tenés permisos para editar este animal."
                    );
                }

                const respuestaRefugios = await obtenerRefugios(
                    undefined,
                    undefined,
                    1,
                    100
                );

                const opciones = respuestaRefugios.data.refugios
                    .filter(
                        (refugio) =>
                            (
                                refugio.estado === "activo" ||
                                refugio.id === animalEncontrado.refugioId
                            ) &&
                            (!refugioFijo || refugio.id === refugioFijo)
                    )
                    .map((refugio) => ({
                        id: refugio.id,
                        nombre: refugio.nombre
                    }));

                if (activo) {
                    setAnimal(animalEncontrado);
                    setRefugios(opciones);
                    setError("");
                }
            } catch (error) {
                if (activo) {
                    setError(
                        error instanceof Error
                            ? error.message
                            : "No se pudo cargar el animal."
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
    }, [id, puedeGestionar, esAdministrador, refugioFijo]);

    const puedeEditar =
        esAdministrador ||
        (
            esRefugio &&
            Boolean(refugioFijo) &&
            animal?.refugioId === refugioFijo
        );

    async function manejarEdicion(datos: DatosAnimal) {
        if (!id || !puedeEditar) {
            throw new Error(
                "No tenés permisos para editar este animal."
            );
        }

        const respuesta = await actualizarAnimal(id, {
            ...datos,
            refugioId: refugioFijo || datos.refugioId
        });

        navigate(`/animales/${respuesta.data.animal.id}`, {
            replace: true,
            state: {
                mensaje: "Animal actualizado correctamente."
            }
        });
    }

    if (!usuario) {
        return <Navigate to="/login" replace />;
    }

    if (!puedeGestionar) {
        return <Navigate to="/animales" replace />;
    }

    return (
        <section className="animal-formulario-pagina">
            <Link
                to={`/animales/${id}`}
                className="animal-detalle-volver"
            >
                ← Volver a la ficha
            </Link>

            <h1>
                {animal ? `Editar a ${animal.nombre}` : "Editar animal"}
            </h1>

            <p className="animal-formulario-subtitulo">
                Actualizá la información del animal.
            </p>

            {cargando ? (
                <p role="status">Cargando información...</p>
            ) : error ? (
                <p className="formulario-animal-error" role="alert">
                    {error}
                </p>
            ) : animal && puedeEditar ? (
                <FormularioAnimal
                    key={animal.id}
                    datosIniciales={animal}
                    refugios={refugios}
                    refugioFijo={refugioFijo}
                    onSubmit={manejarEdicion}
                    onCancelar={() => navigate(`/animales/${id}`)}
                    textoBoton="Guardar cambios"
                />
            ) : null}
        </section>
    );
}