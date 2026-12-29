import { useState } from "react";
import type { SubmitEvent } from "react";
import type { CrearAnimalDTO } from "../dtos/animal.dto";
import { camposObligatoriosAnimalSchema, edadAnimalSchema } from "../validation/animal.schema";

const datosVacios: CrearAnimalDTO = {
    nombre: "",
    especie: "",
    raza: "",
    edad: 0,
    sexo: "macho",
    tamanio: "mediano",
    descripcion: "",
    imagenUrl: "",
    refugioId: "",
    estado: "disponible"
};

export function useFormularioAnimal(
    datosIniciales: CrearAnimalDTO | undefined,
    refugioFijo: string | undefined,
    onSubmit: (datos: CrearAnimalDTO) => Promise<void>
) {
    const [datos, setDatos] = useState<CrearAnimalDTO>({
        ...datosVacios,
        ...datosIniciales,
        ...(refugioFijo ? { refugioId: refugioFijo } : {})
    });

    const [edad, setEdad] = useState(
        datosIniciales ? String(datosIniciales.edad) : ""
    );

    const [guardando, setGuardando] = useState(false);
    const [error, setError] = useState("");

    function actualizarCampo<K extends keyof CrearAnimalDTO>(
        campo: K,
        valor: CrearAnimalDTO[K]
    ) {
        setDatos((anteriores) => ({
            ...anteriores,
            [campo]: valor
        }));
    }

    async function manejarEnvio(evento: SubmitEvent<HTMLFormElement>) {
        evento.preventDefault();

        if (guardando) return;

        setError("");

        const camposObligatorios = camposObligatoriosAnimalSchema.safeParse(datos);

        if (!camposObligatorios.success) {
            setError("Completá todos los campos obligatorios.");
            return;
        }

        const edadNumerica = edadAnimalSchema.safeParse(Number(edad));

        if (edad.trim() === "" || !edadNumerica.success) {
            setError("Ingresá una edad válida.");
            return;
        }

        try {
            setGuardando(true);

            await onSubmit({
                ...datos,
                ...camposObligatorios.data,
                edad: edadNumerica.data,
                raza: datos.raza?.trim() || undefined,
                imagenUrl: datos.imagenUrl?.trim() || undefined,
                estadoSalud: datos.estadoSalud?.trim() || undefined,
                comportamiento: datos.comportamiento?.trim() || undefined
            });
        } catch (error) {
            setError(
                error instanceof Error
                    ? error.message
                    : "No se pudo guardar el animal."
            );
        } finally {
            setGuardando(false);
        }
    }

    return { datos, edad, setEdad, guardando, error, actualizarCampo, manejarEnvio };
}
