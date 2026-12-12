import { useParams, useNavigate } from "react-router-dom";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import "../styles/Refugios.css";
import { useAuth } from "../hooks/useAuth";
import { useRefugioDetalle } from "../hooks/useRefugioDetalle";

export default function RefugioDetalle() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { usuario } = useAuth();

    const {
        refugio,
        cargando,
        error,
        eliminando,
        eliminar
    } = useRefugioDetalle(id);

    const puedeEditar =
        usuario?.rol === "administrador" ||
        (
            usuario?.rol === "refugio" &&
            Boolean(usuario.refugioId) &&
            usuario.refugioId === refugio?.id
        );

    const puedeEliminar =
        usuario?.rol === "administrador";

    async function handleEliminar() {
        if (!id || !puedeEliminar) {
            window.alert("No tenés permisos para eliminar este refugio.");
            return;
        }

        const confirmado = window.confirm(
            "¿Estás seguro de que deseas eliminar este refugio?"
        );

        if (!confirmado) return;

        try {
            const respuesta = await eliminar();
            window.alert(respuesta.msg);
            navigate("/refugios");
        } catch (error) {
            if (error instanceof Error) {
                window.alert(error.message);
            } else {
                window.alert("No se pudo eliminar el refugio.");
            }
        }
    }

    if (cargando) {
        return <p>Cargando refugio...</p>;
    }

    if (error) {
        return <p className="refugio-error" role="alert">{error}</p>;
    }

    if (!refugio) {
        return <p>Refugio no encontrado.</p>;
    }

    return (
        <section>
            <Card className="refugio-detalle">
                <h1>{refugio.nombre}</h1>

                <p><strong>ID:</strong> {refugio.id}</p>
                <p><strong>Dirección:</strong> {refugio.direccion}</p>
                <p><strong>Localidad:</strong> {refugio.localidad}</p>
                <p><strong>Teléfono:</strong> {refugio.telefono}</p>
                <p><strong>Email:</strong> {refugio.email || "No informado"}</p>
                <p><strong>Descripción:</strong> {refugio.descripcion}</p>
                <p><strong>Estado:</strong> {refugio.estado}</p>

                <div className="refugio-acciones">
                    <Button
                        variant="secondary"
                        onClick={() => navigate("/refugios")}
                        disabled={eliminando}
                    >
                        Volver
                    </Button>

                    {puedeEditar && (
                        <Button
                            variant="primary"
                            onClick={() => navigate(`/refugios/${refugio.id}/editar`)}
                            disabled={eliminando}
                        >
                            Editar
                        </Button>
                    )}

                    {puedeEliminar && (
                        <Button
                            variant="danger"
                            onClick={handleEliminar}
                            disabled={eliminando}
                        >
                            {eliminando ? "Eliminando..." : "Eliminar"}
                        </Button>
                    )}
                </div>
            </Card>
        </section>
    );
}