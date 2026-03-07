import "./App.css";
import Inicio from "../src/components/pages/Home";
import Administrador from "../src/components/pages/Admin";
import AcercaDe from "../src/components/pages/AboutUs";
import Error404 from "../src/components/pages/Error404";
import Contacto from "../src/components/pages/ContactUs";
import Login from "../src/components/pages/Login";
import Menu from "../src/components/shared/Menu";
import Footer from "../src/components/shared/Footer";
import Pacientes from "../src/components/pages/Patients";
import Turnos from "../src/components/pages/Appointments";
import Registro from "../src/components/pages/Register";
import { BrowserRouter, Route, Routes } from "react-router";
function App() {
  return (
    <>
      <BrowserRouter>
        <Menu></Menu>
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/acerca-de" element={<AcercaDe />} />
          <Route path="/contacto" element={<Contacto />} />
          <Route path="/login" element={<Login />} />
          <Route path="/admin" element={<Administrador />} />
          <Route path="/pacientes" element={<Pacientes />} />
          <Route path="/turnos" element={<Turnos />} />
          <Route path="*" element={<Error404 />} />
          <Route path="/registro" element={<Registro />} />
        </Routes>
        <Footer></Footer>
      </BrowserRouter>
    </>
  );
}

export default App;
