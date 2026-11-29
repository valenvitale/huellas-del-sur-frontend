import type { AnimalCatalogo } from "../../types/Animal";

export const luna: AnimalCatalogo = {
    id: "1",
    refugioId: "1",
    nombre: "Luna",
    especie: "perro",
    raza: "Mestiza",
    edad: 2,
    sexo: "hembra",
    tamanio: "mediano",
    descripcion: "Una perrita cariñosa.",
    imagenUrl: "/imagenes/animales/luna.png",
    estado: "disponible",
    fechaCreacion: "2026-11-01",
    fechaActualizacion: "2026-11-01",
    refugio: {
        id: "1",
        nombre: "Refugio Patitas Felices",
        localidad: "Bahía Blanca",
    },
};

export const simon: AnimalCatalogo = {
    ...luna,
    id: "2",
    nombre: "Simón",
    especie: "gato",
    raza: "Mestizo",
    edad: 1,
    sexo: "macho",
    tamanio: "pequeno",
    imagenUrl: "/imagenes/animales/simon.png",
    estado: "en_proceso",
};