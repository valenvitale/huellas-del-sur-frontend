import { useEffect, useState } from "react";
import { obtenerAnimalPorId } from "../services/animalesService";
import { obtenerRefugios } from "../services/refugiosService";
import type { AnimalCatalogo } from "../types/Animal";

export interface OpcionRefugio {
    id: string;
    nombre: string;
}

interface DatosFormularioAnimal {
    modo: "alta" | "edicion";
    habilitado: boolean;
    id?: string;
    refugioFijo?: string;
    esAdministrador?: boolean;
}

export function useDatosFormularioAnimal({
    modo, habilitado, id, refugioFijo, esAdministrador
}: DatosFormularioAnimal) {
    const [animal, setAnimal] = useState<AnimalCatalogo | null>(null);
    const [refugios, setRefugios] = useState<OpcionRefugio[]>([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        if (!habilitado) return;

        let activo = true;

        async function cargarDatos() {
            try {
                let animalEncontrado: AnimalCatalogo | null = null;

                if (modo === "edicion") {
                    if (!id) {
                        throw new Error("Identificador de animal inválido.");
                    }

                    const respuesta = await obtenerAnimalPorId(id);
                    if (!activo) return;

                    animalEncontrado = respuesta.data.animal;

                    if (!esAdministrador && animalEncontrado.refugioId !== refugioFijo) {
                        throw new Error("No tenés permisos para editar este animal.");
                    }
                }

                const respuesta = await obtenerRefugios({ page: 1, limit: 100 });
                if (!activo) return;

                const opciones = respuesta.data.refugios
                    .filter((refugio) =>
                        (refugio.estado === "activo" || refugio.id === animalEncontrado?.refugioId) &&
                        (!refugioFijo || refugio.id === refugioFijo)
                    )
                    .map(({ id, nombre }) => ({ id, nombre }));

                setAnimal(animalEncontrado);
                setRefugios(opciones);

                if (modo === "edicion") {
                    setError("");
                } else if (opciones.length === 0) {
                    setError("No hay refugios activos disponibles para registrar animales.");
                }
            } catch (error) {
                if (activo) {
                    setError(error instanceof Error
                        ? error.message
                        : modo === "edicion"
                            ? "No se pudo cargar el animal."
                            : "No se pudieron obtener los refugios."
                    );
                }
            } finally {
                if (activo) {
                    setCargando(false);
                }
            }
        }

        cargarDatos();

        return () => {
            activo = false;
        };
    }, [modo, habilitado, id, refugioFijo, esAdministrador]);

    return { animal, refugios, cargando, error };
}
