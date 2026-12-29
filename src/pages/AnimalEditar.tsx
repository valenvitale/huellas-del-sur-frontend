import {
    Link,
    Navigate,
    useNavigate,
    useParams
} from "react-router-dom";
import FormularioAnimal from "../components/animales/FormularioAnimal";
import { actualizarAnimal } from "../services/animalesService";
import { useDatosFormularioAnimal } from "../hooks/useDatosFormularioAnimal";
import { useAuth } from "../hooks/useAuth";
import type { ActualizarAnimalDTO } from "../dtos/animal.dto";

export default function AnimalEditar() {
    const { id } = useParams<{ id: string }>();

    return <AnimalEditarContenido key={id} id={id} />;
}

function AnimalEditarContenido({ id }: { id: string | undefined }) {
    const { usuario } = useAuth();
    const navigate = useNavigate();

    const esAdministrador = usuario?.rol === "administrador";
    const esRefugio = usuario?.rol === "refugio";

    const refugioFijo = esRefugio
        ? usuario?.refugioId
        : undefined;

    const puedeGestionar =
        esAdministrador ||
        (esRefugio && Boolean(refugioFijo));

    const { animal, refugios, cargando, error } = useDatosFormularioAnimal({
        modo: "edicion",
        habilitado: puedeGestionar,
        id,
        refugioFijo,
        esAdministrador
    });

    const puedeEditar =
        esAdministrador ||
        (
            esRefugio &&
            Boolean(refugioFijo) &&
            animal?.refugioId === refugioFijo
        );

    async function manejarEdicion(datos: ActualizarAnimalDTO) {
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