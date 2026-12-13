import type { RefugioInput } from "../types/Refugio";
import { crearRefugioSchema } from "./refugio.schema";

export function validarRefugio(refugio: RefugioInput): string {
    const resultado = crearRefugioSchema.safeParse(refugio);

    if (!resultado.success) {
        return resultado.error.issues[0].message;
    }

    return "";
}