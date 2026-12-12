import { useState, useEffect } from "react";
import type { RefugioInput } from "../types/Refugio";
import {
    obtenerRefugioPorId,
    crearRefugio,
    actualizarRefugio
} from "../services/refugiosService";
import { validarRefugio } from "../validation/validarRefugio";

const refugioInicial: RefugioInput = {
    nombre: "",
    direccion: "",
    localidad: "",
    telefono: "",
    email: "",
    descripcion: "",
    estado: "activo",
};

export function useFormularioRefugio(
    id: string | undefined,
    puedeGestionar: boolean
) {
    const [refugio, setRefugio] = useState<RefugioInput>({
        ...refugioInicial
    });

    const [cargando, setCargando] = useState(Boolean(id));
    const [guardando, setGuardando] = useState(false);
    const [error, setError] = useState("");
    const [errorCarga, setErrorCarga] = useState("");

    useEffect(() => {
        if (!puedeGestionar) return;

        let activo = true;

        async function cargarRefugio() {
            setError("");
            setErrorCarga("");

            if (!id) {
                setRefugio({ ...refugioInicial });
                setCargando(false);
                return;
            }

            setCargando(true);

            try {
                const respuesta = await obtenerRefugioPorId(id);

                if (activo) {
                    const datos = respuesta.data.refugio;

                    setRefugio({
                        nombre: datos.nombre,
                        direccion: datos.direccion,
                        localidad: datos.localidad,
                        telefono: datos.telefono,
                        email: datos.email || "",
                        descripcion: datos.descripcion,
                        estado: datos.estado,
                    });
                }
            } catch (error) {
                if (!activo) return;

                if (error instanceof Error) {
                    setErrorCarga(error.message);
                } else {
                    setErrorCarga("Error al cargar el refugio.");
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
    }, [id, puedeGestionar]);

    function handleChange<K extends keyof RefugioInput>(
        campo: K,
        valor: RefugioInput[K]
    ) {
        setRefugio((anterior) => ({
            ...anterior,
            [campo]: valor,
        }));
    }

    async function guardar() {
        if (!puedeGestionar) {
            setError("No tenés permisos para gestionar este refugio.");
            return;
        }

        if (guardando || cargando || errorCarga) return;

        setError("");

        const mensajeValidacion = validarRefugio(refugio);

        if (mensajeValidacion) {
            setError(mensajeValidacion);
            return;
        }

        const datos: RefugioInput = {
            nombre: refugio.nombre.trim(),
            direccion: refugio.direccion.trim(),
            localidad: refugio.localidad.trim(),
            telefono: refugio.telefono.trim(),
            descripcion: refugio.descripcion.trim(),
            estado: refugio.estado,
            email: refugio.email?.trim() || "",
        };

        setGuardando(true);

        try {
            const respuesta = id
                ? await actualizarRefugio(id, datos)
                : await crearRefugio(datos);

            return respuesta;
        } catch (error) {
            if (error instanceof Error) {
                setError(error.message);
            } else {
                setError("No se pudo guardar el refugio.");
            }
        } finally {
            setGuardando(false);
        }
    }

    return {
        refugio,
        cargando,
        guardando,
        error,
        errorCarga,
        handleChange,
        guardar
    };
}