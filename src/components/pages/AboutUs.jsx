import { Col, Container, Row, Card } from "react-bootstrap";
import "../../styles/about-us.css";
import CountUp from "react-countup";
import { FaPaw, FaHeart, FaUserMd } from "react-icons/fa";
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
      <section className="seccion-contador">
        <Container>
          <Row>
            <Col md={4} className="bloque-contador">
              <h3>
                <CountUp end={500} duration={3} />+
              </h3>
              <p>Mascotas atendidas</p>
            </Col>

            <Col md={4} className="bloque-contador">
              <h3>
                <CountUp end={200} duration={3} />+
              </h3>
              <p>Cirugías realizadas</p>
            </Col>

            <Col md={4} className="bloque-contador">
              <h3>
                <CountUp end={1000} duration={3} />+
              </h3>
              <p>Clientes felices</p>
            </Col>
          </Row>
        </Container>
      </section>
      <section className="seccion-valores">
        <Container>
          <h2 className="titulo-seccion">Nuestros Valores</h2>
          <Row>
            <Col md={4}>
              <div className="tarjeta-valor">
                <FaHeart className="icono-valor" />
                <h4>Amor por los animales</h4>
                <p>
                  Cuidamos cada mascota como si fuera parte de nuestra familia.
                </p>
              </div>
            </Col>
            <Col md={4}>
              <div className="tarjeta-valor">
                <FaUserMd className="icono-valor" />
                <h4>Profesionalismo</h4>
                <p>Contamos con veterinarios altamente capacitados.</p>
              </div>
            </Col>
            <Col md={4}>
              <div className="tarjeta-valor">
                <FaPaw className="icono-valor" />
                <h4>Compromiso</h4>
                <p>Trabajamos cada día por la salud y bienestar animal.</p>
              </div>
            </Col>
          </Row>
        </Container>
      </section>
      <section className="seccion-equipo">
        <Container>
          <h2 className="titulo-seccion">Nuestro Equipo Veterinario</h2>
          <p className="d-flex justify-content-center mb-4">
            Profesionales apasionados por el cuidado y bienestar de cada mascota
          </p>
          <Row>
            <Col md={4}>
              <Card className="tarjeta-equipo">
                <div className="contenedor-foto">
                  <Card.Img src="https://images.pexels.com/photos/6235241/pexels-photo-6235241.jpeg" />
                </div>
                <Card.Body>
                  <Card.Title>Dra. Laura Gómez</Card.Title>
                  <span className="especialidad">Clínica felina</span>
                  <Card.Text>
                    Especialista en medicina preventiva y cuidado de gatos.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
            <Col md={4}>
              <Card className="tarjeta-equipo">
                <div className="contenedor-foto">
                  <Card.Img src="https://images.pexels.com/photos/6235241/pexels-photo-6235241.jpeg" />
                </div>
                <Card.Body>
                  <Card.Title>Dr. Martín López</Card.Title>
                  <span className="especialidad">Cirugía veterinaria</span>
                  <Card.Text>
                    Experto en cirugía y tratamientos avanzados.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>

            <Col md={4}>
              <Card className="tarjeta-equipo">
                <div className="contenedor-foto">
                  <Card.Img src="https://images.pexels.com/photos/6235241/pexels-photo-6235241.jpeg" />
                </div>

                <Card.Body>
                  <Card.Title>Dra. Sofía Pérez</Card.Title>
                  <span className="especialidad">Diagnóstico</span>
                  <Card.Text>
                    Especialista en diagnóstico clínico y estudios veterinarios.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>
    </div>
  );
};

export default AboutUs;
