import { Link } from "react-router-dom";
import { PawPrint } from "lucide-react";
import "../styles/NotFound.css";

export default function NotFound() {
    return (
        <section className="not-found">
            <PawPrint size={64} aria-hidden="true" />

            <span className="not-found-code">404</span>

            <h1>¡Ups! Perdimos el rastro</h1>

            <p>
                La página que estás buscando no existe
                o ya no está disponible.
            </p>

            <Link to="/" className="btn btn-primary">
                Volver al inicio
            </Link>
        </section>
    );
}