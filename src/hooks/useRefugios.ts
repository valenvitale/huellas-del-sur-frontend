import { useEffect, useState } from "react";
import { obtenerRefugios } from "../services/refugiosService";
import type { Refugio } from "../types/Refugio";
import { usePaginacion } from "./usePaginacion";
import { obtenerMensajeError } from "../utils/obtenerMensajeError";

export function useRefugios() {
    const [refugios, setRefugios] = useState<Refugio[]>([]);
    const [busqueda, setBusqueda] = useState("");
    const [localidad, setLocalidad] = useState("");
    const [totalRefugios, setTotalRefugios] = useState(0);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const {
        pagina,
        totalPaginas,
        setTotalPaginas,
        reiniciarPagina,
        paginaAnterior: retrocederPagina,
        paginaSiguiente: avanzarPagina
    } = usePaginacion();

    useEffect(() => {
        let activo = true;

        obtenerRefugios({nombre: busqueda, localidad: localidad, page: pagina, limit: 2})
            .then((respuesta) => {
                if (!activo) return;

                setError(null);
                setRefugios(respuesta.data.refugios);
                setTotalPaginas(respuesta.data.pagination.totalPages);
                setTotalRefugios(respuesta.data.pagination.total);
            })
            .catch((error) => {
                if (!activo) return;

                setError(
                    obtenerMensajeError(error, "No se pudieron cargar los refugios.")
                );
                setRefugios([]);
                setTotalRefugios(0);
            })
            .finally(() => {
                if (!activo) return;

                setCargando(false);
            });

        return () => {
            activo = false;
        };
    }, [busqueda, localidad, pagina, setTotalPaginas]);

    const cambiarBusqueda = (valor: string) =>{
        if (valor === busqueda && pagina === 1) return;
        setCargando(true);
        setBusqueda(valor);
        reiniciarPagina();
    };

    const cambiarLocalidad = (valor: string) =>{
        if (valor === localidad && pagina === 1) return;
        setCargando(true);
        setLocalidad(valor)
        reiniciarPagina();
    };

    const paginaAnterior = () =>{
        if(pagina > 1){
            retrocederPagina();
            setCargando(true);
        }
    };

    const paginaSiguiente = () =>{
        if(pagina < totalPaginas){
            avanzarPagina();
            setCargando(true);
        }
    };

    return{
        refugios,
        busqueda,
        localidad,
        pagina,
        totalPaginas,
        totalRefugios,
        cargando,
        error,
        cambiarBusqueda,
        cambiarLocalidad,
        paginaAnterior,
        paginaSiguiente
    };
}