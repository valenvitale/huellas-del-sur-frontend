import type { Solicitud } from "../types/Solicitud";

export const solicitudesMock: Solicitud[] = [
  {
    id: "1",
    adoptanteId: "1",
    animalId: "1",
    refugioId: "1",
    estado: "pendiente",
    respuestas: [
      {
        pregunta: "¿Tenés patio?",
        respuesta: "Sí, tengo un patio cerrado."
      },
      {
        pregunta: "¿Tenés otras mascotas?",
        respuesta: "No."
      }
    ]
  },
  {
    id: "2",
    adoptanteId: "1",
    animalId: "2",
    refugioId: "1",
    estado: "en evaluación",
    respuestas: [
      {
        pregunta: "¿Tenés patio?",
        respuesta: "Sí, tengo un patio cerrado."
      },
      {
        pregunta: "¿Tenés otras mascotas?",
        respuesta: "No."
      }
    ]
  },
  {
    id: "3",
    adoptanteId: "1",
    animalId: "9",
    refugioId: "1",
    estado: "pendiente",
    respuestas: [
      {
        pregunta: "¿Tenés patio?",
        respuesta: "Sí, tengo un patio cerrado."
      },
      {
        pregunta: "¿Tenés otras mascotas?",
        respuesta: "No."
      }
    ]
  }
];