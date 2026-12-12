import type { FormEvent } from "react";
import { useParams, useNavigate, Navigate } from "react-router-dom";
import Input from "../ui/Input";
import Button from "../ui/Button";
import Card from "../ui/Card";
import "../../styles/Refugios.css";
import { useAuth } from "../../hooks/useAuth";
import { useFormularioRefugio } from "../../hooks/useFormularioRefugio";

export default function FormularioRefugio() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { usuario } = useAuth();

    const esAdministrador = usuario?.rol === "administrador";
    const esRefugio = usuario?.rol === "refugio";

    const puedeGestionar =
        esAdministrador ||
        (
            esRefugio &&
            Boolean(usuario?.refugioId) &&
            usuario?.refugioId === id
        );

    const {
        refugio,
        cargando,
        guardando,
        error,
        errorCarga,
        handleChange,
        guardar
    } = useFormularioRefugio(id, puedeGestionar);

    // Guardar el refugio
    async function handleGuardar(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        const respuesta = await guardar();

        if (!respuesta) return;

        window.alert(respuesta.msg);

        navigate(`/refugios/${respuesta.data.refugio.id}`);
    }

    // Cancelar el formulario
    function handleCancelar() {
        if (id) {
            navigate(`/refugios/${id}`);
        } else {
            navigate("/refugios");
        }
    }
    
    // Validar permisos de acceso
    if (!usuario) {
        return <Navigate to="/login" replace />;
    }

    if (!puedeGestionar) {
        return <Navigate to="/refugios" replace />;
    }

    // Estado de carga
    if (cargando) {
        return <p>Cargando refugio...</p>;
    }

    // Error al recuperar los datos para editar
    if (errorCarga) {
        return (
            <section>
                <Card className="refugio-formulario">
                    <p className="refugio-error" role="alert">
                        {errorCarga}
                    </p>

                    <div className="refugio-acciones">
                        <Button
                            variant="secondary"
                            onClick={() => navigate("/refugios")}
                        >
                            Volver
                        </Button>
                    </div>
                </Card>
            </section>
        );
    }

    return (
        <section>
            <Card className="refugio-formulario">
                <h1>{id ? "Editar refugio" : "Nuevo refugio"}</h1>

                <form onSubmit={handleGuardar} noValidate>
                    <Input
                        label="Nombre"
                        placeholder="Ingresá el nombre del refugio"
                        value={refugio.nombre}
                        onChange={(e) =>
                            handleChange("nombre", e.target.value)
                        }
                    />

                    <Input
                        label="Dirección"
                        placeholder="Ingresá la dirección"
                        value={refugio.direccion}
                        onChange={(e) =>
                            handleChange("direccion", e.target.value)
                        }
                    />

                    <Input
                        label="Localidad"
                        placeholder="Ingresá la localidad"
                        value={refugio.localidad}
                        onChange={(e) =>
                            handleChange("localidad", e.target.value)
                        }
                    />

                    <Input
                        label="Teléfono"
                        placeholder="Ingresá el teléfono"
                        value={refugio.telefono}
                        onChange={(e) =>
                            handleChange("telefono", e.target.value)
                        }
                    />

                    <Input
                        label="Email (opcional)"
                        placeholder="Ingresá el email"
                        value={refugio.email || ""}
                        onChange={(e) =>
                            handleChange("email", e.target.value)
                        }
                    />

                    <div>
                        <label htmlFor="descripcion">Descripción</label>

                        <textarea
                            id="descripcion"
                            placeholder="Ingresá una descripción del refugio"
                            value={refugio.descripcion}
                            onChange={(e) =>
                                handleChange("descripcion", e.target.value)
                            }
                        />
                    </div>

                    <div>
                        <label htmlFor="estado">Estado</label>

                        <select
                            id="estado"
                            value={refugio.estado}
                            onChange={(e) =>
                                handleChange(
                                    "estado",
                                    e.target.value === "activo"
                                        ? "activo"
                                        : "inactivo"
                                )
                            }
                        >
                            <option value="activo">Activo</option>
                            <option value="inactivo">Inactivo</option>
                        </select>
                    </div>

                    {error && (
                        <p className="refugio-error" role="alert">
                            {error}
                        </p>
                    )}

                    <div className="refugio-acciones">
                        <Button
                            type="submit"
                            variant="primary"
                            disabled={guardando}
                        >
                            {guardando ? "Guardando..." : "Guardar"}
                        </Button>

                        <Button
                            type="button"
                            variant="secondary"
                            onClick={handleCancelar}
                            disabled={guardando}
                        >
                            Cancelar
                        </Button>
                    </div>
                </form>
            </Card>
        </section>
    );
}