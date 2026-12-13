import { describe, expect, it } from "vitest";
import { renderHook, act } from "@testing-library/react";
import { usePaginacion } from "../../hooks/usePaginacion";

describe("usePaginacion", () => {
    it("Debe inicializar la paginación correctamente", () => {
        const { result: resultado } = renderHook(() => usePaginacion());

        expect(resultado.current.pagina).toBe(1);
        expect(resultado.current.totalPaginas).toBe(1);
    });

    it("Debe actualizar el total de páginas", () => {
        const { result: resultado } = renderHook(() => usePaginacion());

        act(() => {
            resultado.current.setTotalPaginas(5);
        });

        expect(resultado.current.totalPaginas).toBe(5);
    });

    it("Debe avanzar a la siguiente página correctamente", () => {
        const { result: resultado } = renderHook(() => usePaginacion());

        act(() => {
            resultado.current.setTotalPaginas(3);
        });

        act(() => {
            resultado.current.paginaSiguiente();
        });

        expect(resultado.current.pagina).toBe(2);
    });

    it("Debe retroceder a la página anterior correctamente", () => {
        const { result: resultado } = renderHook(() => usePaginacion());

        act(() => {
            resultado.current.setTotalPaginas(3);
        });

        act(() => {
            resultado.current.paginaSiguiente();
        });

        act(() => {
            resultado.current.paginaAnterior();
        });

        expect(resultado.current.pagina).toBe(1);
    });

    it("No debe retroceder si se encuentra en la primera página", () => {
        const { result: resultado } = renderHook(() => usePaginacion());

        act(() => {
            resultado.current.paginaAnterior();
        });

        expect(resultado.current.pagina).toBe(1);
    });

    it("No debe avanzar si se encuentra en la última página", () => {
        const { result: resultado } = renderHook(() => usePaginacion());

        act(() => {
            resultado.current.setTotalPaginas(2);
        });

        act(() => {
            resultado.current.paginaSiguiente();
        });

        act(() => {
            resultado.current.paginaSiguiente();
        });

        expect(resultado.current.pagina).toBe(2);
    });

    it("Debe reiniciar la paginación correctamente", () => {
        const { result: resultado } = renderHook(() => usePaginacion());

        act(() => {
            resultado.current.setTotalPaginas(3);
        });

        act(() => {
            resultado.current.paginaSiguiente();
        });

        expect(resultado.current.pagina).toBe(2);

        act(() => {
            resultado.current.reiniciarPagina();
        });

        expect(resultado.current.pagina).toBe(1);
        expect(resultado.current.totalPaginas).toBe(3);
    });
});