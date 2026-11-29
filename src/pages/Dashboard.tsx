import { useNavigate, Navigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import { PawPrint, House, ClipboardList } from "lucide-react";
import "../styles/Dashboard.css";

export default function Dashboard() {
    const navigate = useNavigate();

    const { autenticado } = useAuth();

    if (!autenticado) {
        return <Navigate to="/login" replace />;
    }

    const estadisticas = {
        animales: 12,
        refugios: 5,
        solicitudes: 8
    };

    return (
        <section className="dashboard-page">
        <header className="dashboard-heading">
            <h1>Panel de estadísticas</h1>
            <p>Resumen general de Huellas del Sur.</p>
        </header>

        <div className="dashboard-grid">
            <Card>
            <div className="dashboard-stat">
                <PawPrint size={36} />

                <h2>{estadisticas.animales}</h2>
                <h3>Animales</h3>
                <p>Animales registrados en la plataforma.</p>

                <Button onClick={() => navigate("/animales")}>
                Ver animales
                </Button>
            </div>
            </Card>

            <Card>
            <div className="dashboard-stat">
                <House size={36} />

                <h2>{estadisticas.refugios}</h2>
                <h3>Refugios</h3>
                <p>Refugios registrados en la plataforma.</p>

                <Button onClick={() => navigate("/refugios")}>
                Ver refugios
                </Button>
            </div>
            </Card>

            <Card>
            <div className="dashboard-stat">
                <ClipboardList size={36} />

                <h2>{estadisticas.solicitudes}</h2>
                <h3>Solicitudes</h3>
                <p>Solicitudes de adopción registradas.</p>
            </div>
            </Card>
        </div>

        <p className="dashboard-aviso">
            Las estadísticas mostradas corresponden a datos simulados
            del prototipo V1.
        </p>
        </section>
    );
    }