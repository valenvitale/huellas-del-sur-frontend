import Button from "../ui/Button";

interface PaginacionRefugiosProps {
    pagina: number;
    totalPaginas: number;
    paginaAnterior: () => void;
    paginaSiguiente: () => void;
}

export default function PaginacionRefugios({
    pagina,
    totalPaginas,
    paginaAnterior,
    paginaSiguiente
}: PaginacionRefugiosProps) {
    return (
        <div className="refugios-pagination">
            <Button
                onClick={paginaAnterior}
                disabled={pagina === 1}
            >
                ← Anterior
            </Button>

            <span className="pagination-info">
                Página {pagina} de {totalPaginas}
            </span>

            <Button
                onClick={paginaSiguiente}
                disabled={pagina >= totalPaginas}
            >
                Siguiente →
            </Button>
        </div>
    );
}