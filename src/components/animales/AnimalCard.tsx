import type { AnimalCatalogo } from "../../types/Animal";
import { Link } from "react-router-dom";

interface AnimalCardProps {
    animal: AnimalCatalogo;
}

const estados = {
    disponible: "Disponible",
    en_proceso: "Reservado",
    adoptado: "Adoptado"
};

const tamanios = {
    pequeno: "Pequeño",
    mediano: "Mediano",
    grande: "Grande"
};

const imagenRespaldo = "/imagenes/animales/sin-imagen.svg";

export default function AnimalCard({ animal }: AnimalCardProps) {
    return (
        <article
            className={`animal-card ${
                animal.estado === "adoptado" ? "animal-card-adoptado" : ""
            }`}
        >
            <div className="animal-card-image-container">
                <img
                    className="animal-card-image"
                    src={animal.imagenUrl || imagenRespaldo}
                    alt={`Fotografía de ${animal.nombre}`}
                    loading="lazy"
                    onError={(event) => {
                        event.currentTarget.onerror = null;
                        event.currentTarget.src = imagenRespaldo;
                    }}
                />
            </div>

            <div className="animal-card-content">
                <div className="animal-card-header">
                    <h2>{animal.nombre}</h2>

                    <span
                        className={`animal-status animal-status-${animal.estado}`}
                    >
                        {estados[animal.estado]}
                    </span>
                </div>

                <p className="animal-card-species">
                    {animal.especie}
                    {animal.raza && ` · ${animal.raza}`}
                </p>

                <div className="animal-card-features">
                    <div>
                        <span>Edad</span>
                        <strong>
                            {animal.edad} {animal.edad === 1 ? "año" : "años"}
                        </strong>
                    </div>

                    <div>
                        <span>Sexo</span>
                        <strong>
                            {animal.sexo === "macho" ? "Macho" : "Hembra"}
                        </strong>
                    </div>

                    <div>
                        <span>Tamaño</span>
                        <strong>{tamanios[animal.tamanio]}</strong>
                    </div>
                </div>

                <div className="animal-card-shelter">
                    <strong>
                        {animal.refugio?.nombre || "Refugio no disponible"}
                    </strong>

                    <span>
                        {animal.refugio?.localidad || "Localidad no disponible"}
                    </span>
                </div>

                <Link
                    to={`/animales/${animal.id}`}
                    className="btn btn-primary animal-card-button"
                >
                    Conocer a {animal.nombre}
                </Link>
            </div>
        </article>
    );
}