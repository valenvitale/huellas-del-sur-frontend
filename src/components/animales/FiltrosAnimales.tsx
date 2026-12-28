import type { FiltrosAnimalDTO } from "../../dtos/animal.dto";
import type { EstadoAnimal, TamanioAnimal } from "../../types/Animal";

interface FiltrosAnimalesProps {
    filtros: FiltrosAnimalDTO;
    actualizarFiltro: <K extends keyof FiltrosAnimalDTO>(
        campo: K, valor: FiltrosAnimalDTO[K]
    ) => void;
    limpiarFiltros: () => void;
}

export default function FiltrosAnimales({
    filtros, actualizarFiltro, limpiarFiltros
}: FiltrosAnimalesProps) {
    return (
        <div className="animales-filtros">
            <div className="animal-filtro">
                <label htmlFor="nombre">Buscar por nombre</label>

                <input
                    id="nombre"
                    type="search"
                    placeholder="Ej.: Luna"
                    value={filtros.nombre ?? ""}
                    onChange={(e) =>
                        actualizarFiltro("nombre", e.target.value)
                    }
                />
            </div>

            <div className="animal-filtro">
                <label htmlFor="especie">Especie</label>

                <select
                    id="especie"
                    value={filtros.especie ?? ""}
                    onChange={(e) =>
                        actualizarFiltro("especie", e.target.value)
                    }
                >
                    <option value="">Todas</option>
                    <option value="perro">Perros</option>
                    <option value="gato">Gatos</option>
                </select>
            </div>

            <div className="animal-filtro">
                <label htmlFor="tamanio">Tamaño</label>

                <select
                    id="tamanio"
                    value={filtros.tamanio ?? ""}
                    onChange={(e) =>
                        actualizarFiltro(
                            "tamanio",
                            (e.target.value || undefined) as
                                TamanioAnimal | undefined
                        )
                    }
                >
                    <option value="">Todos</option>
                    <option value="pequeno">Pequeño</option>
                    <option value="mediano">Mediano</option>
                    <option value="grande">Grande</option>
                </select>
            </div>

            <div className="animal-filtro">
                <label htmlFor="localidad">Localidad</label>

                <select
                    id="localidad"
                    value={filtros.localidad ?? ""}
                    onChange={(e) =>
                        actualizarFiltro("localidad", e.target.value)
                    }
                >
                    <option value="">Todas</option>
                    <option value="Bahía Blanca">Bahía Blanca</option>
                    <option value="Punta Alta">Punta Alta</option>
                    <option value="Ingeniero White">Ingeniero White</option>
                    <option value="General Daniel Cerri">
                        General Daniel Cerri
                    </option>
                    <option value="Cabildo">Cabildo</option>
                </select>
            </div>

            <div className="animal-filtro">
                <label htmlFor="estado">Estado de adopción</label>

                <select
                    id="estado"
                    value={filtros.estado ?? ""}
                    onChange={(e) =>
                        actualizarFiltro(
                            "estado",
                            (e.target.value || undefined) as
                                EstadoAnimal | undefined
                        )
                    }
                >
                    <option value="">Todos</option>
                    <option value="disponible">Disponible</option>
                    <option value="en_proceso">Reservado</option>
                    <option value="adoptado">Adoptado</option>
                </select>
            </div>

            <button
                type="button"
                className="btn btn-secondary"
                onClick={limpiarFiltros}
            >
                Restablecer filtros
            </button>
        </div>
    );
}
