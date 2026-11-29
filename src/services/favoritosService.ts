const STORAGE_KEY = "huellas-del-sur-favoritos";

type FavoritosPorUsuario = Record<string, string[]>;

function obtenerTodosLosFavoritos(): FavoritosPorUsuario {
    const datos = localStorage.getItem(STORAGE_KEY);

    if (!datos) {
        return {};
    }

    return JSON.parse(datos) as FavoritosPorUsuario;
}

export function obtenerFavoritos(
    adoptanteId: string
): string[] {
    const favoritos = obtenerTodosLosFavoritos();

    return favoritos[adoptanteId] ?? [];
}

export function esFavorito(
    adoptanteId: string,
    animalId: string
): boolean {
    return obtenerFavoritos(adoptanteId).includes(animalId);
}

export function alternarFavorito(
    adoptanteId: string,
    animalId: string
): boolean {
    const favoritos = obtenerTodosLosFavoritos();

    const favoritosUsuario = favoritos[adoptanteId] ?? [];

    const existe = favoritosUsuario.includes(animalId);

    favoritos[adoptanteId] = existe
        ? favoritosUsuario.filter((id) => id !== animalId)
        : [...favoritosUsuario, animalId];

    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(favoritos)
    );

    return !existe;
}