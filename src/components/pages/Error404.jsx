import { Container, Button } from "react-bootstrap";
import { Link } from "react-router";
import gato404 from "../../imgs/error404.jpg";
import "../../styles/error404.css";

const Error404 = () => {
  return (
    <div className="error-page">
      <img
        src={gato404}
        alt="Página no encontrada"
        className="error-background"
      />

      <Container className="error-content">
        <Button as={Link} to="/" className="btn-home">
          Volver al inicio
        </Button>
      </Container>
    </div>
  );
};

export default Error404;
