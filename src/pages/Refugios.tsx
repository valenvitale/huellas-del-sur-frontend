import { useNavigate } from "react-router-dom";
import { obtenerRefugios } from "../services/refugiosService";
import Card from "../components/ui/Card";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";
import "../styles/Refugios.css";
import { Download, CirclePlus } from "lucide-react";
import { useAuth } from "../hooks/useAuth";
import { useRefugios } from "../hooks/useRefugios";
import { generarRefugiosPDF } from "../utils/refugiosPdf";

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

    const navigate = useNavigate();

    const handleExportarPDF = async () =>{
        if (!puedeExportar) return;

        try{
            const respuesta = await obtenerRefugios(busqueda, localidad, 1, totalRefugios)
            const refugiosExportar = respuesta.data.refugios
            generarRefugiosPDF(refugiosExportar);
        }catch{
            alert("No se pudo generar el reporte PDF.")
        }
    };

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
                            disabled={cargando || error !== null || totalRefugios === 0}
                            onClick={handleExportarPDF}
                        >
                            <Download size={18} />
                            Exportar PDF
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

            <div className="refugios-filtros">
                <Input
                    label="Buscar por nombre"
                    placeholder="Ingresá el nombre del refugio"
                    value={busqueda}
                    onChange={(e) => cambiarBusqueda(e.target.value)}
                />

                <Input
                    label="Localidad"
                    placeholder="Ej.: Bahía Blanca"
                    value={localidad}
                    onChange={(e) => cambiarLocalidad(e.target.value)}
                />
            </div>

            <p>Total de refugios encontrados: {totalRefugios}</p>

            {cargando && <p>Cargando refugios...</p>}

            {!cargando && error && (
                <p role="alert">{error}</p>
            )}

            {!cargando && !error && refugios.length === 0 && (
                <p>No se encontraron refugios con los filtros seleccionados.</p>
            )}

            <div className="refugios-grid">
                {!cargando && !error && refugios.map((refugio) => (
                    <Card key={refugio.id}>
                        <h2>{refugio.nombre}</h2>

                        <p>Localidad: {refugio.localidad}</p>

                        <span className={`estado-${refugio.estado}`}>
                            {refugio.estado === "activo" ? "Activo" : "Inactivo"}
                        </span>

                        <p>{refugio.descripcion}</p>

                        <Button
                            onClick={() => navigate(`/refugios/${refugio.id}`)}
                        >
                            Ver detalles →
                        </Button>
                    </Card>
                ))}
            </div>

            {!cargando && !error && totalRefugios > 0 && (
                <div className="refugios-pagination">
                    <Button
                        onClick={paginaAnterior}
                        disabled={pagina === 1}
                    >
                        ← Anterior
                    </Button>

                    <span className="pagination-info">
                        Página {pagina} de {totalPaginas}
                    </span>

                    <Button
                        onClick={paginaSiguiente}
                        disabled={pagina >= totalPaginas}
                    >
                        Siguiente →
                    </Button>
                </div>
            )}
        </section>
    );
}