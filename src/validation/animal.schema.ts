import { z } from "zod";

const tamanioAnimal = z.enum(["pequeno", "mediano", "grande"]);
const estadoAnimal = z.enum(["disponible", "en_proceso", "adoptado"]);

export const camposObligatoriosAnimalSchema = z.object({
    nombre: z.string().trim().min(1),
    especie: z.string().trim().min(1),
    descripcion: z.string().trim().min(1),
    refugioId: z.string().min(1)
});

export const edadAnimalSchema = z.number().min(0);

export const crearAnimalSchema = camposObligatoriosAnimalSchema.extend({
    edad: edadAnimalSchema,
    sexo: z.enum(["macho", "hembra"]),
    tamanio: tamanioAnimal,
    estado: estadoAnimal,
    raza: z.string().optional(),
    imagenUrl: z.string().optional(),
    vacunado: z.boolean().optional(),
    castrado: z.boolean().optional(),
    desparasitado: z.boolean().optional(),
    estadoSalud: z.string().optional(),
    comportamiento: z.string().optional(),
    compatibleConNinos: z.boolean().optional(),
    compatibleConPerros: z.boolean().optional(),
    compatibleConGatos: z.boolean().optional()
});

export const actualizarAnimalSchema = crearAnimalSchema;

export const filtrosAnimalSchema = z.object({
    refugioId: z.string().optional(),
    nombre: z.string().optional(),
    especie: z.string().optional(),
    tamanio: tamanioAnimal.optional(),
    estado: estadoAnimal.optional(),
    localidad: z.string().optional(),
    page: z.number().optional(),
    limit: z.number().optional()
});
