import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Button from "../../components/ui/Button";

describe("Button", () => {
    it("renderiza correctamente el texto del botón", () => {
        render(<Button>Guardar</Button>);

        expect(
            screen.getByRole("button", { name: "Guardar" })
        ).toBeInTheDocument();
    });

    it("utiliza la variante primary por defecto", () => {
        render(<Button>Guardar</Button>);

        expect(screen.getByRole("button")).toHaveClass(
            "btn",
            "btn-primary"
        );
    });

    it("permite utilizar la variante secondary", () => {
        render(<Button variant="secondary">Cancelar</Button>);

        expect(screen.getByRole("button")).toHaveClass(
            "btn-secondary"
        );
    });

    it("permite utilizar la variante danger", () => {
        render(<Button variant="danger">Eliminar</Button>);

        expect(screen.getByRole("button")).toHaveClass(
            "btn-danger"
        );
    });

    it("utiliza el tipo button por defecto", () => {
        render(<Button>Guardar</Button>);

        expect(screen.getByRole("button")).toHaveAttribute(
            "type",
            "button"
        );
    });

    it("ejecuta la función onClick al hacer clic", async () => {
        const user = userEvent.setup();
        const onClick = vi.fn();

        render(<Button onClick={onClick}>Guardar</Button>);

        await user.click(
            screen.getByRole("button", { name: "Guardar" })
        );

        expect(onClick).toHaveBeenCalledTimes(1);
    });

    it("no ejecuta onClick cuando está deshabilitado", async () => {
        const user = userEvent.setup();
        const onClick = vi.fn();

        render(
            <Button disabled onClick={onClick}>
                Guardar
            </Button>
        );

        const button = screen.getByRole("button");

        expect(button).toBeDisabled();

        await user.click(button);

        expect(onClick).not.toHaveBeenCalled();
    });
});