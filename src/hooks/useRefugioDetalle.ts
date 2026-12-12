import { useState, useEffect } from "react";
import type { Refugio } from "../types/Refugio";
import {
    obtenerRefugioPorId,
    eliminarRefugio
} from "../services/refugiosService";

export function useRefugioDetalle(id?: string) {
    const [refugio, setRefugio] = useState<Refugio | null>(null);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");
    const [eliminando, setEliminando] = useState(false);
    
    useEffect(() => {
        let activo = true;

        async function cargarRefugio() {
            setCargando(true);
            setError("");

            if (!id) {
                setError("El ID de refugio es inválido.");
                setCargando(false);
                return;
            }

            try {
                const respuesta = await obtenerRefugioPorId(id);

                if (activo) {
                    setRefugio(respuesta.data.refugio);
                }
            } catch (error) {
                if (!activo) return;

                if (error instanceof Error) {
                    setError(error.message);
                } else {
                    setError("Error al obtener el refugio.");
                }
            } finally {
                if (activo) {
                    setCargando(false);
                }
            }
        }

        cargarRefugio();

        return () => {
            activo = false;
        };
    }, [id]);

    async function eliminar() {
        if (!id) {
            throw new Error("El ID de refugio es inválido.");
        }

        setEliminando(true);

        try {
            const respuesta = await eliminarRefugio(id);
            return respuesta;
        } finally {
            setEliminando(false);
        }
    }

    return{
        refugio,
        cargando,
        error,
        eliminando,
        eliminar
    };
}