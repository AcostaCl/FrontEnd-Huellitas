import { useForm } from "react-hook-form";
import { Container, Row, Col, Form } from "react-bootstrap";
import { FaUserAlt, FaLock } from "react-icons/fa";
import Swal from "sweetalert2";
import "../../styles/login.css";
import loginLogo from "../../assets/logo2vet.png";

const Login = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const manejarLogin = (datos) => {
    console.log("Datos del login:", datos);

    Swal.fire({
      title: "Inicio de sesión exitoso",
      text: `Bienvenido`,
      icon: "success",
      confirmButtonText: "Continuar",
      confirmButtonColor: "#2c7da0",
    });
  };

  const mostrarError = () => {
    Swal.fire({
      title: "Error",
      text: "Por favor completa todos los campos",
      icon: "error",
      confirmButtonColor: "#e63946",
    });
  };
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
            <Form
              onSubmit={handleSubmit(manejarLogin, mostrarError)}
              noValidate
            >
              <Form.Group className="mb-3" controlId="email">
                <Form.Label>Correo electrónico *</Form.Label>
                <div className="campo-input">
                  <FaUserAlt />
                  <Form.Control
                    type="email"
                    placeholder="Ej: mail@gmail.com"
                    {...register("email", {
                      required: "El email es obligatorio",
                    })}
                  />
                </div>
              </Form.Group>
              <Form.Group className="mb-3" controlId="password">
                <Form.Label>Contraseña *</Form.Label>
                <div className="campo-input">
                  <FaLock />
                  <Form.Control
                    type="password"
                    placeholder="Ingresa tu contraseña"
                    {...register("password", {
                      required: "La contraseña es obligatoria",
                    })}
                  />
                </div>
              </Form.Group>
            </Form>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default Login;
