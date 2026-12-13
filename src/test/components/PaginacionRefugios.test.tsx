import { describe, expect, it, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import PaginacionRefugios from "../../components/refugios/PaginacionRefugios";

describe("PaginacionRefugios", () => {
    it("Debe mostrar la página actual y el total de páginas", () => {
        render(
            <PaginacionRefugios
                pagina={2}
                totalPaginas={5}
                paginaAnterior={vi.fn()}
                paginaSiguiente={vi.fn()}
            />
        );

        expect(screen.getByText("Página 2 de 5")).toBeInTheDocument();
    });

    it("Debe mostrar los botones de navegación", () => {
        render(
            <PaginacionRefugios
                pagina={2}
                totalPaginas={5}
                paginaAnterior={vi.fn()}
                paginaSiguiente={vi.fn()}
            />
        );

        expect(
            screen.getByRole("button", { name: /anterior/i })
        ).toBeInTheDocument();

        expect(
            screen.getByRole("button", { name: /siguiente/i })
        ).toBeInTheDocument();
    });

    it("Debe deshabilitar el botón anterior en la primera página", () => {
        render(
            <PaginacionRefugios
                pagina={1}
                totalPaginas={5}
                paginaAnterior={vi.fn()}
                paginaSiguiente={vi.fn()}
            />
        );

        expect(
            screen.getByRole("button", { name: /anterior/i })
        ).toBeDisabled();
    });

    it("Debe deshabilitar el botón siguiente en la última página", () => {
        render(
            <PaginacionRefugios
                pagina={5}
                totalPaginas={5}
                paginaAnterior={vi.fn()}
                paginaSiguiente={vi.fn()}
            />
        );

        expect(
            screen.getByRole("button", { name: /siguiente/i })
        ).toBeDisabled();
    });

    it("Debe habilitar ambos botones en una página intermedia", () => {
        render(
            <PaginacionRefugios
                pagina={2}
                totalPaginas={5}
                paginaAnterior={vi.fn()}
                paginaSiguiente={vi.fn()}
            />
        );

        expect(
            screen.getByRole("button", { name: /anterior/i })
        ).toBeEnabled();

        expect(
            screen.getByRole("button", { name: /siguiente/i })
        ).toBeEnabled();
    });

    it("Debe ejecutar paginaAnterior al presionar el botón anterior", () => {
        const paginaAnterior = vi.fn();

        render(
            <PaginacionRefugios
                pagina={2}
                totalPaginas={5}
                paginaAnterior={paginaAnterior}
                paginaSiguiente={vi.fn()}
            />
        );

        fireEvent.click(
            screen.getByRole("button", { name: /anterior/i })
        );

        expect(paginaAnterior).toHaveBeenCalledTimes(1);
    });

    it("Debe ejecutar paginaSiguiente al presionar el botón siguiente", () => {
        const paginaSiguiente = vi.fn();

        render(
            <PaginacionRefugios
                pagina={2}
                totalPaginas={5}
                paginaAnterior={vi.fn()}
                paginaSiguiente={paginaSiguiente}
            />
        );

        fireEvent.click(
            screen.getByRole("button", { name: /siguiente/i })
        );

        expect(paginaSiguiente).toHaveBeenCalledTimes(1);
    });

    it("Debe deshabilitar ambos botones cuando existe una sola página", () => {
        render(
            <PaginacionRefugios
                pagina={1}
                totalPaginas={1}
                paginaAnterior={vi.fn()}
                paginaSiguiente={vi.fn()}
            />
        );

        expect(
            screen.getByRole("button", { name: /anterior/i })
        ).toBeDisabled();

        expect(
            screen.getByRole("button", { name: /siguiente/i })
        ).toBeDisabled();
    });
});