import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import ListadoRefugios from "../../components/refugios/ListadoRefugios";
import { refugio1, refugio2 } from "../fixtures/refugios";

describe("ListadoRefugios", () => {
    it("Debe mostrar el listado de refugios correctamente", () => {
        render(
            <ListadoRefugios
                refugios={[refugio1, refugio2]}
                cargando={false}
                error={null}
                totalRefugios={2}
                onVerDetalle={vi.fn()}
            />
        );

        expect(screen.getByText(refugio1.nombre)).toBeInTheDocument();
        expect(screen.getByText(refugio2.nombre)).toBeInTheDocument();
    });

    it("Debe mostrar un botón de detalle por cada refugio", () => {
        render(
            <ListadoRefugios
                refugios={[refugio1, refugio2]}
                cargando={false}
                error={null}
                totalRefugios={2}
                onVerDetalle={vi.fn()}
            />
        );

        expect(
            screen.getAllByRole("button", { name: /ver detalle/i })
        ).toHaveLength(2);
    });

    it("Debe mostrar el estado de carga", () => {
        render(
            <ListadoRefugios
                refugios={[]}
                cargando={true}
                error={null}
                totalRefugios={0}
                onVerDetalle={vi.fn()}
            />
        );

        expect(screen.getByText(/cargando/i)).toBeInTheDocument();
    });

    it("Debe mostrar el mensaje de error recibido", () => {
        render(
            <ListadoRefugios
                refugios={[]}
                cargando={false}
                error="Error de conexión"
                totalRefugios={0}
                onVerDetalle={vi.fn()}
            />
        );

        expect(screen.getByRole("alert")).toHaveTextContent(
            "Error de conexión"
        );
    });

    it("No debe mostrar tarjetas cuando el listado está vacío", () => {
        render(
            <ListadoRefugios
                refugios={[]}
                cargando={false}
                error={null}
                totalRefugios={0}
                onVerDetalle={vi.fn()}
            />
        );

        expect(
            screen.queryByRole("button", { name: /ver detalle/i })
        ).not.toBeInTheDocument();
    });

    it("Debe ejecutar onVerDetalle con el ID del refugio seleccionado", () => {
        const onVerDetalle = vi.fn();

        render(
            <ListadoRefugios
                refugios={[refugio1, refugio2]}
                cargando={false}
                error={null}
                totalRefugios={2}
                onVerDetalle={onVerDetalle}
            />
        );

        const botones = screen.getAllByRole("button", {
            name: /ver detalle/i
        });

        fireEvent.click(botones[1]);

        expect(onVerDetalle).toHaveBeenCalledWith(refugio2.id);
        expect(onVerDetalle).toHaveBeenCalledTimes(1);
    });
});