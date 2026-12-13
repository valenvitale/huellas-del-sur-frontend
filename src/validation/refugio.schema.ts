import { z } from "zod";

// Validación de textos obligatorios
const textoObligatorio = (mensaje: string) =>
    z.string().trim().min(1, mensaje);

// Validación del teléfono
const telefonoSchema = textoObligatorio("El teléfono es obligatorio.")
    .refine(
        (valor) =>
            /^[0-9+()\s-]+$/.test(valor) &&
            valor.replace(/\D/g, "").length >= 7,
        "Ingresá un teléfono válido."
    );

// Validación del email opcional
const emailSchema = z.string()
    .trim()
    .refine(
        (valor) =>
            valor === "" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valor),
        "Ingresá un email válido."
    )
    .optional();

// Esquema para crear un refugio
export const crearRefugioSchema = z.object({
    nombre: textoObligatorio("El nombre es obligatorio."),
    direccion: textoObligatorio("La dirección es obligatoria."),
    localidad: textoObligatorio("La localidad es obligatoria."),
    telefono: telefonoSchema,
    email: emailSchema,
    descripcion: textoObligatorio("La descripción es obligatoria."),
    estado: z.enum(["activo", "inactivo"], {
        error: "El estado del refugio es inválido."
    })
});

// Esquema para actualizar un refugio
export const actualizarRefugioSchema = crearRefugioSchema;

// Esquema para filtros, paginación y ordenamiento
export const filtrosRefugioSchema = z.object({
    nombre: z.string().optional(),
    localidad: z.string().optional(),
    page: z.number().int().positive().optional(),
    limit: z.number().int().positive().optional(),
    sortBy: z.enum(["nombre", "localidad"]).optional(),
    order: z.enum(["asc", "desc"]).optional()
});