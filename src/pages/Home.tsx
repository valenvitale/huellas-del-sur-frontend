import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";
import Card from "../components/ui/Card";
import AnimalCard from "../components/animales/AnimalCard";
import type { AnimalCatalogo } from "../types/Animal";
import { obtenerAnimales } from "../services/animalesService";

import "../styles/Home.css";
import "../styles/Animales.css";

export default function Home() {
  const navigate = useNavigate();
  const [busqueda, setBusqueda] = useState("");
  const [animalesDestacados, setAnimalesDestacados] = useState<AnimalCatalogo[]>([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let activo = true;

    obtenerAnimales({
      estado: "disponible",
      page: 1,
      limit: 3
    })
      .then((respuesta) => {
        if (activo) {
          setAnimalesDestacados(respuesta.data.animales);
        }
      })
      .catch(() => {
        if (activo) {
          setError("Error al obtener los animales.");
        }
      })
      .finally(() => {
        if (activo) {
          setCargando(false);
        }
      });

    return () => {
      activo = false;
    };
  }, []);

  function buscarAnimal() {
    const texto = busqueda.trim().toLowerCase();
    const parametros = new URLSearchParams();

    if (texto === "perro" || texto === "perros") {
      parametros.set("especie", "perro");
    } else if (texto === "gato" || texto === "gatos") {
      parametros.set("especie", "gato");
    } else if (texto) {
      parametros.set("nombre", texto);
    }

    const consulta = parametros.toString();

    navigate(consulta ? `/animales?${consulta}` : "/animales");
  }

  return (
    <section>
      <h1>Huellas del Sur 🐾</h1>
      <p>Conectamos huellas con hogares.</p>

      <Card>
        <h2>Encontrá a tu compañero ideal</h2>
        <p>Conocé a los animales que esperan un hogar.</p>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            buscarAnimal();
          }}
        >
          <Input
            label="Buscar animal"
            placeholder="Ej.: perro, gato..."
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
          />

          <div className="home-actions">
            <Button type="submit">
              Buscar
            </Button>

            <Button
              type="button"
              variant="secondary"
              onClick={() => navigate("/refugios")}
            >
              Conocer refugios
            </Button>
          </div>
        </form>
      </Card>

      <section className="home-destacados">
        <h2>Animales destacados</h2>
        <p>Conocé a quienes están esperando un hogar.</p>

        {cargando && <p>Cargando animales...</p>}

        {error && <p>{error}</p>}

        {!cargando && !error && animalesDestacados.length === 0 && (
          <p>No hay animales disponibles.</p>
        )}

        <div className="home-animales-grid">
          {animalesDestacados.map((animal) => (
            <AnimalCard
              key={animal.id}
              animal={animal}
            />
          ))}
        </div>

        <Button onClick={() => navigate("/animales")}>
          Ver todos los animales
        </Button>
      </section>
    </section>
  );
}