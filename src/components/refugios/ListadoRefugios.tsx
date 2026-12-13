import type { Refugio } from "../../types/Refugio";
import RefugioCard from "./RefugioCard";

interface ListadoRefugiosProps {
    refugios: Refugio[];
    cargando: boolean;
    error: string | null;
    totalRefugios: number;
    onVerDetalle: (id: string) => void;
}

export default function ListadoRefugios({
    refugios,
    cargando,
    error,
    totalRefugios,
    onVerDetalle
}: ListadoRefugiosProps) {
    return (
        <>
            <p>Total de refugios encontrados: {totalRefugios}</p>

            {cargando && <p>Cargando refugios...</p>}

            {!cargando && error && (
                <p role="alert">{error}</p>
            )}

            {!cargando && !error && refugios.length === 0 && (
                <p>
                    No se encontraron refugios con los filtros seleccionados.
                </p>
            )}

            <div className="refugios-grid">
                {!cargando && !error && refugios.map((refugio) => (
                    <RefugioCard
                        key={refugio.id}
                        refugio={refugio}
                        onVerDetalle={onVerDetalle}
                    />
                ))}
            </div>
        </>
    );
}