import type { Refugio } from "../../types/Refugio";
import Card from "../ui/Card";
import Button from "../ui/Button";

interface RefugioCardProps{
    refugio: Refugio;
    onVerDetalle: (id: string) => void;
}

export default function RefugioCard({
    refugio,
    onVerDetalle
}: RefugioCardProps){
    return(
        <Card>
            <h2>{refugio.nombre}</h2>

            <p>Localidad: {refugio.localidad}</p>

            <span className={`estado-${refugio.estado}`}>
                {refugio.estado === "activo" ? "Activo" : "Inactivo"}
            </span>

            <p>{refugio.descripcion}</p>

            <Button onClick={() => onVerDetalle(refugio.id)}>
                Ver detalle →
            </Button>
        </Card>
    );
}