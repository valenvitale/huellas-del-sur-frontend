export function obtenerMensajeError(
    error: unknown,
    mensajeAlternativo: string
): string {
    if (error instanceof Error && error.message.trim()) {
        return error.message;
    }

    return mensajeAlternativo;
}