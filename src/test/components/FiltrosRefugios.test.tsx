import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import FiltrosRefugios from "../../components/refugios/FiltrosRefugios";

describe("FiltrosRefugios", () => {
    it("Debe mostrar los dos campos de búsqueda", () => {
        render(
            <FiltrosRefugios
                busqueda=""
                localidad=""
                cambiarBusqueda={vi.fn()}
                cambiarLocalidad={vi.fn()}
            />
        );

        expect(screen.getAllByRole("textbox")).toHaveLength(2);
    });

    it("Debe mostrar el valor actual del filtro por nombre", () => {
        render(
            <FiltrosRefugios
                busqueda="Patitas"
                localidad=""
                cambiarBusqueda={vi.fn()}
                cambiarLocalidad={vi.fn()}
            />
        );

        expect(screen.getByDisplayValue("Patitas")).toBeInTheDocument();
    });

    it("Debe mostrar el valor actual del filtro por localidad", () => {
        render(
            <FiltrosRefugios
                busqueda=""
                localidad="Punta Alta"
                cambiarBusqueda={vi.fn()}
                cambiarLocalidad={vi.fn()}
            />
        );

        expect(screen.getByDisplayValue("Punta Alta")).toBeInTheDocument();
    });

    it("Debe ejecutar cambiarBusqueda al modificar el nombre", () => {
        const cambiarBusqueda = vi.fn();

        render(
            <FiltrosRefugios
                busqueda=""
                localidad=""
                cambiarBusqueda={cambiarBusqueda}
                cambiarLocalidad={vi.fn()}
            />
        );

        const campos = screen.getAllByRole("textbox");

        fireEvent.change(campos[0], {
            target: { value: "Patitas" }
        });

        expect(cambiarBusqueda).toHaveBeenCalledWith("Patitas");
        expect(cambiarBusqueda).toHaveBeenCalledTimes(1);
    });

    it("Debe ejecutar cambiarLocalidad al modificar la localidad", () => {
        const cambiarLocalidad = vi.fn();

        render(
            <FiltrosRefugios
                busqueda=""
                localidad=""
                cambiarBusqueda={vi.fn()}
                cambiarLocalidad={cambiarLocalidad}
            />
        );

        const campos = screen.getAllByRole("textbox");

        fireEvent.change(campos[1], {
            target: { value: "Punta Alta" }
        });

        expect(cambiarLocalidad).toHaveBeenCalledWith("Punta Alta");
        expect(cambiarLocalidad).toHaveBeenCalledTimes(1);
    });

    it("Debe permitir limpiar el filtro por nombre", () => {
        const cambiarBusqueda = vi.fn();

        render(
            <FiltrosRefugios
                busqueda="Patitas"
                localidad=""
                cambiarBusqueda={cambiarBusqueda}
                cambiarLocalidad={vi.fn()}
            />
        );

        fireEvent.change(screen.getByDisplayValue("Patitas"), {
            target: { value: "" }
        });

        expect(cambiarBusqueda).toHaveBeenCalledWith("");
    });

    it("Debe permitir limpiar el filtro por localidad", () => {
        const cambiarLocalidad = vi.fn();

        render(
            <FiltrosRefugios
                busqueda=""
                localidad="Punta Alta"
                cambiarBusqueda={vi.fn()}
                cambiarLocalidad={cambiarLocalidad}
            />
        );

        fireEvent.change(screen.getByDisplayValue("Punta Alta"), {
            target: { value: "" }
        });

        expect(cambiarLocalidad).toHaveBeenCalledWith("");
    });
});