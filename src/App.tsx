import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import PageContainer from "./components/layout/PageContainer";
import Home from "./pages/Home";
import Refugios from "./pages/Refugios";
import RefugioDetalle from "./pages/RefugioDetalle";
import FormularioRefugio from "./components/refugios/FormularioRefugio";
import Login from "./pages/Login";
import Registro from "./pages/Registro";
import RecuperarPassword from "./pages/RecuperarPassword";
import Perfil from "./pages/Perfil";
import Animales from "./pages/Animales";
import AnimalDetalle from "./pages/AnimalDetalle";
import AnimalNuevo from "./pages/AnimalNuevo";
import AnimalEditar from "./pages/AnimalEditar";
import SolicitudesRefugio from "./pages/SolicitudesRefugio";
import EncuestasRefugio from "./pages/EncuestasRefugio";
import Dashboard from "./pages/Dashboard";
import Admin from "./pages/Admin";
import Usuarios from "./pages/Usuarios";
import SolicitarAdopcion from "./pages/SolicitarAdopcion";
import MisSolicitudes from "./pages/MisSolicitudes";
import MisFavoritos from "./pages/MisFavoritos";

function App() {
  return (
    <BrowserRouter>
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <Header />

        <PageContainer>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/refugios" element={<Refugios />} />
            <Route path="/refugios/:id" element={<RefugioDetalle />} />
            <Route path="/refugios/nuevo" element={<FormularioRefugio />} />
            <Route path="/refugios/:id/editar" element={<FormularioRefugio />} />
            <Route path="/login" element={<Login />} />
            <Route path="/registro" element={<Registro />} />
            <Route
              path="/recuperar-password"
              element={<RecuperarPassword />}
            />
            <Route path="/perfil" element={<Perfil />} />
            <Route path="/animales" element={<Animales />} />
            <Route path="/animales/nuevo" element={<AnimalNuevo />} />
            <Route path="/animales/:id" element={<AnimalDetalle />} />
            <Route path="/animales/:id/editar" element={<AnimalEditar />} />
            <Route path="/refugio/solicitudes" element={<SolicitudesRefugio />} />
            <Route path="/refugio/encuestas" element={<EncuestasRefugio />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/admin" element={<Admin />} />
            <Route path="/usuarios" element={<Usuarios />} />
            <Route path="/animales/:id/solicitar-adopcion" element={<SolicitarAdopcion />} />
            <Route path="/mis-solicitudes" element={<MisSolicitudes />} />
            <Route path="/mis-favoritos" element={<MisFavoritos />} />
          </Routes>
        </PageContainer>

        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;