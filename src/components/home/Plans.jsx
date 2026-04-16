import { Button } from "react-bootstrap";
import { Link } from "react-router";

const Plans = () => {
  return (
    <section className="planes py-5">
      <div className="container">
        <div className="text-center mb-5">
          <h2 className="fw-bold">Planes de salud para tu mascota</h2>
          <p className="text-muted">
            Protección integral para cada etapa de vida
          </p>
        </div>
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
                    <span className="icon">✓</span> Vacunación completa
                  </li>
                  <li>
                    <span className="icon">✓</span> Chequeos periódicos
                  </li>
                  <li>
                    <span className="icon">✓</span> Control de crecimiento
                  </li>
                </ul>
                <Button as={Link} to="/contacto" className="btn-plan">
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
                    <span className="icon">✓</span> Chequeos regulares
                  </li>
                  <li>
                    <span className="icon">✓</span> Control de peso
                  </li>
                  <li>
                    <span className="icon">✓</span> Prevención de patologías
                  </li>
                </ul>
                <div className="action">
                  <Button as={Link} to="/contacto" className="btn-plan">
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
                    <span className="icon">✓</span> Estudios preventivos
                  </li>
                  <li>
                    <span className="icon">✓</span> Control geriátrico
                  </li>
                  <li>
                    <span className="icon">✓</span> Seguimiento continuo
                  </li>
                </ul>
                <div className="action">
                  <Button as={Link} to="/contacto" className="btn-plan">
                    Solicitar información
                  </Button>
                </div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
};

export default Plans;
