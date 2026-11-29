import { useEffect, useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { Heart } from "lucide-react";
import { useAuth } from "../hooks/useAuth";
import { obtenerFavoritos } from "../services/favoritosService";
import { obtenerAnimalPorId } from "../services/animalesService";
import AnimalCard from "../components/animales/AnimalCard";
import type { AnimalCatalogo } from "../types/Animal";
import "../styles/Animales.css";

export default function MisFavoritos() {
    const { usuario } = useAuth();

    const adoptanteId =
        usuario?.rol === "adoptante" ? usuario.id : undefined;

    const [animales, setAnimales] = useState<AnimalCatalogo[]>([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        if (!adoptanteId) return;

        let activo = true;

        async function cargarFavoritos() {
            try {
                const ids = obtenerFavoritos(adoptanteId!);

                const resultados = await Promise.allSettled(
                    ids.map((id) => obtenerAnimalPorId(id))
                );

                if (!activo) return;

                const encontrados: AnimalCatalogo[] = [];

                resultados.forEach((resultado) => {
                    if (resultado.status === "fulfilled") {
                        encontrados.push(resultado.value.data.animal);
                    }
                });

                setAnimales(encontrados);

                if (encontrados.length !== ids.length) {
                    setError("Algunos animales guardados no pudieron cargarse.");
                }
            } catch {
                if (activo) {
                    setError("No pudimos cargar tus favoritos.");
                }
            } finally {
                if (activo) {
                    setCargando(false);
                }
            }
        }

        void cargarFavoritos();

        return () => {
            activo = false;
        };
    }, [adoptanteId]);

    if (!usuario) {
        return <Navigate to="/login" replace />;
    }

    if (usuario.rol !== "adoptante") {
        return <Navigate to="/perfil" replace />;
    }

    function quitarFavorito(animalId: string) {
        setAnimales((anteriores) =>
            anteriores.filter((animal) => animal.id !== animalId)
        );
    }

    return (
        <section className="animales-page">
            <header className="animales-heading">
                <span className="animales-eyebrow">
                    Tus compañeros preferidos
                </span>

                <h1>Mis favoritos</h1>

                <p>
                    Encontrá todos los animales que guardaste
                    para conocerlos más adelante.
                </p>
            </header>

            <div className="animales-acciones">
                <Link
                    to="/animales"
                    className="btn btn-secondary"
                >
                    Explorar animales
                </Link>
            </div>

            {error && (
                <p role="alert" className="formulario-animal-error">
                    {error}
                </p>
            )}

            {cargando ? (
                <div className="animales-mensaje" role="status">
                    <p>Cargando favoritos...</p>
                </div>
            ) : animales.length === 0 ? (
                <div className="animales-mensaje">
                    <Heart size={48} color="#416B54" />

                    <h2>
                        {error
                            ? "No hay favoritos para mostrar"
                            : "Todavía no tenés favoritos"}
                    </h2>

                    <p>
                        Marcá con un corazón a los animales
                        que quieras guardar.
                    </p>

                    <Link
                        to="/animales"
                        className="btn btn-primary"
                    >
                        Ver animales
                    </Link>
                </div>
            ) : (
                <>
                    <div className="animales-resultados">
                        {animales.length}{" "}
                        {animales.length === 1
                            ? "animal guardado"
                            : "animales guardados"}
                    </div>

                    <div className="animales-grid">
                        {animales.map((animal) => (
                            <AnimalCard
                                key={animal.id}
                                animal={animal}
                                onCambioFavorito={(favorito) => {
                                    if (!favorito) {
                                        quitarFavorito(animal.id);
                                    }
                                }}
                            />
                        ))}
                    </div>
                </>
            )}
        </section>
    );
}