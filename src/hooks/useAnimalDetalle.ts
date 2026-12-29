import { useEffect, useState } from "react";
import { obtenerAnimalPorId, eliminarAnimal } from "../services/animalesService";
import type { AnimalCatalogo } from "../types/Animal";

export function useAnimalDetalle(id: string | undefined) {
    const [animal, setAnimal] = useState<AnimalCatalogo | null>(null);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        let activo = true;

        async function cargarAnimal() {
            try {
                if (!id) {
                    throw new Error("Identificador de animal inválido");
                }

                const respuesta = await obtenerAnimalPorId(id);

                if (activo) {
                    setAnimal(respuesta.data.animal);
                    setError("");
                }
            } catch (error) {
                if (activo) {
                    setError(
                        error instanceof Error
                            ? error.message
                            : "No se pudo obtener el animal"
                    );
                }
            } finally {
                if (activo) {
                    setCargando(false);
                }
            }
        }

        cargarAnimal();

        return () => {
            activo = false;
        };
    }, [id]);

    async function borrarAnimal(animalId: string) {
        await eliminarAnimal(animalId);
    }

    return { animal, cargando, error, borrarAnimal };
}
