import { useState } from "react";
import { Heart } from "lucide-react";
import { useAuth } from "../../hooks/useAuth";
import {
    esFavorito,
    alternarFavorito
} from "../../services/favoritosService";
import "../../styles/BotonFavorito.css";

interface BotonFavoritoProps {
    animalId: string;
    animalNombre: string;
    onCambio?: (favorito: boolean) => void;
}

export default function BotonFavorito({
    animalId,
    animalNombre,
    onCambio
}: BotonFavoritoProps) {
    const { usuario } = useAuth();

    const [favorito, setFavorito] = useState(() =>
        usuario?.rol === "adoptante"
            ? esFavorito(usuario.id, animalId)
            : false
    );

    if (!usuario || usuario.rol !== "adoptante") {
        return null;
    }

    function handleFavorito() {
        if (!usuario || usuario.rol !== "adoptante") {
            return;
        }

        const nuevoEstado = alternarFavorito(
            usuario.id,
            animalId
        );

        setFavorito(nuevoEstado);
        onCambio?.(nuevoEstado);
    }

    const etiqueta = favorito
        ? `Quitar a ${animalNombre} de favoritos`
        : `Agregar a ${animalNombre} a favoritos`;

    return (
        <button
            type="button"
            className={`boton-favorito ${
                favorito ? "boton-favorito-activo" : ""
            }`}
            onClick={handleFavorito}
            aria-label={etiqueta}
            aria-pressed={favorito}
            title={etiqueta}
        >
            <Heart
                size={22}
                fill={favorito ? "currentColor" : "none"}
                aria-hidden="true"
            />
        </button>
    );
}