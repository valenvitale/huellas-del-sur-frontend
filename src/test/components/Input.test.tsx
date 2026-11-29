import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Input from "../../components/ui/Input";

describe("Input", () => {
    it("renderiza el campo con su etiqueta", () => {
        render(<Input label="Nombre" />);

        expect(
            screen.getByLabelText("Nombre")
        ).toBeInTheDocument();
    });

    it("permite ingresar texto", async () => {
        const user = userEvent.setup();

        render(<Input label="Nombre" />);

        const input = screen.getByLabelText("Nombre");

        await user.type(input, "Luna");

        expect(input).toHaveValue("Luna");
    });

    it("ejecuta onChange cuando se escribe", async () => {
        const user = userEvent.setup();
        const onChange = vi.fn();

        render(
            <Input label="Nombre" onChange={onChange} />
        );

        await user.type(
            screen.getByLabelText("Nombre"),
            "Luna"
        );

        expect(onChange).toHaveBeenCalledTimes(4);
    });

    it("permite establecer un identificador personalizado", () => {
        render(<Input label="Nombre" id="nombre-animal" />);

        expect(
            screen.getByLabelText("Nombre")
        ).toHaveAttribute("id", "nombre-animal");
    });

    it("respeta el atributo required", () => {
        render(<Input label="Correo electrónico" required />);

        expect(
            screen.getByLabelText("Correo electrónico")
        ).toBeRequired();
    });

    it("impide escribir cuando está deshabilitado", async () => {
        const user = userEvent.setup();

        render(<Input label="Nombre" disabled />);

        const input = screen.getByLabelText("Nombre");

        await user.type(input, "Luna");

        expect(input).toBeDisabled();
        expect(input).toHaveValue("");
    });
});