import { useState } from "react";
import { obtenerRefugios } from "../services/refugiosService";
import { generarRefugiosPDF } from "../utils/refugiosPdf";
import { obtenerMensajeError } from "../utils/obtenerMensajeError";

export function useExportarRefugiosPDF(
    busqueda: string,
    localidad: string,
    totalRefugios: number,
    puedeExportar: boolean
) {
    const [exportando, setExportando] = useState(false);

    const handleExportarPDF = async () => {
        if (!puedeExportar || exportando || totalRefugios === 0) return;

        setExportando(true);

        try {
            const respuesta = await obtenerRefugios({
                nombre: busqueda,
                localidad: localidad,
                page: 1,
                limit: totalRefugios
            });
            generarRefugiosPDF(respuesta.data.refugios);
        } catch(error) {
            alert(
                obtenerMensajeError(error, "No se pudo generar el reporte PDF.")
            );
        } finally {
            setExportando(false);
        }
    };
    
    return {
        exportando,
        handleExportarPDF
    };
}