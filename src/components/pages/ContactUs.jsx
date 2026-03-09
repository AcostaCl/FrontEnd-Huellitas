import { Container, Row, Col } from "react-bootstrap";
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from "react-icons/fa";

const ContactUs = () => {
  return (
    <div>
      <section className="hero-contacto">
        <Container>
          <h1>Contacto</h1>
          <p>Estamos para ayudarte con cualquier consulta sobre tu mascota</p>
        </Container>
      </section>
      <section className="seccion-contacto">
        <Container>
          <Row>
            <Col md={6} className="info-contacto">
              <h2 className="titulo-seccion">Contactanos</h2>
              <p>
                Si tenés alguna consulta o querés sacar un turno para tu
                mascota, podés escribirnos. Nuestro equipo te responderá lo
                antes posible.
              </p>
              <ul className="lista-contacto">
                <li>
                  <FaMapMarkerAlt className="icono-contacto" />
                  <div>
                    <strong>Dirección</strong>
                    <p>San Miguel de Tucumán, Argentina</p>
                  </div>
                </li>
                <li>
                  <FaPhoneAlt className="icono-contacto" />
                  <div>
                    <strong>Teléfono</strong>
                    <p>(381) 7830 1234</p>
                  </div>
                </li>
                <li>
                  <FaEnvelope className="icono-contacto" />
                  <div>
                    <strong>Email</strong>
                    <p>vethuellitas@gmail.com</p>
                  </div>
                </li>
              </ul>
            </Col>
          </Row>
        </Container>
      </section>
    </div>
  );
};

export default ContactUs;
