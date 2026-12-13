import { useNavigate } from "react-router-dom";
import Button from "../components/ui/Button";
import "../styles/Refugios.css";
import { Download, CirclePlus } from "lucide-react";
import { useAuth } from "../hooks/useAuth";
import { useRefugios } from "../hooks/useRefugios";
import FiltrosRefugios from "../components/refugios/FiltrosRefugios";
import ListadoRefugios from "../components/refugios/ListadoRefugios";
import PaginacionRefugios from "../components/refugios/PaginacionRefugios";
import { useExportarRefugiosPDF } from "../hooks/useExportarRefugiosPDF";

export default function Refugios() {
    const { usuario } = useAuth();

    const {
        refugios,
        busqueda,
        localidad,
        pagina,
        totalPaginas,
        totalRefugios,
        cargando,
        error,
        cambiarBusqueda,
        cambiarLocalidad,
        paginaAnterior,
        paginaSiguiente
    } = useRefugios();

    const puedeRegistrar =
        usuario?.rol === "administrador";

    const puedeExportar =
        usuario?.rol === "administrador" ||
        (usuario?.rol === "refugio" && Boolean(usuario.refugioId));

    const {
        exportando,
        handleExportarPDF
    } = useExportarRefugiosPDF(
        busqueda,
        localidad,
        totalRefugios,
        puedeExportar
    );

    const navigate = useNavigate();

    return (
        <section>
            <div className="refugios-header">
                <div>
                    <h1>Refugios</h1>
                    <p>Conocé los refugios de nuestra comunidad.</p>
                </div>
                <div className="refugios-acciones">
                    {puedeExportar && (
                        <Button
                            disabled={cargando || error !== null || totalRefugios === 0 || exportando}
                            onClick={handleExportarPDF}
                        >
                            <Download size={18} />
                            {exportando ? "Exportando..." : "Exportar PDF"}
                        </Button>
                    )}

                    {puedeRegistrar && (
                        <Button onClick={() => navigate("/refugios/nuevo")}>
                            <CirclePlus size={18} />
                            Nuevo refugio
                        </Button>
                    )}
                </div>
            </div>

            <FiltrosRefugios
                busqueda={busqueda}
                localidad={localidad}
                cambiarBusqueda={cambiarBusqueda}
                cambiarLocalidad={cambiarLocalidad}
            />

            <ListadoRefugios
                refugios={refugios}
                cargando={cargando}
                error={error}
                totalRefugios={totalRefugios}
                onVerDetalle={(id) => navigate(`/refugios/${id}`)}
            />

           {!cargando && !error && totalRefugios > 0 && (
                <PaginacionRefugios
                    pagina={pagina}
                    totalPaginas={totalPaginas}
                    paginaAnterior={paginaAnterior}
                    paginaSiguiente={paginaSiguiente}
                />
            )}
        </section>
    );
}