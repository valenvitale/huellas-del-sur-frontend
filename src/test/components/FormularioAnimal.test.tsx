import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import FormularioAnimal from "../../components/animales/FormularioAnimal";
import { luna } from "../fixtures/animales";
import { refugio1 } from "../fixtures/refugios";

function renderizarFormulario() {
    const onSubmit = vi.fn().mockResolvedValue(undefined);
    render(
        <FormularioAnimal
            datosIniciales={{ ...luna, castrado: true }}
            refugios={[refugio1]}
            refugioFijo={refugio1.id}
            onSubmit={onSubmit}
            onCancelar={vi.fn()}
            textoBoton="Guardar cambios"
        />
    );
    const boton = screen.getByRole<HTMLButtonElement>("button", { name: "Guardar cambios" });
    return { onSubmit, boton };
}

describe("FormularioAnimal", () => {
    it("conserva los mensajes de campos obligatorios y edad inválida", () => {
        const { onSubmit, boton } = renderizarFormulario();

        fireEvent.change(screen.getByLabelText(/Nombre/), { target: { value: "   " } });
        fireEvent.submit(boton.form!);
        expect(screen.getByRole("alert")).toHaveTextContent("Completá todos los campos obligatorios.");

        fireEvent.change(screen.getByLabelText(/Nombre/), { target: { value: "Luna" } });
        fireEvent.change(screen.getByLabelText(/Edad en años/), { target: { value: "" } });
        fireEvent.submit(boton.form!);
        expect(screen.getByRole("alert")).toHaveTextContent("Ingresá una edad válida.");
        expect(onSubmit).not.toHaveBeenCalled();
    });

    it("normaliza textos, mantiene la edad decimal y distingue false de un campo vacío", async () => {
        const { onSubmit, boton } = renderizarFormulario();

        fireEvent.change(screen.getByLabelText(/Nombre/), { target: { value: "  Lunita " } });
        fireEvent.change(screen.getByLabelText(/Edad en años/), { target: { value: "2.5" } });
        fireEvent.change(screen.getByLabelText("Raza"), { target: { value: "   " } });
        fireEvent.change(screen.getByLabelText("Estado de salud"), { target: { value: " Bien " } });
        fireEvent.change(screen.getByLabelText("Vacunación"), { target: { value: "false" } });
        fireEvent.change(screen.getByLabelText("Castración"), { target: { value: "" } });
        await userEvent.click(boton);

        expect(onSubmit).toHaveBeenCalledExactlyOnceWith(expect.objectContaining({
            nombre: "Lunita", edad: 2.5, raza: undefined, estadoSalud: "Bien",
            vacunado: false, castrado: undefined, refugioId: refugio1.id
        }));
    });
});
