import { describe, expect, it } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";

import AnimalCard from "../../components/animales/AnimalCard";
import { AuthContext } from "../../context/AuthContext";
import type { AnimalCatalogo } from "../../types/Animal";

import { luna, simon } from "../fixtures/animales";
import { crearContextoAuth } from "../fixtures/auth";

function renderizarAnimal(animal: AnimalCatalogo = luna) {
    return render(
        <AuthContext.Provider value={crearContextoAuth()}>
            <MemoryRouter>
                <AnimalCard animal={animal} />
            </MemoryRouter>
        </AuthContext.Provider>
    );
}

describe("AnimalCard", () => {
    it("renderiza el nombre del animal", () => {
        renderizarAnimal();

        expect(
            screen.getByRole("heading", { name: "Luna" })
        ).toBeInTheDocument();
    });

    it("muestra la especie y la raza", () => {
        renderizarAnimal();

        expect(
            screen.getByText("perro · Mestiza")
        ).toBeInTheDocument();
    });

    it("muestra la edad, el sexo y el tamaño", () => {
        renderizarAnimal();

        expect(screen.getByText("2 años")).toBeInTheDocument();
        expect(screen.getByText("Hembra")).toBeInTheDocument();
        expect(screen.getByText("Mediano")).toBeInTheDocument();
    });

    it("muestra correctamente la edad en singular", () => {
        renderizarAnimal(simon);

        expect(screen.getByText("1 año")).toBeInTheDocument();
    });

    it("muestra el refugio y la localidad", () => {
        renderizarAnimal();

        expect(
            screen.getByText("Refugio Patitas Felices")
        ).toBeInTheDocument();

        expect(
            screen.getByText("Bahía Blanca")
        ).toBeInTheDocument();
    });

    it("muestra el estado disponible", () => {
        renderizarAnimal();

        expect(
            screen.getByText("Disponible")
        ).toBeInTheDocument();
    });

    it("muestra el estado reservado", () => {
        renderizarAnimal(simon);

        expect(
            screen.getByText("Reservado")
        ).toBeInTheDocument();
    });

    it("identifica visualmente a los animales adoptados", () => {
        renderizarAnimal({
            ...luna,
            estado: "adoptado",
        });

        expect(
            screen.getByText("Adoptado")
        ).toBeInTheDocument();

        expect(
            screen.getByRole("article")
        ).toHaveClass("animal-card-adoptado");
    });

    it("genera el enlace correcto al detalle", () => {
        renderizarAnimal();

        expect(
            screen.getByRole("link", {
                name: "Conocer a Luna",
            })
        ).toHaveAttribute("href", "/animales/1");
    });

    it("renderiza la imagen del animal", () => {
        renderizarAnimal();

        expect(
            screen.getByRole("img", {
                name: "Fotografía de Luna",
            })
        ).toHaveAttribute(
            "src",
            "/imagenes/animales/luna.png"
        );
    });

    it("utiliza una imagen de respaldo si no hay fotografía", () => {
        renderizarAnimal({
            ...luna,
            imagenUrl: undefined,
        });

        expect(
            screen.getByRole("img")
        ).toHaveAttribute(
            "src",
            "/imagenes/animales/sin-imagen.svg"
        );
    });

    it("utiliza una imagen de respaldo si falla la carga", () => {
        renderizarAnimal();

        const imagen = screen.getByRole("img");

        fireEvent.error(imagen);

        expect(imagen).toHaveAttribute(
            "src",
            "/imagenes/animales/sin-imagen.svg"
        );
    });

    it("muestra un mensaje cuando no hay refugio asociado", () => {
        renderizarAnimal({
            ...luna,
            refugio: null,
        });

        expect(
            screen.getByText("Refugio no disponible")
        ).toBeInTheDocument();

        expect(
            screen.getByText("Localidad no disponible")
        ).toBeInTheDocument();
    });
});