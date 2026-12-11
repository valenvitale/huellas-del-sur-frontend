import type { RefugioInput } from "../types/Refugio";

export function validarRefugio(refugio: RefugioInput): string {
    if (!refugio.nombre.trim()) {
        return "El nombre es obligatorio.";
    }

    if (!refugio.direccion.trim()) {
        return "La dirección es obligatoria.";
    }

    if (!refugio.localidad.trim()) {
        return "La localidad es obligatoria.";
    }

    if (!refugio.telefono.trim()) {
        return "El teléfono es obligatorio.";
    }

    const telefonoValido = /^[0-9+()\s-]+$/;

    if (
        !telefonoValido.test(refugio.telefono) ||
        refugio.telefono.replace(/\D/g, "").length < 7
    ) {
        return "Ingresá un teléfono válido.";
    }

    const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (
        refugio.email?.trim() &&
        !emailValido.test(refugio.email.trim())
    ) {
        return "Ingresá un email válido.";
    }

    if (!refugio.descripcion.trim()) {
        return "La descripción es obligatoria.";
    }
    
    return "";
}