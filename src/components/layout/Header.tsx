import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { useAuth } from "../../hooks/useAuth";
import logo from "../../assets/logo.png";

export default function Header() {
    const { usuario, autenticado, logout } = useAuth();
    const navigate = useNavigate();

    const [menuAbierto, setMenuAbierto] = useState(false);

    function cerrarMenu() {
        setMenuAbierto(false);
    }

    function cerrarSesion() {
        cerrarMenu();
        logout();
        navigate("/login", { replace: true });
    }

    return (
        <header className="site-header">
            <div className="header-content">
                <NavLink
                    to="/"
                    className="brand"
                    onClick={cerrarMenu}
                >
                    <img
                        src={logo}
                        alt="Logo Huellas del Sur"
                        className="brand-logo"
                    />
                    <span>Huellas del Sur</span>
                </NavLink>

                <button
                    type="button"
                    className="header-menu-toggle"
                    aria-label={
                        menuAbierto
                            ? "Cerrar menú"
                            : "Abrir menú"
                    }
                    aria-expanded={menuAbierto}
                    aria-controls="navegacion-principal"
                    onClick={() => setMenuAbierto(!menuAbierto)}
                >
                    {menuAbierto ? <X size={26} /> : <Menu size={26} />}
                </button>

                <nav
                    id="navegacion-principal"
                    aria-label="Navegación principal"
                    className={menuAbierto ? "nav-abierto" : ""}
                    onKeyDown={(event) => {
                        if (event.key === "Escape") {
                            cerrarMenu();
                        }
                    }}
                >
                    <NavLink to="/" end onClick={cerrarMenu}>
                        Inicio
                    </NavLink>

                    <NavLink to="/animales" onClick={cerrarMenu}>
                        Animales
                    </NavLink>

                    <NavLink to="/refugios" onClick={cerrarMenu}>
                        Refugios
                    </NavLink>

                    {autenticado && usuario ? (
                        <>
                            {/* Dashboard de usuario autenticado */}
                            <NavLink
                                to="/dashboard"
                                onClick={cerrarMenu}
                            >
                                Dashboard
                            </NavLink>

                            {/* Navegación del adoptante */}
                            {usuario.rol === "adoptante" && (
                                <>
                                    <NavLink
                                        to="/mis-favoritos"
                                        onClick={cerrarMenu}
                                    >
                                        Mis favoritos
                                    </NavLink>

                                    <NavLink
                                        to="/mis-solicitudes"
                                        onClick={cerrarMenu}
                                    >
                                        Mis solicitudes
                                    </NavLink>
                                </>
                            )}

                            {/* Navegación del refugio */}
                            {usuario.rol === "refugio" && (
                                <>
                                    <NavLink
                                        to="/refugio/solicitudes"
                                        onClick={cerrarMenu}
                                    >
                                        Solicitudes
                                    </NavLink>

                                    <NavLink
                                        to="/refugio/encuestas"
                                        onClick={cerrarMenu}
                                    >
                                        Encuestas
                                    </NavLink>
                                </>
                            )}

                            {/* Navegación del administrador */}
                            {usuario.rol === "administrador" && (
                                <NavLink
                                    to="/admin"
                                    onClick={cerrarMenu}
                                >
                                    Administración
                                </NavLink>
                            )}

                            {/* Perfil de usuario */}
                            <NavLink
                                to="/perfil"
                                className="header-profile"
                                onClick={cerrarMenu}
                            >
                                <span className="header-avatar">
                                    {usuario.nombre.charAt(0).toUpperCase()}
                                </span>
                                Mi perfil
                            </NavLink>

                            <button
                                type="button"
                                className="header-logout"
                                onClick={cerrarSesion}
                            >
                                Cerrar sesión
                            </button>
                        </>
                    ) : (
                        <NavLink
                            to="/login"
                            onClick={cerrarMenu}
                        >
                            Ingresar
                        </NavLink>
                    )}
                </nav>
            </div>
        </header>
    );
}