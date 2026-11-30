import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

type Rol = "adoptante" | "refugio" | "administrador";

interface RutaProtegidaProps {
    children: ReactNode;
    rolesPermitidos?: Rol[];
}

export default function RutaProtegida({
    children,
    rolesPermitidos,
}: RutaProtegidaProps) {
    const { usuario, autenticado } = useAuth();

    if (!autenticado || !usuario) {
        return <Navigate to="/login" replace />;
    }

    if (
        rolesPermitidos &&
        !rolesPermitidos.includes(usuario.rol)
    ) {
        return <Navigate to="/perfil" replace />;
    }

    return <>{children}</>;
}