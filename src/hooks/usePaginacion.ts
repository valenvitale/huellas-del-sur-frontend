import { useState } from "react";

export function usePaginacion(){
    const [pagina, setPagina] = useState(1);
    const [totalPaginas, setTotalPaginas] = useState(1);
    const paginaAnterior = () => {
        if (pagina > 1) {
            setPagina(pagina - 1);
        }
    };
    const paginaSiguiente = () => {
        if (totalPaginas > pagina) {
            setPagina(pagina + 1);
        }
    };
    const reiniciarPagina = () => {
        setPagina(1);
    };

    return {
        pagina,
        totalPaginas,
        setTotalPaginas,
        paginaAnterior,
        paginaSiguiente,
        reiniciarPagina
    };
}