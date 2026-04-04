import { Card, Button } from "react-bootstrap";
import "../../styles/home.css";
import imgHero from "../../imgs/vetbanner.png";
import { FaStethoscope, FaStar, FaQuoteLeft } from "react-icons/fa";
import { MdOutlineContentPasteSearch, MdOutlineBathtub } from "react-icons/md";
import { BiInjection } from "react-icons/bi";
import { Link } from "react-router";

const Home = () => {
  return (
    <div>
      <section className="hero">
        <div className="hero-content">
          <div className="hero-text">
            <h1>CUIDADO AMOROSO PARA TUS MEJORES AMIGOS</h1>
            <p>
              Tu veterinaria de confianza con todo el amor que tus mascotas
              merecen.
            </p>

            <Button className="btn-cita">RESERVA UNA CITA →</Button>
          </div>
          <div className="hero-image">
            <div className="hero-blob"></div>
            <img src={imgHero} alt="Mascotas" />
          </div>
        </div>
      </section>
      <section className="servicios paw-bg">
        <h2 className="fw-bold">Nuestros Servicios</h2>
        <div className="servicios-container">
          <Card>
            <Card.Body>
              <MdOutlineContentPasteSearch className="text-center iconos-productos" />
              <Card.Title>Consultas</Card.Title>
              <Card.Text>Control completo de salud para tu mascota.</Card.Text>
              <Button variant="light">Ver más</Button>
            </Card.Body>
          </Card>
          <Card>
            <Card.Body>
              <BiInjection className="text-center iconos-productos" />
              <Card.Title>Vacunas</Card.Title>
              <Card.Text>Protección esencial para perros y gatos.</Card.Text>
              <Button variant="light">Ver más</Button>
            </Card.Body>
          </Card>
          <Card>
            <Card.Body>
              <FaStethoscope className="text-center iconos-productos" />
              <Card.Title>Cirugía</Card.Title>
              <Card.Text>Procedimientos seguros y profesionales.</Card.Text>
              <Button variant="light">Ver más</Button>
            </Card.Body>
          </Card>
          <Card>
            <Card.Body>
              <MdOutlineBathtub className="text-center iconos-productos" />
              <Card.Title>Estética</Card.Title>
              <Card.Text>Baño, corte y cuidado estético.</Card.Text>
              <Button variant="light">Ver más</Button>
            </Card.Body>
          </Card>
        </div>
      </section>
      <section className="productos py-5">
        <div className="container">
          <h2 className="text-center mb-4 fw-bold">Productos Destacados</h2>
          <div className="row g-4 justify-content-center">
            <article className="col-12 col-sm-6 col-md-4 col-lg-3">
              <Card className="producto-card h-100">
                <Card.Header className="producto-header">
                  <h5 className="mb-1">ALIMENTO PREMIUM</h5>
                  <p className="mb-0">Nutrición completa para perros adultos</p>
                </Card.Header>
                <Card.Img
                  variant="top"
                  src="https://images.unsplash.com/photo-1658418171785-6effc7240676?q=80&w=1740&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                  className="producto-img"
                />
                <Card.Body className="d-flex flex-column">
                  <p className="producto-precio">$13.00</p>
                  <div className=" mb-3">
                    <p>Alimento para perros adultos. Marca Premium</p>
                  </div>
                  <Button
                    as={Link}
                    to="/planes-info"
                    className="btn-producto mt-auto"
                  >
                    Ver más
                  </Button>
                </Card.Body>
              </Card>
            </article>
          </div>
        </div>
      </section>
      <section className="planes py-5">
        <div className="container">
          <hea className="text-center mb-5">
            <h2 className="fw-bold">Planes de salud para tu mascota</h2>
            <p className="text-muted">
              Protección integral para cada etapa de vida
            </p>
          </hea>
          <div className="row g-4 justify-content-center">
            <article className="col-12 col-md-6 col-lg-4">
              <div className="plan">
                <div className="header-plan">
                  <div className="edad-plan">
                    <span>
                      0 — 5 <small>años</small>
                    </span>
                  </div>
                  <div>
                    <h4 className="titulo-plan">Primeros Pasos</h4>
                  </div>
                  <p className="info">
                    Ideal para cachorros y mascotas jóvenes. Incluye vacunas,
                    controles preventivos y asesoramiento nutricional.
                  </p>
                  <ul className="features">
                    <li>
                      <span className="icon">✓</span>
                      Vacunación completa
                    </li>
                    <li>
                      <span className="icon">✓</span>
                      Chequeos periódicos
                    </li>
                    <li>
                      <span className="icon">✓</span>
                      Control de crecimiento
                    </li>
                  </ul>
                  <Button as={Link} to="/contacto" className="button">
                    Solicitar información
                  </Button>
                </div>
              </div>
            </article>
            <article className="col-12 col-md-6 col-lg-4">
              <div className="plan">
                <div className="header-plan">
                  <div className="edad-plan">
                    <div>
                      5 — 10 <small>años</small>
                    </div>
                  </div>
                  <div>
                    <h4 className="titulo-plan">Madurando</h4>
                  </div>
                  <p className="info">
                    Seguimiento integral para mascotas adultas con prevención de
                    enfermedades y cuidados especiales.
                  </p>
                  <ul className="features">
                    <li>
                      <span className="icon">✓</span>
                      Chequeos regulares
                    </li>
                    <li>
                      <span className="icon">✓</span>
                      Control de peso
                    </li>
                    <li>
                      <span className="icon">✓</span>
                      Prevención de patologías
                    </li>
                  </ul>
                  <div className="action">
                    <Button as={Link} to="/contacto" className="button">
                      Solicitar información
                    </Button>
                  </div>
                </div>
              </div>
            </article>
            <article className="col-12 col-md-6 col-lg-4">
              <div className="plan">
                <div className="header-plan">
                  <div className="edad-plan">
                    <div>
                      +10 <small>años</small>
                    </div>
                  </div>
                  <div>
                    <h4 className="titulo-plan">Adultos</h4>
                  </div>
                  <p className="info">
                    Atención especializada para mascotas senior con controles
                    frecuentes y acompañamiento continuo.
                  </p>
                  <ul className="features">
                    <li>
                      <span className="icon">✓</span>
                      Estudios preventivos
                    </li>
                    <li>
                      <span className="icon">✓</span>
                      Control geriátrico
                    </li>
                    <li>
                      <span className="icon">✓</span>
                      Seguimiento continuo
                    </li>
                  </ul>
                  <div className="action">
                    <Button as={Link} to="/planes-info" className="button">
                      Solicitar información
                    </Button>
                  </div>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>
      <section className="marcas">
        <h2 className="fw-bold mb-5">Marcas con las que trabajamos</h2>
        <div className="marcas-container">
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/thumb/a/af/Royal-Canin-Logo.svg/1280px-Royal-Canin-Logo.svg.png"
            alt="ROYAL CANIN"
          />
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/thumb/a/af/Royal-Canin-Logo.svg/1280px-Royal-Canin-Logo.svg.png"
            alt="Marca"
          />
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/thumb/a/af/Royal-Canin-Logo.svg/1280px-Royal-Canin-Logo.svg.png"
            alt="Marca"
          />
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/thumb/a/af/Royal-Canin-Logo.svg/1280px-Royal-Canin-Logo.svg.png"
            alt="Marca"
          />
        </div>
      </section>
      <section className="comentarios">
        <h2 className="fw-bold mb-2">Lo que dicen nuestros clientes</h2>
        <p className="comentarios-subtitulo">
          La confianza de nuestros clientes es nuestra mayor recompensa
        </p>
        <div className="comentarios-container">
          <Card className="comentario-card">
            <Card.Body>
              <FaQuoteLeft className="quote-icon" />
              <div className="estrellas">
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
              </div>
              <Card.Text className="comentario-texto">
                "Excelente atención para mi perrito Coco. El Dr. Pérez fue muy
                amable y profesional. Definitivamente regresaremos para sus
                próximas vacunas."
              </Card.Text>
              <div className="comentario-autor">
                <img
                  src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&auto=format&fit=crop"
                  alt="María López"
                  className="autor-img"
                />
                <div className="autor-info">
                  <h6>María López</h6>
                  <span>Dueña de Coco</span>
                </div>
              </div>
            </Card.Body>
          </Card>
          <Card className="comentario-card">
            <Card.Body>
              <FaQuoteLeft className="quote-icon" />
              <div className="estrellas">
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
              </div>
              <Card.Text className="comentario-texto">
                "Mi gatita Luna estaba muy enferma y gracias al equipo de esta
                veterinaria se recuperó completamente. Gracias por salvar a mi
                bebé."
              </Card.Text>
              <div className="comentario-autor">
                <img
                  src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&auto=format&fit=crop"
                  alt="Carlos Rodríguez"
                  className="autor-img"
                />
                <div className="autor-info">
                  <h6>Carlos Rodríguez</h6>
                  <span>Dueño de Luna</span>
                </div>
              </div>
            </Card.Body>
          </Card>
          <Card className="comentario-card">
            <Card.Body>
              <FaQuoteLeft className="quote-icon" />
              <div className="estrellas">
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
                <FaStar />
              </div>
              <Card.Text className="comentario-texto">
                "Servicio de estética increíble. Mi Firulais quedó hermoso
                después de su baño y corte. El personal es muy cariñoso con las
                mascotas."
              </Card.Text>
              <div className="comentario-autor">
                <img
                  src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=150&auto=format&fit=crop"
                  alt="Ana Martínez"
                  className="autor-img"
                />
                <div className="autor-info">
                  <h6>Ana Martínez</h6>
                  <span>Dueña de Firulais</span>
                </div>
              </div>
            </Card.Body>
          </Card>
        </div>
      </section>
      <section className="equipo">
        <h2 className="fw-bold">Nuestro equipo médico</h2>
        <p className="text-muted ">
          Conoce a nuestro equipo de profesionales dedicados a cuidar de tus
          mascotas.
        </p>
        <div className="equipo-container">
          <Card>
            <Card.Img src="https://plus.unsplash.com/premium_photo-1677165479422-bc6eb405bd21?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3Dg" />
            <Card.Body>
              <Card.Title>Dra. Ana García</Card.Title>
              <Card.Text>Especialista en felinos</Card.Text>
            </Card.Body>
          </Card>
          <Card>
            <Card.Img src="https://plus.unsplash.com/premium_photo-1677165479422-bc6eb405bd21?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3Dg" />
            <Card.Body>
              <Card.Title>Dr. Carlos Pérez</Card.Title>
              <Card.Text>Cirugía veterinaria</Card.Text>
            </Card.Body>
          </Card>
          <Card>
            <Card.Img src="https://plus.unsplash.com/premium_photo-1677165479422-bc6eb405bd21?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3Dg" />
            <Card.Body>
              <Card.Title>Dra. Laura Gómez</Card.Title>
              <Card.Text>Dermatología</Card.Text>
            </Card.Body>
          </Card>
        </div>
      </section>
    </div>
  );
};

export default Home;
