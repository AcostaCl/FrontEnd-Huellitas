import { Container, Button } from "react-bootstrap";
import { Link } from "react-router";
import "../../styles/error404.css";

const Error404 = () => {
  return (
    <div className="error404-container">
      <Container className="error404-content text-center">
        <Button as={Link} to="/" className="error404-btn">
          Volver al inicio
        </Button>
      </Container>
    </div>
  );
};

export default Error404;
