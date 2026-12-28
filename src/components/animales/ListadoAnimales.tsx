import type { AnimalCatalogo } from "../../types/Animal";
import AnimalCard from "./AnimalCard";

interface ListadoAnimalesProps {
    animales: AnimalCatalogo[];
    total: number;
    totalPages: number;
    pagina: number;
    cargando: boolean;
    error: string;
    limpiarFiltros: () => void;
    cambiarPagina: (pagina: number) => void;
    reintentar: () => void;
}

export default function ListadoAnimales({
    animales, total, totalPages, pagina, cargando, error,
    limpiarFiltros, cambiarPagina, reintentar
}: ListadoAnimalesProps) {
    return (
        <>
            {!cargando && !error && (
                <div className="animales-resultados" aria-live="polite">
                    <p>
                        {total} {total === 1
                            ? "animal encontrado"
                            : "animales encontrados"}
                    </p>
                </div>
            )}

            {cargando ? (
                <div className="animales-mensaje" role="status">
                    <p>Cargando animales...</p>
                </div>
            ) : error ? (
                <div className="animales-mensaje" role="alert">
                    <h2>Ocurrió un problema</h2>
                    <p>{error}</p>

                    <button
                        type="button"
                        className="btn btn-primary"
                        onClick={reintentar}
                    >
                        Reintentar
                    </button>
                </div>
            ) : animales.length === 0 ? (
                <div className="animales-mensaje">
                    <h2>No encontramos animales</h2>

                    <p>
                        Probá modificando los filtros para encontrar
                        otros compañeros.
                    </p>

                    <button
                        type="button"
                        className="btn btn-secondary"
                        onClick={limpiarFiltros}
                    >
                        Restablecer filtros
                    </button>
                </div>
            ) : (
                <>
                    <div className="animales-grid">
                        {animales.map((animal) => (
                            <AnimalCard
                                key={animal.id}
                                animal={animal}
                            />
                        ))}
                    </div>

                    {totalPages > 1 && (
                        <nav
                            className="animales-paginacion"
                            aria-label="Paginación de animales"
                        >
                            <button
                                type="button"
                                className="btn btn-secondary"
                                disabled={pagina === 1}
                                onClick={() => cambiarPagina(pagina - 1)}
                            >
                                Anterior
                            </button>

                            <span>
                                Página {pagina} de {totalPages}
                            </span>

                            <button
                                type="button"
                                className="btn btn-secondary"
                                disabled={pagina === totalPages}
                                onClick={() => cambiarPagina(pagina + 1)}
                            >
                                Siguiente
                            </button>
                        </nav>
                    )}
                </>
            )}
        </>
    );
}
