import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { obtenerUsuarios } from "../services/authService";
import type { RolUsuario } from "../types/Usuario";
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";

import "../styles/Usuarios.css";

export default function Usuarios() {
    const navigate = useNavigate();
    const { usuario, autenticado } = useAuth();

    const [busqueda, setBusqueda] = useState("");
    const [rol, setRol] = useState<RolUsuario | "">("");

    if (!autenticado || !usuario) {
        return <Navigate to="/login" replace />;
    }

    if (usuario.rol !== "administrador") {
        return <Navigate to="/" replace />;
    }

    const usuarios = obtenerUsuarios();

    const usuariosFiltrados = usuarios.filter((u) => {
        const texto = busqueda.trim().toLowerCase();

        const coincideBusqueda =
            u.nombre.toLowerCase().includes(texto) ||
            u.email.toLowerCase().includes(texto);

        const coincideRol = !rol || u.rol === rol;

        return coincideBusqueda && coincideRol;
    });

    return (
        <section className="usuarios-page">
            <header className="usuarios-heading">
                <h1>Gestión de usuarios</h1>
                <p>
                    Consultá los usuarios registrados en Huellas del Sur.
                </p>
            </header>

            <div className="usuarios-filtros">
                <Input
                    label="Buscar usuario"
                    placeholder="Nombre o correo electrónico..."
                    value={busqueda}
                    onChange={(e) => setBusqueda(e.target.value)}
                />

                <div className="usuarios-filtro-rol">
                    <label htmlFor="rol">Rol</label>

                    <select
                        id="rol"
                        value={rol}
                        onChange={(e) =>
                            setRol(e.target.value as RolUsuario | "")
                        }
                    >
                        <option value="">Todos los roles</option>
                        <option value="adoptante">Adoptante</option>
                        <option value="refugio">Refugio</option>
                        <option value="administrador">Administrador</option>
                    </select>
                </div>

                <Button
                    variant="secondary"
                    onClick={() => {
                        setBusqueda("");
                        setRol("");
                    }}
                >
                    Restablecer filtros
                </Button>
            </div>

            <p className="usuarios-resultados">
                {usuariosFiltrados.length}{" "}
                {usuariosFiltrados.length === 1
                    ? "usuario encontrado"
                    : "usuarios encontrados"}
            </p>

            {usuariosFiltrados.length === 0 ? (
                <div className="usuarios-mensaje">
                    <p>No se encontraron usuarios.</p>
                </div>
            ) : (
                <div className="usuarios-tabla-container">
                    <table className="usuarios-tabla">
                        <thead>
                            <tr>
                                <th>Nombre</th>
                                <th>Email</th>
                                <th>Teléfono</th>
                                <th>Rol</th>
                            </tr>
                        </thead>

                        <tbody>
                            {usuariosFiltrados.map((u) => (
                                <tr key={u.id}>
                                    <td>{u.nombre}</td>
                                    <td>{u.email}</td>
                                    <td>{u.telefono}</td>
                                    <td>
                                        <span
                                            className={`usuario-rol usuario-rol-${u.rol}`}
                                        >
                                            {u.rol}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            <div className="usuarios-acciones">
                <Button
                    variant="secondary"
                    onClick={() => navigate("/admin")}
                >
                    Volver a administración
                </Button>
            </div>
        </section>
    );
}