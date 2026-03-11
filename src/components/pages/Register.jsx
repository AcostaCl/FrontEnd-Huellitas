import { useForm } from "react-hook-form";
import { Container, Row, Col, Form, Button } from "react-bootstrap";
import { FaUserAlt, FaLock } from "react-icons/fa";
import { MdDriveFileRenameOutline } from "react-icons/md";
import Swal from "sweetalert2";
import "../../styles/register.css";
import loginLogo from "../../assets/logo2vet.png";
import { Link } from "react-router";

const Register = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    reset,
  } = useForm();

  const manejarRegistro = (datos) => {
    console.log("Datos del registro:", datos);

    Swal.fire({
      title: "Cuenta creada correctamente",
      text: `EL usuario ha sido registrado exitosamente`,
      icon: "success",
      confirmButtonText: "Continuar",
      confirmButtonColor: "#2c7da0",
    });

    reset();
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
            <div className="info-login">
              <svg className="blob blob1" viewBox="0 0 600 600">
                <path
                  d="M421,309Q407,368,354,396Q301,424,240,421Q179,418,137,372Q95,326,104,264Q113,202,155,160Q197,118,259,98Q321,78,371,114Q421,150,430,206Q439,262,421,309Z"
                  fill="#ffffff20"
                />
              </svg>
              <svg className="blob blob2" viewBox="0 0 600 600">
                <path
                  d="M414,302Q389,354,342,389Q295,424,236,420Q177,416,148,368Q119,320,115,261Q111,202,154,166Q197,130,252,105Q307,80,360,106Q413,132,424,191Q435,250,414,302Z"
                  fill="#ffffff15"
                />
              </svg>
              <img src={loginLogo} alt="Logo veterinaria" width={250} />
            </div>
          </Col>
          <Col md={6} className="panel-formulario">
            <div className="tarjeta-login">
              <div className="encabezado-login">
                <h2>Crear cuenta</h2>
                <p className="text-muted">
                  Completa el formulario para crear tu cuenta
                </p>
              </div>

              <Form
                onSubmit={handleSubmit(manejarRegistro, mostrarError)}
                noValidate
              >
                <Form.Group className="mb-3" controlId="nombreUsuario">
                  <Form.Label>Nombre de usuario *</Form.Label>
                  <div className="campo-input">
                    <MdDriveFileRenameOutline />
                    <Form.Control
                      type="text"
                      placeholder="Ej: Juan Pérez"
                      className={`input-field ${
                        errors.nombreUsuario ? "is-invalid" : ""
                      }`}
                      {...register("nombreUsuario", {
                        required: "El nombre es obligatorio",
                        minLength: {
                          value: 2,
                          message: "Debe tener al menos 2 caracteres",
                        },
                        maxLength: {
                          value: 50,
                          message: "Debe tener menos de 50 caracteres",
                        },
                      })}
                    />
                  </div>
                  {errors.nombreUsuario && (
                    <Form.Text className="text-danger small">
                      {errors.nombreUsuario.message}
                    </Form.Text>
                  )}
                </Form.Group>

                <Form.Group className="mb-3" controlId="email">
                  <Form.Label>Correo electrónico *</Form.Label>
                  <div className="campo-input">
                    <FaUserAlt />
                    <Form.Control
                      type="email"
                      placeholder="Ej: mail@gmail.com"
                      className={`input-field ${
                        errors.email ? "is-invalid" : ""
                      }`}
                      {...register("email", {
                        required: "El email es obligatorio",
                        pattern: {
                          value:
                            /^[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/,
                          message:
                            "El email debe tener un formato valido, por ej: pedro@gmail.com",
                        },
                      })}
                    />
                  </div>
                  {errors.email && (
                    <Form.Text className="text-danger small">
                      {errors.email.message}
                    </Form.Text>
                  )}
                </Form.Group>
                <Form.Group className="mb-3" controlId="password">
                  <Form.Label>Contraseña *</Form.Label>
                  <div className="campo-input">
                    <FaLock />
                    <Form.Control
                      type="password"
                      placeholder="Ingresa tu contraseña"
                      className={`input-field ${
                        errors.password ? "is-invalid" : ""
                      }`}
                      {...register("password", {
                        required: "La contraseña es obligatoria",
                        pattern: {
                          value:
                            /^(?=.*\d)(?=.*[\u0021-\u002b\u003c-\u0040])(?=.*[A-Z])(?=.*[a-z])\S{8,16}$/,
                          message:
                            "La contraseña debe tener entre 8 y 16 caracteres, al menos un dígito, al menos una minúscula, al menos una mayúscula y al menos un caracter no alfanumérico.",
                        },
                      })}
                    />
                  </div>
                  {errors.password && (
                    <Form.Text className="text-danger small">
                      {errors.password.message}
                    </Form.Text>
                  )}
                </Form.Group>
                <Form.Group className="mb-3" controlId="confirmarPassword">
                  <Form.Label>Confirmar contraseña *</Form.Label>
                  <Form.Control
                    type="password"
                    placeholder="Vuelve a escribir tu contraseña"
                    className={`input-field ${
                      errors.confirmarPassword ? "is-invalid" : ""
                    }`}
                    {...register("confirmarPassword", {
                      required: "Debes confirmar la contraseña",
                      validate: (value) =>
                        value === watch("password") ||
                        "Las contraseñas no coinciden",
                    })}
                  />
                  {errors.confirmarPassword && (
                    <Form.Text className="text-danger small">
                      {errors.confirmarPassword.message}
                    </Form.Text>
                  )}
                </Form.Group>
                <Button type="submit" className="boton-registro">
                  Registrarse
                </Button>
                <div className="text-center mt-3">
                  <Button
                    variant="link"
                    className="p-0 text-primary text-decoration-none"
                    as={Link}
                    to="/error404"
                  >
                    ¿Olvidaste tu contraseña?
                  </Button>
                </div>
                <div className="mt-3 d-flex justify-content-center align-items-center gap-1">
                  <span className="text-muted small">¿No tienes cuenta?</span>
                  <Button
                    variant="link"
                    className="p-0 text-primary fw-bold text-decoration-none"
                    as={Link}
                    to="/register"
                  >
                    Registrarse
                  </Button>
                </div>
              </Form>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default Register;
