import { Col, Container, Row } from "react-bootstrap";
import "../../styles/about-us.css";
const AboutUs = () => {
  return (
    <div>
      <section className="hero-sobre-nosotros">
        <Container>
          <h1>Sobre Nosotros</h1>
          <p>
            En Huellitas brindamos atención veterinaria profesional y amorosa
          </p>
        </Container>
      </section>
      <section className="seccion-historia">
        <Container>
          <Row className="align-items-center">
            <Col lg={6}>
              <div className="grid-imagenes">
                <div className="item-grid item-grande">
                  <img src="https://images.pexels.com/photos/6235233/pexels-photo-6235233.jpeg" />
                </div>
                <div className="item-grid">
                  <img src="https://images.pexels.com/photos/6235108/pexels-photo-6235108.jpeg" />
                </div>
                <div className="item-grid">
                  <img src="https://images.pexels.com/photos/4587991/pexels-photo-4587991.jpeg" />
                </div>
                <div className="item-grid item-ancho">
                  <img src="https://images.unsplash.com/photo-1632236542159-809925d85fc0" />
                </div>
              </div>
            </Col>
            <Col lg={6}>
              <h2>Nuestra Historia</h2>
              <p>
                Huellitas nació del amor por los animales y del deseo de crear
                un espacio donde cada mascota pueda recibir atención médica de
                calidad, pero también cariño y paciencia.
              </p>
              <p>
                Desde nuestros comienzos buscamos combinar tecnología
                veterinaria moderna con un trato cercano para que tanto las
                mascotas como sus dueños se sientan cómodos y seguros.
              </p>
              <p className="frase-destacada">
                "Creemos que cada mascota merece una vida larga, saludable y
                llena de amor."
              </p>
              <p>
                Hoy seguimos creciendo gracias a la confianza de nuestros
                clientes y al compromiso de nuestro equipo.
              </p>
            </Col>
          </Row>
        </Container>
      </section>
    </div>
  );
};

export default AboutUs;
