import { Routes, Route } from "react-router-dom";
import RutaProtegida from "./RutaProtegida";

import Home from "../pages/Home";
import Refugios from "../pages/Refugios";
import RefugioDetalle from "../pages/RefugioDetalle";
import FormularioRefugio from "../components/refugios/FormularioRefugio";

import Login from "../pages/Login";
import Registro from "../pages/Registro";
import RecuperarPassword from "../pages/RecuperarPassword";
import Perfil from "../pages/Perfil";

import Animales from "../pages/Animales";
import AnimalDetalle from "../pages/AnimalDetalle";
import AnimalNuevo from "../pages/AnimalNuevo";
import AnimalEditar from "../pages/AnimalEditar";

import SolicitudesRefugio from "../pages/SolicitudesRefugio";
import EncuestasRefugio from "../pages/EncuestasRefugio";

import SolicitarAdopcion from "../pages/SolicitarAdopcion";
import MisSolicitudes from "../pages/MisSolicitudes";
import MisFavoritos from "../pages/MisFavoritos";

import NotFound from "../pages/NotFound";

import Dashboard from "../pages/Dashboard";
import Admin from "../pages/Admin";
import Usuarios from "../pages/Usuarios";

export default function AppRouter() {
    return (
        <Routes>
            {/* Rutas públicas */}

            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/registro" element={<Registro />} />

            <Route
                path="/recuperar-password"
                element={<RecuperarPassword />}
            />

            <Route path="/animales" element={<Animales />} />
            <Route path="/animales/:id" element={<AnimalDetalle />} />

            <Route path="/refugios" element={<Refugios />} />
            <Route path="/refugios/:id" element={<RefugioDetalle />} />

            {/* Perfil de usuario autenticado */}

            <Route
                path="/perfil"
                element={
                    <RutaProtegida>
                        <Perfil />
                    </RutaProtegida>
                }
            />

            {/* Gestión de animales */}

            <Route
                path="/animales/nuevo"
                element={
                    <RutaProtegida
                        rolesPermitidos={["refugio", "administrador"]}
                    >
                        <AnimalNuevo />
                    </RutaProtegida>
                }
            />

            <Route
                path="/animales/:id/editar"
                element={
                    <RutaProtegida
                        rolesPermitidos={["refugio", "administrador"]}
                    >
                        <AnimalEditar />
                    </RutaProtegida>
                }
            />

            {/* Gestión de refugios */}

            <Route
                path="/refugios/nuevo"
                element={
                    <RutaProtegida rolesPermitidos={["administrador"]}>
                        <FormularioRefugio />
                    </RutaProtegida>
                }
            />

            <Route
                path="/refugios/:id/editar"
                element={
                    <RutaProtegida
                        rolesPermitidos={["refugio", "administrador"]}
                    >
                        <FormularioRefugio />
                    </RutaProtegida>
                }
            />

            {/* Rutas exclusivas del refugio */}

            <Route
                path="/refugio/solicitudes"
                element={
                    <RutaProtegida rolesPermitidos={["refugio"]}>
                        <SolicitudesRefugio />
                    </RutaProtegida>
                }
            />

            <Route
                path="/refugio/encuestas"
                element={
                    <RutaProtegida rolesPermitidos={["refugio"]}>
                        <EncuestasRefugio />
                    </RutaProtegida>
                }
            />

            {/* Rutas exclusivas del adoptante */}

            <Route
                path="/animales/:id/solicitar-adopcion"
                element={
                    <RutaProtegida rolesPermitidos={["adoptante"]}>
                        <SolicitarAdopcion />
                    </RutaProtegida>
                }
            />

            <Route
                path="/mis-solicitudes"
                element={
                    <RutaProtegida rolesPermitidos={["adoptante"]}>
                        <MisSolicitudes />
                    </RutaProtegida>
                }
            />

            <Route
                path="/mis-favoritos"
                element={
                    <RutaProtegida rolesPermitidos={["adoptante"]}>
                        <MisFavoritos />
                    </RutaProtegida>
                }
            />

            {/* Dashboard de usuario autenticado */}
            <Route
                path="/dashboard"
                element={
                    <RutaProtegida>
                        <Dashboard />
                    </RutaProtegida>
                }
            />

            {/* Administración */}

            <Route
                path="/admin"
                element={
                    <RutaProtegida rolesPermitidos={["administrador"]}>
                        <Admin />
                    </RutaProtegida>
                }
            />

            <Route
                path="/usuarios"
                element={
                    <RutaProtegida rolesPermitidos={["administrador"]}>
                        <Usuarios />
                    </RutaProtegida>
                }
            />

            {/* Página no encontrada */}
            <Route path="*" element={<NotFound />} />
        </Routes>
    );
}