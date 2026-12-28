import { useState } from "react";
import type { FiltrosAnimalDTO } from "../dtos/animal.dto";
import type { AnimalCatalogo } from "../types/Animal";
import { obtenerAnimales } from "../services/animalesService";
import { generarAnimalesPDF } from "../utils/animalesPdf";

export function useExportarAnimalesPDF(filtros: FiltrosAnimalDTO) {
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

    return { exportando, errorExportacion, handleExportarPDF };
}
