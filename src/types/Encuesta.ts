import type { Pregunta } from "./Pregunta";

export type EstadoEncuesta = "activa" | "inactiva";

export interface Encuesta{
    id: string;
    refugioId: string;
    nombre: string;
    estado: EstadoEncuesta;
    preguntas: Pregunta[]
}