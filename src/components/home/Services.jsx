import { Card, Button } from "react-bootstrap";
import { FaStethoscope } from "react-icons/fa";
import { MdOutlineContentPasteSearch, MdOutlineBathtub } from "react-icons/md";
import { BiInjection } from "react-icons/bi";
import { Link } from "react-router";

const Services = () => {
  return (
    <section className="servicios paw-bg">
      <h2 className="fw-bold">Nuestros Servicios</h2>
      <div className="servicios-container">
        <Card>
          <Card.Body>
            <MdOutlineContentPasteSearch className="iconos-productos" />
            <Card.Title>Consultas</Card.Title>
            <Card.Text>Control completo de salud.</Card.Text>
            <Button as={Link} to="/servicios" className="btn-plan">
              Ver mas
            </Button>
          </Card.Body>
        </Card>
        <Card>
          <Card.Body>
            <BiInjection className="iconos-productos" />
            <Card.Title>Vacunas</Card.Title>
            <Card.Text>Protección esencial.</Card.Text>
            <Button as={Link} to="/servicios" className="btn-plan">
              Ver mas
            </Button>
          </Card.Body>
        </Card>
        <Card>
          <Card.Body>
            <FaStethoscope className="iconos-productos" />
            <Card.Title>Cirugía</Card.Title>
            <Card.Text>Procedimientos seguros.</Card.Text>
            <Button as={Link} to="/servicios" className="btn-plan">
              Ver mas
            </Button>
          </Card.Body>
        </Card>
        <Card>
          <Card.Body>
            <MdOutlineBathtub className="iconos-productos" />
            <Card.Title>Estética</Card.Title>
            <Card.Text>Baño y corte.</Card.Text>
            <Button as={Link} to="/servicios" className="btn-plan">
              Ver mas
            </Button>
          </Card.Body>
        </Card>
      </div>
    </section>
  );
};

export default Services;
