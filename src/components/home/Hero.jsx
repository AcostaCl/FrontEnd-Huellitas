import { Button } from "react-bootstrap";
import imgHero from "../../imgs/vetbanner.png";

const Hero = () => {
  return (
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
  );
};

export default Hero;
