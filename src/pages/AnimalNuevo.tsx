import { useEffect, useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import FormularioAnimal from "../components/animales/FormularioAnimal";
import { crearAnimal } from "../services/animalesService";
import { obtenerRefugios } from "../services/refugiosService";
import { useAuth } from "../hooks/useAuth";
import type { DatosAnimal } from "../types/Animal";

interface OpcionRefugio {
    id: string;
    nombre: string;
}

export default function AnimalNuevo() {
    const { usuario } = useAuth();
    const navigate = useNavigate();

    const [refugios, setRefugios] = useState<OpcionRefugio[]>([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");

    const puedeRegistrar =
        usuario?.rol === "administrador" ||
        (usuario?.rol === "refugio" && Boolean(usuario.refugioId));

    const refugioFijo =
        usuario?.rol === "refugio"
            ? usuario.refugioId
            : undefined;

    useEffect(() => {
        if (!puedeRegistrar) return;

        let activo = true;

        async function cargarRefugios() {
            try {
                const respuesta = await obtenerRefugios(
                    undefined,
                    undefined,
                    1,
                    100
                );

                const opciones = respuesta.data.refugios
                    .filter(
                        (refugio) =>
                            refugio.estado === "activo" &&
                            (!refugioFijo || refugio.id === refugioFijo)
                    )
                    .map((refugio) => ({
                        id: refugio.id,
                        nombre: refugio.nombre
                    }));

                if (activo) {
                    setRefugios(opciones);

                    if (opciones.length === 0) {
                        setError(
                            "No hay refugios activos disponibles para registrar animales."
                        );
                    }
                }
            } catch (error) {
                if (activo) {
                    setError(
                        error instanceof Error
                            ? error.message
                            : "No se pudieron obtener los refugios."
                    );
                }
            } finally {
                if (activo) {
                    setCargando(false);
                }
            }
        }

        cargarRefugios();

        return () => {
            activo = false;
        };
    }, [puedeRegistrar, refugioFijo]);

    async function manejarCreacion(datos: DatosAnimal) {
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