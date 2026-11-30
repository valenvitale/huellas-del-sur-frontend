import { useState } from "react";

interface ConfirmarEliminacionProps {
    nombre: string;
    onConfirmar: () => Promise<void>;
    onCancelar: () => void;
}

export default function ConfirmarEliminacion({
    nombre,
    onConfirmar,
    onCancelar
}: ConfirmarEliminacionProps) {
    const [eliminando, setEliminando] = useState(false);
    const [error, setError] = useState("");

    async function manejarEliminacion() {
        if (eliminando) return;

        setError("");
        setEliminando(true);

        try {
            await onConfirmar();
        } catch (error) {
            setError(
                error instanceof Error
                    ? error.message
                    : "No se pudo eliminar el animal."
            );
        } finally {
            setEliminando(false);
        }
    }

    return (
        <div className="eliminar-animal-overlay">
            <section
                className="eliminar-animal-modal"
                role="alertdialog"
                aria-modal="true"
                aria-labelledby="eliminar-animal-titulo"
                aria-describedby="eliminar-animal-descripcion"
            >
                <div className="eliminar-animal-icono">
                    !
                </div>

                <h2 id="eliminar-animal-titulo">
                    Eliminar a {nombre}
                </h2>

                <p id="eliminar-animal-descripcion">
                    ¿Estás seguro de que querés eliminar a {nombre}
                    del catálogo? Esta acción no se puede deshacer.
                </p>

                {error && (
                    <p className="formulario-animal-error" role="alert">
                        {error}
                    </p>
                )}

                <div className="eliminar-animal-acciones">
                    <button
                        type="button"
                        className="btn btn-secondary"
                        onClick={onCancelar}
                        disabled={eliminando}
                        autoFocus
                    >
                        Cancelar
                    </button>

                    <button
                        type="button"
                        className="btn btn-danger"
                        onClick={manejarEliminacion}
                        disabled={eliminando}
                    >
                        {eliminando ? "Eliminando..." : "Eliminar animal"}
                    </button>
                </div>
            </section>
        </div>
    );
}