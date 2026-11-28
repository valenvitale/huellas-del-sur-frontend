import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";
import Card from "../components/ui/Card";

export default function Home() {
  const navigate = useNavigate();
  const [busqueda, setBusqueda] = useState("");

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
        <p>
          Conocé a los animales que esperan un hogar.
        </p>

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
    </section>
  );
}