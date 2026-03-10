import { Container, Row, Col } from "react-bootstrap";
import loginLogo from "../../assets/logo2vet.png";

const Login = () => {
  return (
    <section className="contenedor-login">
      <Container fluid className="h-100">
        <Row className="h-100">
          <Col md={6} className="panel-izquierdo">
            <div className="info-login"></div>
          </Col>
          <img src={loginLogo} alt="Logo veterinaria" width={250} />
          <Col md={6} className="panel-formulario">
            <div className="tarjeta-login">
              <div className="encabezado-login">
                <h2>Bienvenido</h2>
                <p className="text-muted">Inicia sesión para continuar</p>
              </div>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default Login;
