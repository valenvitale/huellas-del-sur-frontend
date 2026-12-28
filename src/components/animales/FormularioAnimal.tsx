import type { CrearAnimalDTO } from "../../dtos/animal.dto";
import type { OpcionRefugio } from "../../hooks/useDatosFormularioAnimal";
import { useFormularioAnimal } from "../../hooks/useFormularioAnimal";
import "../../styles/FormularioAnimal.css";

interface FormularioAnimalProps {
    datosIniciales?: CrearAnimalDTO;
    refugios: OpcionRefugio[];
    refugioFijo?: string;
    onSubmit: (datos: CrearAnimalDTO) => Promise<void>;
    onCancelar: () => void;
    textoBoton: string;
}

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
    const { datos, edad, setEdad, guardando, error, actualizarCampo, manejarEnvio } =
        useFormularioAnimal(datosIniciales, refugioFijo, onSubmit);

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
                                    e.target.value as CrearAnimalDTO["sexo"]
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
                                    e.target.value as CrearAnimalDTO["tamanio"]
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
                                    e.target.value as CrearAnimalDTO["estado"]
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