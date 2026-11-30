export type EstadoSolicitud =
  | "pendiente"
  | "en evaluación"
  | "aprobada"
  | "rechazada"
  | "finalizada";

export interface Solicitud {
  id: string;
  adoptanteId: string;
  animalId: string;
  refugioId: string;
  estado: EstadoSolicitud;
  respuestas: RespuestaCuestionario[];
}

export interface RespuestaCuestionario {
  pregunta: string;
  respuesta: string;
}