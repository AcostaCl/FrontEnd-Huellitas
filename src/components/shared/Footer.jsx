import { Col, Container, Row } from "react-bootstrap";
import logo2 from "../../assets/logo2vet.png";
import { FaFacebookF, FaInstagram, FaTwitter } from "react-icons/fa";
import { Link } from "react-router";
import "../../styles/footer.css";

const Footer = () => {
  return (
    <footer className="vet-footer">
      <Container>
        <Row className="footer-content gy-4">
          <Col
            lg={4}
            md={4}
            sm={12}
            className="footer-brand text-center text-md-start"
          >
            <img
              src={logo2}
              alt="Logo Veterinaria Huellitas"
              width={120}
              className="mb-3"
            />

            <div className="footer-social justify-content-center justify-content-md-start">
              <a href="#">
                <FaFacebookF />
              </a>

              <a href="#">
                <FaInstagram />
              </a>

              <a href="#">
                <FaTwitter />
              </a>
            </div>
          </Col>
          <Col lg={4} md={4} sm={12} className="text-center text-md-start">
            <h3 className="footer-titulo">Navegación</h3>

            <ul className="footer-links list-unstyled">
              <li>
                <Link to="/">Inicio</Link>
              </li>

              <li>
                <Link to="/acerca-de">Acerca de</Link>
              </li>

              <li>
                <Link to="/contacto">Contacto</Link>
              </li>

              <li>
                <Link to="/trabaja-con-nosotros">Trabaja con nosotros</Link>
              </li>
            </ul>
          </Col>
          <Col
            lg={4}
            md={4}
            sm={12}
            className="footer-contact text-center text-md-start"
          >
            <h3 className="footer-titulo">Contacto</h3>

            <p>123 Calle Principal, Tucumán, Argentina</p>
            <p>Tel: +54 381 123-4567</p>
            <p>Email: info@veterinaria.com</p>
          </Col>
        </Row>

        <hr />

        <Row>
          <Col className="text-center">
            <p className="mb-0">
              © 2026 Huellitas. Todos los derechos reservados.
            </p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;
