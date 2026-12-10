import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";
import logoBlanco from "../assets/logo_blanco.png";

import type {
    AnimalCatalogo,
    EstadoAnimal,
    TamanioAnimal
} from "../types/Animal";

export function generarAnimalesPDF(animales: AnimalCatalogo[]) {
    const estados: Record<EstadoAnimal, string> = {
        disponible: "Disponible",
        en_proceso: "Reservado",
        adoptado: "Adoptado"
    };

    const tamanios: Record<TamanioAnimal, string> = {
        pequeno: "Pequeño",
        mediano: "Mediano",
        grande: "Grande"
    };

    const doc = new jsPDF({
        orientation: "landscape",
        unit: "mm",
        format: "a4"
    });

    // Encabezado del reporte
    doc.setFillColor("#416b54");
    doc.rect(0, 0, 297, 35, "F");

    doc.addImage(logoBlanco, "PNG", 5, 2, 45, 30);

    doc.setTextColor("#ffffff");
    doc.setFont("helvetica", "bold");
    doc.setFontSize(20);
    doc.text("Huellas del Sur - Reporte de animales", 45, 17);

    const fecha = new Date().toLocaleDateString("es-AR");

    doc.setFontSize(11);
    doc.text(`Fecha de generación: ${fecha}`, 45, 27);

    // Cantidad de animales exportados
    doc.setTextColor("#26382f");
    doc.setFontSize(11);
    doc.setFont("helvetica", "bold");

    doc.text(
        `Total de animales: ${animales.length}`,
        14,
        43
    );

    // Tabla de animales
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
        head: [[
            "Nombre",
            "Especie",
            "Raza",
            "Edad",
            "Sexo",
            "Tamaño",
            "Estado",
            "Refugio",
            "Localidad"
        ]],
        body: animales.map((animal) => [
            animal.nombre,
            animal.especie.charAt(0).toUpperCase() +
                animal.especie.slice(1),
            animal.raza || "Sin especificar",
            `${animal.edad} ${animal.edad === 1 ? "año" : "años"}`,
            animal.sexo === "macho" ? "Macho" : "Hembra",
            tamanios[animal.tamanio],
            estados[animal.estado],
            animal.refugio?.nombre ?? "Sin refugio",
            animal.refugio?.localidad ?? "Sin localidad"
        ])
    });

    // Pie de página
    const totalPaginasPDF = doc.getNumberOfPages();

    for (let i = 1; i <= totalPaginasPDF; i++) {
        doc.setPage(i);

        doc.setFillColor("#26382f");
        doc.rect(0, 195, 297, 15, "F");

        doc.setTextColor("#ffffff");
        doc.setFontSize(10);
        doc.setFont("helvetica", "normal");

        doc.text(
            "Huellas del Sur - Adopción responsable",
            14,
            204
        );

        doc.text(
            `Página ${i} de ${totalPaginasPDF}`,
            283,
            204,
            { align: "right" }
        );
    }

    // Descargar el archivo
    doc.save("animales.pdf");
}