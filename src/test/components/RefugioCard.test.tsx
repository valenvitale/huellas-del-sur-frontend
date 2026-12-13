import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import RefugioCard from "../../components/refugios/RefugioCard";
import { refugio1 } from "../fixtures/refugios";

describe("RefugioCard", () => {
    it("Debe mostrar el nombre del refugio", () => {
        render(
            <RefugioCard
                refugio={refugio1}
                onVerDetalle={vi.fn()}
            />
        );

        expect(screen.getByText(refugio1.nombre)).toBeInTheDocument();
    });

    it("Debe mostrar la localidad del refugio", () => {
        render(
            <RefugioCard
                refugio={refugio1}
                onVerDetalle={vi.fn()}
            />
        );

        expect(
            screen.getByText(refugio1.localidad, { exact: false })
        ).toBeInTheDocument();
    });

    it("Debe mostrar la descripción del refugio", () => {
        render(
            <RefugioCard
                refugio={refugio1}
                onVerDetalle={vi.fn()}
            />
        );

        expect(
            screen.getByText(refugio1.descripcion)
        ).toBeInTheDocument();
    });

    it("Debe mostrar el estado activo del refugio", () => {
        render(
            <RefugioCard
                refugio={{ ...refugio1, estado: "activo" }}
                onVerDetalle={vi.fn()}
            />
        );

        expect(screen.getByText(/^activo$/i)).toBeInTheDocument();
    });

    it("Debe mostrar el estado inactivo del refugio", () => {
        render(
            <RefugioCard
                refugio={{ ...refugio1, estado: "inactivo" }}
                onVerDetalle={vi.fn()}
            />
        );

        expect(screen.getByText(/^inactivo$/i)).toBeInTheDocument();
    });

    it("Debe mostrar el botón para ver los detalles", () => {
        render(
            <RefugioCard
                refugio={refugio1}
                onVerDetalle={vi.fn()}
            />
        );

        expect(
            screen.getByRole("button", { name: /ver detalle/i })
        ).toBeInTheDocument();
    });

    it("Debe ejecutar onVerDetalle con el ID correcto al presionar el botón", () => {
        const onVerDetalle = vi.fn();

        render(
            <RefugioCard
                refugio={refugio1}
                onVerDetalle={onVerDetalle}
            />
        );

        fireEvent.click(
            screen.getByRole("button", { name: /ver detalle/i })
        );

        expect(onVerDetalle).toHaveBeenCalledWith(refugio1.id);
        expect(onVerDetalle).toHaveBeenCalledTimes(1);
    });
});