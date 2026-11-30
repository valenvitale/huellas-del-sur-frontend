import { useState } from "react";
import type { SubmitEvent } from "react";
import type { DatosAnimal } from "../../types/Animal";
import "../../styles/FormularioAnimal.css";

interface OpcionRefugio {
    id: string;
    nombre: string;
}

interface FormularioAnimalProps {
    datosIniciales?: DatosAnimal;
    refugios: OpcionRefugio[];
    refugioFijo?: string;
    onSubmit: (datos: DatosAnimal) => Promise<void>;
    onCancelar: () => void;
    textoBoton: string;
}

const datosVacios: DatosAnimal = {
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

function convertirBooleano(valor: string): boolean | undefined {
    if (valor === "") return undefined;
    return valor === "true";
}

function valorBooleano(valor?: boolean): string {
    return valor === undefined ? "" : String(valor);
}

export default function FormularioAnimal({
    datosIniciales,
    refugios,
    refugioFijo,
    onSubmit,
    onCancelar,
    textoBoton
}: FormularioAnimalProps) {
    const [datos, setDatos] = useState<DatosAnimal>({
        ...datosVacios,
        ...datosIniciales,
        ...(refugioFijo ? { refugioId: refugioFijo } : {})
    });

    const [edad, setEdad] = useState(
        datosIniciales ? String(datosIniciales.edad) : ""
    );

    const [guardando, setGuardando] = useState(false);
    const [error, setError] = useState("");

    function actualizarCampo<K extends keyof DatosAnimal>(
        campo: K,
        valor: DatosAnimal[K]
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

        if (
            !datos.nombre.trim() ||
            !datos.especie.trim() ||
            !datos.descripcion.trim() ||
            !datos.refugioId
        ) {
            setError("Completá todos los campos obligatorios.");
            return;
        }

        const edadNumerica = Number(edad);

        if (
            edad.trim() === "" ||
            !Number.isFinite(edadNumerica) ||
            edadNumerica < 0
        ) {
            setError("Ingresá una edad válida.");
            return;
        }

        try {
            setGuardando(true);

            await onSubmit({
                ...datos,
                edad: edadNumerica,
                nombre: datos.nombre.trim(),
                especie: datos.especie.trim(),
                descripcion: datos.descripcion.trim(),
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

    return (
        <form
            className="formulario-animal"
            onSubmit={manejarEnvio}
        >
            <p className="formulario-animal-aclaracion">
                Los campos marcados con * son obligatorios.
            </p>

            <fieldset disabled={guardando}>
                <legend>Información general</legend>

                <div className="formulario-animal-grid">
                    <label>
                        Nombre *
                        <input
                            type="text"
                            value={datos.nombre}
                            onChange={(e) =>
                                actualizarCampo("nombre", e.target.value)
                            }
                            required
                        />
                    </label>

                    <label>
                        Especie *
                        <select
                            value={datos.especie}
                            onChange={(e) =>
                                actualizarCampo("especie", e.target.value)
                            }
                            required
                        >
                            <option value="">Seleccionar especie</option>
                            <option value="perro">Perro</option>
                            <option value="gato">Gato</option>
                        </select>
                    </label>

                    <label>
                        Raza
                        <input
                            type="text"
                            value={datos.raza || ""}
                            onChange={(e) =>
                                actualizarCampo("raza", e.target.value)
                            }
                        />
                    </label>

                    <label>
                        Edad en años *
                        <input
                            type="number"
                            min="0"
                            step="any"
                            value={edad}
                            onChange={(e) => setEdad(e.target.value)}
                            required
                        />
                    </label>

                    <label>
                        Sexo *
                        <select
                            value={datos.sexo}
                            onChange={(e) =>
                                actualizarCampo(
                                    "sexo",
                                    e.target.value as DatosAnimal["sexo"]
                                )
                            }
                            required
                        >
                            <option value="macho">Macho</option>
                            <option value="hembra">Hembra</option>
                        </select>
                    </label>

                    <label>
                        Tamaño *
                        <select
                            value={datos.tamanio}
                            onChange={(e) =>
                                actualizarCampo(
                                    "tamanio",
                                    e.target.value as DatosAnimal["tamanio"]
                                )
                            }
                            required
                        >
                            <option value="pequeno">Pequeño</option>
                            <option value="mediano">Mediano</option>
                            <option value="grande">Grande</option>
                        </select>
                    </label>
                </div>
            </fieldset>

            <fieldset disabled={guardando}>
                <legend>Información de adopción</legend>

                <div className="formulario-animal-grid">
                    <label>
                        Refugio responsable *
                        <select
                            value={datos.refugioId}
                            disabled={Boolean(refugioFijo)}
                            onChange={(e) =>
                                actualizarCampo("refugioId", e.target.value)
                            }
                            required
                        >
                            <option value="">Seleccionar refugio</option>

                            {refugios.map((refugio) => (
                                <option
                                    key={refugio.id}
                                    value={refugio.id}
                                >
                                    {refugio.nombre}
                                </option>
                            ))}
                        </select>
                    </label>

                    <label>
                        Estado de adopción *
                        <select
                            value={datos.estado}
                            onChange={(e) =>
                                actualizarCampo(
                                    "estado",
                                    e.target.value as DatosAnimal["estado"]
                                )
                            }
                            required
                        >
                            <option value="disponible">Disponible</option>
                            <option value="en_proceso">Reservado</option>
                            <option value="adoptado">Adoptado</option>
                        </select>
                    </label>
                </div>

                <label>
                    Descripción *
                    <textarea
                        rows={4}
                        value={datos.descripcion}
                        onChange={(e) =>
                            actualizarCampo("descripcion", e.target.value)
                        }
                        required
                    />
                </label>

                <label>
                    Dirección de la imagen
                    <input
                        type="text"
                        placeholder="https://..."
                        value={datos.imagenUrl || ""}
                        onChange={(e) =>
                            actualizarCampo("imagenUrl", e.target.value)
                        }
                    />
                </label>
            </fieldset>

            <fieldset disabled={guardando}>
                <legend>Salud y cuidados</legend>

                <div className="formulario-animal-grid">
                    {([
                        ["vacunado", "Vacunación"],
                        ["castrado", "Castración"],
                        ["desparasitado", "Desparasitación"]
                    ] as const).map(([campo, etiqueta]) => (
                        <label key={campo}>
                            {etiqueta}

                            <select
                                value={valorBooleano(datos[campo])}
                                onChange={(e) =>
                                    actualizarCampo(
                                        campo,
                                        convertirBooleano(e.target.value)
                                    )
                                }
                            >
                                <option value="">Sin información</option>
                                <option value="true">Sí</option>
                                <option value="false">No</option>
                            </select>
                        </label>
                    ))}
                </div>

                <label>
                    Estado de salud
                    <textarea
                        rows={3}
                        value={datos.estadoSalud || ""}
                        onChange={(e) =>
                            actualizarCampo("estadoSalud", e.target.value)
                        }
                    />
                </label>
            </fieldset>

            <fieldset disabled={guardando}>
                <legend>Personalidad y comportamiento</legend>

                <label>
                    Comportamiento
                    <textarea
                        rows={4}
                        value={datos.comportamiento || ""}
                        onChange={(e) =>
                            actualizarCampo("comportamiento", e.target.value)
                        }
                    />
                </label>

                <div className="formulario-animal-grid">
                    {([
                        ["compatibleConNinos", "Compatible con niños"],
                        ["compatibleConPerros", "Compatible con perros"],
                        ["compatibleConGatos", "Compatible con gatos"]
                    ] as const).map(([campo, etiqueta]) => (
                        <label key={campo}>
                            {etiqueta}

                            <select
                                value={valorBooleano(datos[campo])}
                                onChange={(e) =>
                                    actualizarCampo(
                                        campo,
                                        convertirBooleano(e.target.value)
                                    )
                                }
                            >
                                <option value="">Sin información</option>
                                <option value="true">Sí</option>
                                <option value="false">No</option>
                            </select>
                        </label>
                    ))}
                </div>
            </fieldset>

            {error && (
                <p className="formulario-animal-error" role="alert">
                    {error}
                </p>
            )}

            <div className="formulario-animal-acciones">
                <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={onCancelar}
                    disabled={guardando}
                >
                    Cancelar
                </button>

                <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={guardando}
                >
                    {guardando ? "Guardando..." : textoBoton}
                </button>
            </div>
        </form>
    );
}