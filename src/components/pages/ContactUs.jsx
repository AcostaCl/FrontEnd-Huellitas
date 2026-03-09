import { Container, Row, Col, Form, Button } from "react-bootstrap";
import { useForm } from "react-hook-form";
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from "react-icons/fa";
import Swal from "sweetalert2";
import "../../styles/contact-us.css";
const ContactUs = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

  const enviarFormulario = (data) => {
    Swal.fire({
      title: "Mensaje enviado",
      text: "Gracias por contactarnos, te responderemos a la brevedad.",
      icon: "success",
    });

    reset();
  };
  return (
    <div>
      <section className="hero-contacto">
        <Container>
          <h1>Contacto</h1>
          <p>Estamos para ayudarte con cualquier consulta sobre tu mascota</p>
        </Container>
        <div className="wave">
          <svg viewBox="0 0 1440 120" preserveAspectRatio="none">
            <path
              d="M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,53.3C1120,53,1280,75,1360,85.3L1440,96L1440,120L0,120Z"
              fill="#f9fbff"
            ></path>
          </svg>
        </div>
      </section>
      <section className="seccion-contacto">
        <Container>
          <Row>
            <Col md={6} className="info-contacto">
              <h2 className="titulo-seccion">Contactanos</h2>
              <p>
                Si tenés alguna consulta o querés sacar un turno para tu
                mascota, podés escribirnos. Nuestro equipo te responderá lo
                antes posible.
              </p>
              <ul className="lista-contacto">
                <li>
                  <FaMapMarkerAlt className="icono-contacto" />
                  <div>
                    <strong>Dirección</strong>
                    <p>San Miguel de Tucumán, Argentina</p>
                  </div>
                </li>
                <li>
                  <FaPhoneAlt className="icono-contacto" />
                  <div>
                    <strong>Teléfono</strong>
                    <p>(381) 7830 1234</p>
                  </div>
                </li>
                <li>
                  <FaEnvelope className="icono-contacto" />
                  <div>
                    <strong>Email</strong>
                    <p>vethuellitas@gmail.com</p>
                  </div>
                </li>
              </ul>
            </Col>
            <Col md={6}>
              <h3 className="mb-4">Enviar un mensaje</h3>
              <Form
                onSubmit={handleSubmit(enviarFormulario)}
                className="formulario-contacto"
              >
                <Form.Group className="mb-3" controlId="formNombre">
                  <Form.Label>Nombre</Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="Por ejemplo: Miguel Pérez"
                    {...register("nombre", {
                      required: "El nombre es obligatorio",
                      minLength: {
                        value: 3,
                        message: "El mínimo de caracteres es 3",
                      },
                      maxLength: {
                        value: 50,
                        message: "El máximo de caracteres permitido es 50",
                      },
                    })}
                    isInvalid={errors.nombre}
                  />
                  <Form.Control.Feedback type="invalid">
                    {errors.nombre?.message}
                  </Form.Control.Feedback>
                </Form.Group>
                <Form.Group className="mb-3" controlId="formEmail">
                  <Form.Label>Email</Form.Label>
                  <Form.Control
                    type="email"
                    placeholder="ejemplo@email.com"
                    {...register("email", {
                      required: "El email es obligatorio",
                      pattern: {
                        value:
                          /^[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/,
                        message: "Ingresá un email válido",
                      },
                      minLength: {
                        value: 3,
                        message: "El mínimo de caracteres es 3",
                      },
                      maxLength: {
                        value: 50,
                        message: "El máximo de caracteres permitidos es 50",
                      },
                    })}
                    isInvalid={errors.email}
                  />
                  <Form.Control.Feedback type="invalid">
                    {errors.email?.message}
                  </Form.Control.Feedback>
                </Form.Group>
                <Form.Group className=" mb-3 " controlId="formMensaje">
                  <Form.Label>Mensaje</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={4}
                    placeholder="Escribí tu consulta (máximo 500 caracteres)"
                    {...register("mensaje", {
                      required: "El mensaje es requerido",
                      minLength: {
                        value: 3,
                        message: "El mínimo de caracteres permitidos es 3",
                      },
                      maxLength: {
                        value: 200,
                        message: "El máximo de caracteres permitidos es 200",
                      },
                    })}
                    isInvalid={errors.mensaje}
                  />
                  <Form.Control.Feedback type="invalid">
                    {errors.mensaje?.message}
                  </Form.Control.Feedback>
                </Form.Group>
                <Button className="boton-enviar" type="submit">
                  Enviar mensaje
                </Button>
              </Form>
            </Col>
          </Row>
        </Container>
      </section>

      <section className="mapa-contacto">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3560.105916739557!2d-65.207167!3d-26.836583299999994!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94225d3ad7f30f1d%3A0xf8606cd659b8e3e4!2sRollingCode%20School!5e0!3m2!1ses-419!2sar!4v1760293796926"
          loading="lazy"
          title="Mapa veterinaria"
        ></iframe>
      </section>
    </div>
  );
};

export default ContactUs;
