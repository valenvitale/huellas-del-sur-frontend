import { jsPDF } from "jspdf";
import autoTable from "jspdf-autotable";
import logoBlanco from "../assets/logo_blanco.png";
import type { Refugio } from "../types/Refugio";

export function generarRefugiosPDF(refugios: Refugio[]) {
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
    doc.text(`Total de refugios: ${refugios.length}`, 14, 43);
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
        body: refugios.map((refugio)=>[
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
}