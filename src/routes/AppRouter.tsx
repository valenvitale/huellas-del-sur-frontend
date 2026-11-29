import { Routes, Route } from "react-router-dom";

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

export default function AppRouter() {
    return (
        <Routes>
            {/* Inicio */}
            <Route path="/" element={<Home />} />

            {/* Autenticación y perfil */}
            <Route path="/login" element={<Login />} />
            <Route path="/registro" element={<Registro />} />
            <Route
                path="/recuperar-password"
                element={<RecuperarPassword />}
            />
            <Route path="/perfil" element={<Perfil />} />

            {/* Animales */}
            <Route path="/animales" element={<Animales />} />
            <Route path="/animales/nuevo" element={<AnimalNuevo />} />
            <Route path="/animales/:id" element={<AnimalDetalle />} />
            <Route
                path="/animales/:id/editar"
                element={<AnimalEditar />}
            />

            {/* Refugios */}
            <Route path="/refugios" element={<Refugios />} />
            <Route
                path="/refugios/nuevo"
                element={<FormularioRefugio />}
            />
            <Route
                path="/refugios/:id"
                element={<RefugioDetalle />}
            />
            <Route
                path="/refugios/:id/editar"
                element={<FormularioRefugio />}
            />

            {/* Gestión del refugio */}
            <Route
                path="/refugio/solicitudes"
                element={<SolicitudesRefugio />}
            />
            <Route
                path="/refugio/encuestas"
                element={<EncuestasRefugio />}
            />

            {/* Gestión del adoptante */}
            <Route
                path="/animales/:id/solicitar-adopcion"
                element={<SolicitarAdopcion />}
            />
            <Route
                path="/mis-solicitudes"
                element={<MisSolicitudes />}
            />
            <Route
                path="/mis-favoritos"
                element={<MisFavoritos />}
            />
        </Routes>
    );
}