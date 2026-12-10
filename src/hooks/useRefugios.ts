import { useEffect, useState } from "react";
import { obtenerRefugios } from "../services/refugiosService";
import type { Refugio } from "../types/Refugio";

export function useRefugios() {
    const [refugios, setRefugios] = useState<Refugio[]>([]);
    const [busqueda, setBusqueda] = useState("");
    const [localidad, setLocalidad] = useState("");
    const [pagina, setPagina] = useState(1);
    const [totalPaginas, setTotalPaginas] = useState(1);
    const [totalRefugios, setTotalRefugios] = useState(0);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        let activo = true;

        obtenerRefugios(busqueda, localidad, pagina, 2)
            .then((respuesta) => {
                if (!activo) return;

                setError(null);
                setRefugios(respuesta.data.refugios);
                setTotalPaginas(respuesta.data.pagination.totalPages);
                setTotalRefugios(respuesta.data.pagination.total);
            })
            .catch(() => {
                if (!activo) return;

                setError("No se pudieron cargar los refugios.");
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
    }, [busqueda, localidad, pagina]);

    const cambiarBusqueda = (valor: string) =>{
        if (valor === busqueda && pagina === 1) return;
        setCargando(true);
        setBusqueda(valor);
        setPagina(1);
    };

    const cambiarLocalidad = (valor: string) =>{
        if (valor === localidad && pagina === 1) return;
        setCargando(true);
        setLocalidad(valor)
        setPagina(1);
    };

    const paginaAnterior = () =>{
        if(pagina > 1){
            setPagina(pagina - 1);
            setCargando(true);
        }
    };

    const paginaSiguiente = () =>{
        if(pagina < totalPaginas){
            setPagina(pagina + 1)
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