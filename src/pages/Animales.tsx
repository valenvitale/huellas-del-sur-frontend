import FiltrosAnimales from "../components/animales/FiltrosAnimales";
import ListadoAnimales from "../components/animales/ListadoAnimales";
import { Link, useLocation, useSearchParams } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { Download, CirclePlus } from "lucide-react";
import { useAnimales } from "../hooks/useAnimales";
import { useExportarAnimalesPDF } from "../hooks/useExportarAnimalesPDF";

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
    const { exportando, errorExportacion, handleExportarPDF } =
        useExportarAnimalesPDF(filtros);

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

            <FiltrosAnimales
                filtros={filtros}
                actualizarFiltro={actualizarFiltro}
                limpiarFiltros={limpiarFiltros}
            />

            <ListadoAnimales
                animales={animales}
                total={total}
                totalPages={totalPages}
                pagina={pagina}
                cargando={cargando}
                error={error}
                limpiarFiltros={limpiarFiltros}
                cambiarPagina={cambiarPagina}
                reintentar={reintentar}
            />
        </section>
    );
}