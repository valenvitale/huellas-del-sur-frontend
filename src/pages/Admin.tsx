import { useNavigate, Navigate } from "react-router-dom";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import { Users, House } from "lucide-react";
import { useAuth } from "../hooks/useAuth";
import "../styles/Admin.css";

export default function Admin() {
    const navigate = useNavigate();

    const { usuario, autenticado } = useAuth();

    if (!autenticado || !usuario) {
        return <Navigate to="/login" replace />;
    }

    if (usuario.rol !== "administrador") {
        return <Navigate to="/" replace />;
    }

    return (
        <section className="admin-page">
        <header className="admin-heading">
            <h1>Panel de administración</h1>
            <p>Gestioná los recursos de Huellas del Sur.</p>
        </header>

        <div className="admin-grid">
            <Card>
            <div className="admin-option">
                <Users size={36} />

                <h2>Usuarios</h2>
                <p>
                Administrá los usuarios registrados en la plataforma.
                </p>

                <Button onClick={() => navigate("/usuarios")}>
                Gestionar usuarios
                </Button>
            </div>
            </Card>

            <Card>
            <div className="admin-option">
                <House size={36} />

                <h2>Refugios</h2>
                <p>
                Administrá los refugios registrados en la plataforma.
                </p>

                <Button onClick={() => navigate("/refugios")}>
                Gestionar refugios
                </Button>
            </div>
            </Card>
        </div>
        </section>
    );
    }