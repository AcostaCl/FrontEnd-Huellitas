import { Container, Nav, Navbar } from "react-bootstrap";
import { Link } from "react-router";
import "../../styles/menu.css";
import logo from "../../assets/logovet.png";
const Menu = () => {
  return (
    <Navbar expand="lg" className="vet-navbar">
      <Container className="vet-container">
        <Navbar.Brand as={Link} to="/" className="vet-brand">
          <img
            src={logo}
            alt="Logo Huellitas Vet"
            className=" img-fluid"
            width={140}
          />
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="main-navbar" />
        <Navbar.Collapse id="main-navbar">
          <Nav className="md-auto vet-nav">
            <Nav.Link as={Link} to="/">
              Inicio
            </Nav.Link>
            <Nav.Link as={Link} to="/acerca-de">
              Acerca de
            </Nav.Link>
            <Nav.Link as={Link} to="/admin">
              Administrador
            </Nav.Link>
            <Nav.Link as={Link} to="/pacientes">
              Pacientes
            </Nav.Link>
            <Nav.Link as={Link} to="/turnos">
              Turnos
            </Nav.Link>
          </Nav>
          <div className="vet-botones">
            <Link to="/registro" className="vet-outline">
              Registrarse
            </Link>
            <Link to="/login" className="vet-buttom">
              Iniciar Sesión
            </Link>
          </div>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Menu;
