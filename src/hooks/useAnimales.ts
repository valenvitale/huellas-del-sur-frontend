import { useEffect, useState } from "react";
import { obtenerAnimales } from "../services/animalesService";
import type { AnimalCatalogo } from "../types/Animal";
import type { FiltrosAnimalDTO } from "../dtos/animal.dto";

const LIMITE = 6;

const filtrosIniciales: FiltrosAnimalDTO = {
    nombre: "",
    especie: "",
    localidad: "",
    estado: undefined,
    page: 1,
    limit: LIMITE
};

export function useAnimales(nombreInicial = "", especieInicial = "") {
    const [animales, setAnimales] = useState<AnimalCatalogo[]>([]);
    const [filtros, setFiltros] = useState<FiltrosAnimalDTO>(() => ({
        ...filtrosIniciales,
        nombre: nombreInicial,
        especie: especieInicial
    }));
    const [total, setTotal] = useState(0);
    const [totalPages, setTotalPages] = useState(0);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");

    const pagina = filtros.page ?? 1;

    useEffect(() => {
        let activo = true;

        obtenerAnimales(filtros)
            .then((respuesta) => {
                if (!activo) return;

                setAnimales(respuesta.data.animales);
                setTotal(respuesta.data.pagination.total);
                setTotalPages(respuesta.data.pagination.totalPages);
            })
            .catch(() => {
                if (!activo) return;

                setError("No pudimos cargar los animales. Intentá nuevamente.");
            })
            .finally(() => {
                if (activo) {
                    setCargando(false);
                }
            });

        return () => {
            activo = false;
        };
    }, [filtros]);

    function actualizarFiltro<K extends keyof FiltrosAnimalDTO>(
        campo: K,
        valor: FiltrosAnimalDTO[K]
    ) {
        setCargando(true);
        setError("");

        setFiltros((anteriores) => ({
            ...anteriores,
            [campo]: valor,
            page: 1
        }));
    }

    function limpiarFiltros() {
        setCargando(true);
        setError("");
        setFiltros({ ...filtrosIniciales });
    }

    function cambiarPagina(nuevaPagina: number) {
        if (nuevaPagina < 1 || nuevaPagina > totalPages) return;

        setCargando(true);
        setError("");

        setFiltros((anteriores) => ({
            ...anteriores,
            page: nuevaPagina
        }));
    }

    function reintentar() {
        setCargando(true);
        setError("");
        setFiltros((anteriores) => ({ ...anteriores }));
    }

    return {
        animales,
        filtros,
        total,
        totalPages,
        cargando,
        error,
        pagina,
        actualizarFiltro,
        limpiarFiltros,
        cambiarPagina,
        reintentar
    };
}