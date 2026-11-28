export type EstadoAnimal =
    | "disponible"
    | "en_proceso"
    | "adoptado";

export type SexoAnimal = "macho" | "hembra";

export type TamanioAnimal =
    | "pequeno"
    | "mediano"
    | "grande";

export interface Animal {
    id: string;
    refugioId: string;
    nombre: string;
    especie: string;
    raza?: string;
    edad: number;
    sexo: SexoAnimal;
    tamanio: TamanioAnimal;
    descripcion: string;
    // Salud
    vacunado?: boolean;
    castrado?: boolean;
    desparasitado?: boolean;
    estadoSalud?: string;
    // Comportamiento y compatibilidad
    comportamiento?: string;
    compatibleConNinos?: boolean;
    compatibleConPerros?: boolean;
    compatibleConGatos?: boolean;
    // Imagen
    imagenUrl?: string;
    // Estado y fechas
    estado: EstadoAnimal;
    fechaCreacion: string;
    fechaActualizacion: string;
}

export interface AnimalCatalogo extends Animal {
    refugio: {
        id: string;
        nombre: string;
        localidad: string;
    } | null;
}

export interface FiltrosAnimales {
    refugioId?: string;
    nombre?: string;
    especie?: string;
    tamanio?: TamanioAnimal;
    estado?: EstadoAnimal;
    localidad?: string;
    page?: number;
    limit?: number;
}

export interface AnimalesResponse {
    msg: string;
    code: number;
    data: {
        animales: AnimalCatalogo[];
        pagination: {
            page: number;
            limit: number;
            total: number;
            totalPages: number;
        };
    };
}

// Datos necesarios para crear o editar un animal
export type DatosAnimal = Omit<
    Animal,
    "id" | "fechaCreacion" | "fechaActualizacion"
>;

// Respuesta de detalle, creación y edición
export interface AnimalResponse {
    msg: string;
    code: number;
    data: {
        animal: AnimalCatalogo;
    };
}

// Respuesta de eliminación
export interface EliminarAnimalResponse {
    msg: string;
    code: number;
    data: null;
}