import { Link, Navigate, useNavigate } from "react-router-dom";
import FormularioAnimal from "../components/animales/FormularioAnimal";
import { crearAnimal } from "../services/animalesService";
import { useDatosFormularioAnimal } from "../hooks/useDatosFormularioAnimal";
import { useAuth } from "../hooks/useAuth";
import type { CrearAnimalDTO } from "../dtos/animal.dto";

export default function AnimalNuevo() {
    const { usuario } = useAuth();
    const navigate = useNavigate();

    const puedeRegistrar =
        usuario?.rol === "administrador" ||
        (usuario?.rol === "refugio" && Boolean(usuario.refugioId));

    const refugioFijo =
        usuario?.rol === "refugio"
            ? usuario.refugioId
            : undefined;

    const { refugios, cargando, error } = useDatosFormularioAnimal({
        modo: "alta",
        habilitado: puedeRegistrar,
        refugioFijo
    });

    async function manejarCreacion(datos: CrearAnimalDTO) {
        if (!puedeRegistrar) {
            throw new Error(
                "No tenés permisos para registrar animales."
            );
        }

        const respuesta = await crearAnimal({
            ...datos,
            refugioId: refugioFijo || datos.refugioId
        });

        navigate(`/animales/${respuesta.data.animal.id}`, {
            replace: true,
            state: {
                mensaje: "Animal registrado correctamente."
            }
        });
    }

    if (!usuario) {
        return <Navigate to="/login" replace />;
    }

    if (!puedeRegistrar) {
        return <Navigate to="/animales" replace />;
    }

    return (
        <section className="animal-formulario-pagina">
            <Link
                to="/animales"
                className="animal-detalle-volver"
            >
                ← Volver al catálogo
            </Link>

            <h1>Registrar un animal</h1>

            <p className="animal-formulario-subtitulo">
                Completá la información del animal para ayudarlo
                a encontrar un hogar.
            </p>

            {cargando ? (
                <p role="status">Cargando refugios...</p>
            ) : error ? (
                <p className="formulario-animal-error" role="alert">
                    {error}
                </p>
            ) : (
                <FormularioAnimal
                    refugios={refugios}
                    refugioFijo={refugioFijo}
                    onSubmit={manejarCreacion}
                    onCancelar={() => navigate("/animales")}
                    textoBoton="Registrar animal"
                />
            )}
        </section>
    );
}