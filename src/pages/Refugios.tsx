import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { obtenerRefugios } from "../services/refugiosService";
import type { Refugio } from "../types/Refugio";
import Card from "../components/ui/Card";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";
import "../styles/Refugios.css";
import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";
import logoBlanco from "../assets/logo_blanco.png";
import { Download, CirclePlus } from "lucide-react";
import { useAuth } from "../hooks/useAuth";

export default function Refugios() {
    const { usuario } = useAuth();

    const puedeRegistrar =
        usuario?.rol === "administrador";

    const puedeExportar =
        usuario?.rol === "administrador" ||
        (usuario?.rol === "refugio" && Boolean(usuario.refugioId));

    const [refugios, setRefugios] = useState<Refugio[]>([]);
    const [busqueda, setBusqueda] = useState("");
    const [localidad, setLocalidad] = useState("");
    const [pagina, setPagina] = useState(1);
    const [totalPaginas, setTotalPaginas] = useState(1);
    const [totalRefugios, setTotalRefugios] = useState(0);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const navigate = useNavigate();

    useEffect(() => {
        let activo = true;

        obtenerRefugios(busqueda, localidad, pagina, 2)
            .then((respuesta) => {
                if (!activo) return;

                setError(null);
                setRefugios(respuesta.data.refugios);
                setTotalPaginas(respuesta.data.pagination.totalPages);
                setTotalRefugios(respuesta.data.pagination.total);
            })
            .catch(() => {
                if (!activo) return;

                setError("No se pudieron cargar los refugios.");
                setRefugios([]);
                setTotalRefugios(0);
            })
            .finally(() => {
                if (!activo) return;

                setCargando(false);
            });

        return () => {
            activo = false;
        };
    }, [busqueda, localidad, pagina]);

    const handleExportarPDF = async () =>{
        if (!puedeExportar) return;

        try{
            const respuesta = await obtenerRefugios(busqueda, localidad, 1, totalRefugios)
            const refugiosExportar = respuesta.data.refugios
            
            const doc = new jsPDF({
                orientation: "landscape",
                unit: "mm",
                format: "a4",
            });
            doc.setFillColor("#416b54");
            doc.rect(0, 0, 297, 35, "F");
            doc.addImage(logoBlanco, "PNG", 5, 2, 45, 30);
            doc.setTextColor("#ffffff");
            doc.setFont("helvetica", "bold");
            doc.setFontSize(20);
            doc.text("Huellas del Sur - Reporte de refugios", 45, 17);
            const fecha = new Date().toLocaleDateString("es-AR")
            doc.setFontSize(11);
            doc.text(`Fecha de generación: ${fecha}`, 45, 27);
            doc.setTextColor("#26382f");
            doc.setFontSize(11);
            doc.setFont("helvetica", "bold");
            doc.text(`Total de refugios: ${refugiosExportar.length}`, 14, 43);
            autoTable(doc, {
                startY: 50,
                margin: {
                    bottom: 20
                },
                headStyles: {
                    fillColor: "#416b54",
                    textColor: "#ffffff",
                    fontStyle: "bold"
                },
                alternateRowStyles: {
                    fillColor: "#e8f1e8"
                },
                styles: {
                    textColor: "#26382f",
                    fontSize: 10,
                    cellPadding: 3
                },
                head: [["Nombre", "Dirección", "Localidad", "Teléfono", "Email", "Estado"]],
                body: refugiosExportar.map((refugio)=>[
                    refugio.nombre,
                    refugio.direccion,
                    refugio.localidad,
                    refugio.telefono,
                    refugio.email ?? "Sin email",
                    refugio.estado === "activo" ? "Activo" : "Inactivo"
                ])
            });

            const totalPaginasPDF = doc.getNumberOfPages();
            for (let i = 1; i <= totalPaginasPDF; i++) {
                doc.setPage(i);
                doc.setFillColor("#26382f");
                doc.rect(0, 195, 297, 15, "F");
                doc.setTextColor("#ffffff");
                doc.setFontSize(10);
                doc.setFont("helvetica", "normal");
                doc.text("Huellas del Sur - Adopción responsable", 14, 204);
                doc.text(`Página ${i} de ${totalPaginasPDF}`, 283, 204, {
                    align: "right"
                });
            }

            doc.save("refugios.pdf");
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
                    onChange={(e) => {
                        setCargando(true);
                        setBusqueda(e.target.value);
                        setPagina(1);
                    }}
                />

                <Input
                    label="Localidad"
                    placeholder="Ej.: Bahía Blanca"
                    value={localidad}
                    onChange={(e) => {
                        setCargando(true);
                        setLocalidad(e.target.value);
                        setPagina(1);
                    }}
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
                        onClick={() => {
                            setCargando(true);
                            setPagina(pagina - 1);
                        }}
                        disabled={pagina === 1}
                    >
                        ← Anterior
                    </Button>

                    <span className="pagination-info">
                        Página {pagina} de {totalPaginas}
                    </span>

                    <Button
                        onClick={() => {
                            setCargando(true);
                            setPagina(pagina + 1);
                        }}
                        disabled={pagina >= totalPaginas}
                    >
                        Siguiente →
                    </Button>
                </div>
            )}
        </section>
    );
}