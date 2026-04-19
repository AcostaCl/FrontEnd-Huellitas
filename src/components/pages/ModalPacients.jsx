import { Modal, Button, Form, Row, Col } from "react-bootstrap";
import { useForm } from "react-hook-form";
import Swal from "sweetalert2";
import { crearPaciente } from "../../helpers/queries";

const ModalPacients = ({ show, handleClose }) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    const pacienteNuevo = {
      duenio: {
        nombre: data.nombre.trim(),
        apellido: data.apellido.trim(),
        email: data.email.trim().toLowerCase(),
        telefono: data.telefono.trim(),
        direccion: {
          calle: data.calle?.trim(),
          ciudad: data.ciudad?.trim(),
          provincia: data.provincia?.trim(),
        },
      },
      mascota: {
        nombre: data.nombreMascota.trim(),
        especie: data.especie,
        raza: data.raza?.trim(),
        sexo: data.sexo,
      },
    };

    const respuesta = await crearPaciente(pacienteNuevo);

    if (respuesta && respuesta.status === 201) {
      Swal.fire("Paciente creado", "Se guardó correctamente", "success");
      reset();
      handleClose();
    } else {
      const error = await respuesta?.json();
      Swal.fire("Error", error?.[0]?.msg || "No se pudo crear", "error");
    }
  };

  return (
    <Modal show={show} onHide={handleClose} size="lg">
      <Modal.Header closeButton>
        <Modal.Title>Nuevo Paciente</Modal.Title>
      </Modal.Header>

      <Modal.Body>
        <Form onSubmit={handleSubmit(onSubmit)}>
          <h5>Datos del Dueño</h5>
          <Row>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Nombre*</Form.Label>
                <Form.Control
                  isInvalid={!!errors.nombre}
                  {...register("nombre", {
                    required: "Nombre obligatorio",
                    minLength: { value: 2, message: "Min 2 caracteres" },
                    maxLength: { value: 50, message: "Max 50 caracteres" },
                  })}
                />
                <Form.Control.Feedback type="invalid">
                  {errors.nombre?.message}
                </Form.Control.Feedback>
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Apellido*</Form.Label>
                <Form.Control
                  isInvalid={!!errors.apellido}
                  {...register("apellido", {
                    required: "Apellido obligatorio",
                    minLength: { value: 2, message: "Min 2 caracteres" },
                    maxLength: { value: 50, message: "Max 50 caracteres" },
                  })}
                />
                <Form.Control.Feedback type="invalid">
                  {errors.apellido?.message}
                </Form.Control.Feedback>
              </Form.Group>
            </Col>
          </Row>
          <Form.Group className="mb-3">
            <Form.Label>Email*</Form.Label>
            <Form.Control
              isInvalid={!!errors.email}
              {...register("email", {
                required: "Email obligatorio",
                pattern: {
                  value:
                    /^[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*@(?:[a-z0-9-]+\.)+[a-z]{2,}$/i,
                  message:
                    "El email debe tener un formato valido, por ej: juanperez@mail.com",
                },
              })}
            />
            <Form.Control.Feedback type="invalid">
              {errors.email?.message}
            </Form.Control.Feedback>
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Teléfono*</Form.Label>
            <Form.Control
              isInvalid={!!errors.telefono}
              {...register("telefono", {
                required: "Teléfono obligatorio",
                minLength: { value: 7, message: "Min 7 caracteres" },
                maxLength: { value: 20, message: "Max 20 caracteres" },
                pattern: {
                  value: /^\+?[0-9\s\-()]{7,20}$/,
                  message:
                    "El teléfono debe ser un formato válido de 7 a 20 dígitos. Ej: 5493811234567",
                },
              })}
            />
            <Form.Control.Feedback type="invalid">
              {errors.telefono?.message}
            </Form.Control.Feedback>
          </Form.Group>
          <Row>
            <Col md={4}>
              <Form.Group className="mb-3">
                <Form.Label>Calle</Form.Label>
                <Form.Control
                  isInvalid={!!errors.calle}
                  {...register("calle", {
                    maxLength: {
                      value: 200,
                      message: "Maximo 200 caracteres",
                    },
                  })}
                />
                <Form.Control.Feedback type="invalid">
                  {errors.calle?.message}
                </Form.Control.Feedback>
              </Form.Group>
            </Col>
            <Col md={4}>
              <Form.Group className="mb-3">
                <Form.Label>Ciudad</Form.Label>
                <Form.Control
                  isInvalid={!!errors.ciudad}
                  {...register("ciudad", {
                    maxLength: {
                      value: 100,
                      message: "Max 100 caracteres",
                    },
                  })}
                />
                <Form.Control.Feedback type="invalid">
                  {errors.ciudad?.message}
                </Form.Control.Feedback>
              </Form.Group>
            </Col>
            <Col md={4}>
              <Form.Group className="mb-3">
                <Form.Label>Provincia</Form.Label>
                <Form.Control
                  isInvalid={!!errors.provincia}
                  {...register("provincia", {
                    maxLength: {
                      value: 100,
                      message: "Max 100 caracteres",
                    },
                  })}
                />
                <Form.Control.Feedback type="invalid">
                  {errors.provincia?.message}
                </Form.Control.Feedback>
              </Form.Group>
            </Col>
          </Row>
          <h5 className="mt-3">Datos de la Mascota</h5>
          <Row>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Nombre*</Form.Label>
                <Form.Control
                  isInvalid={!!errors.nombreMascota}
                  {...register("nombreMascota", {
                    required: "Nombre obligatorio",
                    minLength: { value: 1, message: "Min 1 caracter" },
                    maxLength: { value: 100, message: "Max 100 caracteres" },
                  })}
                />
                <Form.Control.Feedback type="invalid">
                  {errors.nombreMascota?.message}
                </Form.Control.Feedback>
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Raza</Form.Label>
                <Form.Control
                  isInvalid={!!errors.raza}
                  {...register("raza", {
                    maxLength: {
                      value: 100,
                      message: "Max 100 caracteres",
                    },
                  })}
                />
                <Form.Control.Feedback type="invalid">
                  {errors.raza?.message}
                </Form.Control.Feedback>
              </Form.Group>
            </Col>
          </Row>
          <Form.Group className="mb-3">
            <Form.Label>Especie*</Form.Label>
            <Form.Select
              isInvalid={!!errors.especie}
              {...register("especie", {
                required: "Especie obligatoria",
              })}
            >
              <option value="">Seleccione</option>
              <option>Perro</option>
              <option>Gato</option>
              <option>Ave</option>
              <option>Roedor</option>
              <option>Reptil</option>
              <option>Otro</option>
            </Form.Select>
            <Form.Control.Feedback type="invalid">
              {errors.especie?.message}
            </Form.Control.Feedback>
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label>Sexo</Form.Label>
            <Form.Select {...register("sexo")}>
              <option value="">Seleccione</option>
              <option>Macho</option>
              <option>Hembra</option>
            </Form.Select>
          </Form.Group>
          <Button type="submit" variant="success" className="w-100">
            Guardar Paciente
          </Button>
        </Form>
      </Modal.Body>
    </Modal>
  );
};

export default ModalPacients;
