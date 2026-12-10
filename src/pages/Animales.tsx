import { useState } from "react";
import AnimalCard from "../components/animales/AnimalCard";
import { obtenerAnimales } from "../services/animalesService";
import { Link, useLocation, useSearchParams } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { Download, CirclePlus } from "lucide-react";
import { useAnimales } from "../hooks/useAnimales";
import { generarAnimalesPDF } from "../utils/animalesPdf";

import type {
    AnimalCatalogo,
    EstadoAnimal,
    TamanioAnimal
} from "../types/Animal";

import "../styles/Animales.css";

export default function Animales() {
    const { usuario } = useAuth();
    const location = useLocation();
    const [searchParams] = useSearchParams();

    const {
        animales,
        filtros,
        total,
        totalPages,
        cargando,
        error,
        pagina,
        actualizarFiltro,
        limpiarFiltros,
        cambiarPagina,
        reintentar
    } = useAnimales(
        searchParams.get("nombre") ?? "",
        searchParams.get("especie") ?? ""
    );

    const mensaje = location.state?.mensaje as string | undefined;
    const puedeRegistrar =
        usuario?.rol === "administrador" ||
        (usuario?.rol === "refugio" && Boolean(usuario.refugioId));
    const puedeExportar =
        puedeRegistrar || usuario?.rol === "adoptante";
    const [exportando, setExportando] = useState(false);
    const [errorExportacion, setErrorExportacion] = useState("");

    async function handleExportarPDF() {
        setExportando(true);
        setErrorExportacion("");

        try {
            const animalesExportar: AnimalCatalogo[] = [];
            let paginaExportacion = 1;
            let totalPaginasExportacion = 1;

            do {
                const respuesta = await obtenerAnimales({
                    ...filtros,
                    page: paginaExportacion,
                    limit: 100
                });

                animalesExportar.push(...respuesta.data.animales);

                totalPaginasExportacion =
                    respuesta.data.pagination.totalPages;

                paginaExportacion++;
            } while (paginaExportacion <= totalPaginasExportacion);

            if (animalesExportar.length === 0) {
                throw new Error("No hay animales para exportar.");
            }

            generarAnimalesPDF(animalesExportar);

        } catch (error) {
            setErrorExportacion(
                error instanceof Error
                    ? error.message
                    : "No se pudo generar el reporte PDF."
            );
        } finally {
            setExportando(false);
        }
    }

    return (
        <section className="animales-page">
            <header className="animales-heading">
                <span className="animales-eyebrow">
                    Encontrá a tu próximo compañero
                </span>

                <h1>Huellas que buscan un hogar</h1>

                <p>
                    Conocé a los animales de Bahía Blanca y la región
                    que están esperando una nueva oportunidad.
                </p>
            </header>

            <div className="animales-acciones">
                {puedeExportar && (
                    <button
                        type="button"
                        className="btn btn-primary"
                        disabled={
                            cargando ||
                            Boolean(error) ||
                            total === 0 ||
                            exportando
                        }
                        onClick={handleExportarPDF}
                    >
                        <Download size={18} />

                        {exportando
                            ? "Generando PDF..."
                            : "Exportar PDF"}
                    </button>
                )}

                {puedeRegistrar && (
                    <Link
                        to="/animales/nuevo"
                        className="btn btn-primary"
                    >
                        <CirclePlus size={18} />
                        Registrar animal
                    </Link>
                )}
            </div>
            
            {errorExportacion && (
                <p className="formulario-animal-error" role="alert">
                    {errorExportacion}
                </p>
            )}

            {mensaje && (
                <p className="formulario-animal-exito" role="status">
                    {mensaje}
                </p>
            )}

            <div className="animales-filtros">
                <div className="animal-filtro">
                    <label htmlFor="nombre">Buscar por nombre</label>

                    <input
                        id="nombre"
                        type="search"
                        placeholder="Ej.: Luna"
                        value={filtros.nombre ?? ""}
                        onChange={(e) =>
                            actualizarFiltro("nombre", e.target.value)
                        }
                    />
                </div>

                <div className="animal-filtro">
                    <label htmlFor="especie">Especie</label>

                    <select
                        id="especie"
                        value={filtros.especie ?? ""}
                        onChange={(e) =>
                            actualizarFiltro("especie", e.target.value)
                        }
                    >
                        <option value="">Todas</option>
                        <option value="perro">Perros</option>
                        <option value="gato">Gatos</option>
                    </select>
                </div>

                <div className="animal-filtro">
                    <label htmlFor="tamanio">Tamaño</label>

                    <select
                        id="tamanio"
                        value={filtros.tamanio ?? ""}
                        onChange={(e) =>
                            actualizarFiltro(
                                "tamanio",
                                (e.target.value || undefined) as
                                    TamanioAnimal | undefined
                            )
                        }
                    >
                        <option value="">Todos</option>
                        <option value="pequeno">Pequeño</option>
                        <option value="mediano">Mediano</option>
                        <option value="grande">Grande</option>
                    </select>
                </div>

                <div className="animal-filtro">
                    <label htmlFor="localidad">Localidad</label>

                    <select
                        id="localidad"
                        value={filtros.localidad ?? ""}
                        onChange={(e) =>
                            actualizarFiltro("localidad", e.target.value)
                        }
                    >
                        <option value="">Todas</option>
                        <option value="Bahía Blanca">Bahía Blanca</option>
                        <option value="Punta Alta">Punta Alta</option>
                        <option value="Ingeniero White">Ingeniero White</option>
                        <option value="General Daniel Cerri">
                            General Daniel Cerri
                        </option>
                        <option value="Cabildo">Cabildo</option>
                    </select>
                </div>

                <div className="animal-filtro">
                    <label htmlFor="estado">Estado de adopción</label>

                    <select
                        id="estado"
                        value={filtros.estado ?? ""}
                        onChange={(e) =>
                            actualizarFiltro(
                                "estado",
                                (e.target.value || undefined) as
                                    EstadoAnimal | undefined
                            )
                        }
                    >
                        <option value="">Todos</option>
                        <option value="disponible">Disponible</option>
                        <option value="en_proceso">Reservado</option>
                        <option value="adoptado">Adoptado</option>
                    </select>
                </div>

                <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={limpiarFiltros}
                >
                    Restablecer filtros
                </button>
            </div>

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
        </section>
    );
}