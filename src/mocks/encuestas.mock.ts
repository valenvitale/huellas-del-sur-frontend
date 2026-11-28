import type { Encuesta } from "../types/Encuesta";

export const encuestasMock: Encuesta[] = [
    {
        id: "1",
        refugioId: "1",
        nombre: "Encuesta de adopción",
        estado: "activa",
        preguntas: [
            {
                id: "1",
                encuestaId: "1",
                contenido: "¿Tenés patio?",
                obligatoria: true
            },
            {
                id: "2",
                encuestaId: "1",
                contenido: "¿Tenés otras mascotas?",
                obligatoria: false
            }
        ]
    }
];