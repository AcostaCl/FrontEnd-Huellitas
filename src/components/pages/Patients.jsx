import { Table, Button, Form } from "react-bootstrap";
import { FaEdit, FaTrash, FaEye, FaPlus, FaSearch } from "react-icons/fa";
import { useState } from "react";
import "../../styles/admin.css";
import ModalPaciente from "../pages/ModalPacients";

const patientsMock = [
  {
    id: 1,
    duenio: {
      nombre: "Carlos",
      apellido: "García",
      email: "carlos@mail.com",
      telefono: "123456789",
      direccion: "Calle 123",
    },
    mascota: {
      nombre: "Luna",
      especie: "Perro",
      raza: "Golden",
    },
  },
];

const Patients = () => {
  const [search, setSearch] = useState("");
  const [mostrarModal, setMostrarModal] = useState(false);

  const filteredPatients = patientsMock.filter((p) =>
    p.mascota.nombre.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <section className="admin-table-container">
      <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-2">
        <h3 className="fw-bold m-0">Pacientes</h3>

        <div className="d-flex gap-2 flex-wrap">
          <div className="search-box">
            <FaSearch className="search-icon" />
            <Form.Control
              type="text"
              placeholder="Buscar mascota..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <Button
            className="btn-primary-custom"
            onClick={() => setMostrarModal(true)}
          >
            <FaPlus /> Nuevo
          </Button>
        </div>
      </div>

      <Table hover responsive className="align-middle">
        <thead className="table-dark">
          <tr>
            <th>Mascota</th>
            <th>Especie</th>
            <th>Raza</th>
            <th>Dueño</th>
            <th>Email</th>
            <th>Telefono</th>
            <th>Direccion</th>
            <th className="text-center">Acciones</th>
          </tr>
        </thead>

        <tbody>
          {filteredPatients.map((p) => (
            <tr key={p.id}>
              <td className="fw-semibold">{p.mascota.nombre}</td>
              <td>{p.mascota.especie}</td>
              <td>{p.mascota.raza}</td>
              <td>
                {p.duenio.nombre} {p.duenio.apellido}
              </td>
              <td>{p.duenio.email}</td>
              <td>{p.duenio.telefono}</td>
              <td>{p.duenio.direccion}</td>
              <td className="text-center">
                <div className="d-flex justify-content-center gap-2">
                  <button
                    className="btn btn-sm btn-outline-info btn-admin"
                    title="Ver"
                  >
                    <FaEye />
                  </button>

                  <button
                    className="btn btn-sm btn-outline-warning btn-admin"
                    title="Editar"
                  >
                    <FaEdit />
                  </button>

                  <button
                    className="btn btn-sm btn-outline-danger btn-admin"
                    title="Eliminar"
                  >
                    <FaTrash />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
      <ModalPaciente
        show={mostrarModal}
        handleClose={() => setMostrarModal(false)}
      />
    </section>
  );
};

export default Patients;
