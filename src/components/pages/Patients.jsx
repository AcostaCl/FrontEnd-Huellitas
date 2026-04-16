import { Table, Button, Form } from "react-bootstrap";
import { FaEdit, FaTrash, FaEye, FaPlus, FaSearch } from "react-icons/fa";
import { useState } from "react";
import "../../styles/admin.css";

const patientsMock = [
  {
    id: 1,
    owner: {
      nombre: "Carlos",
      apellido: "García",
      email: "carlos@mail.com",
      telefono: "123456789",
      direccion: "Calle 123",
    },
    pet: {
      nombre: "Luna",
      especie: "Perro",
      raza: "Golden",
    },
  },
  {
    id: 2,
    owner: {
      nombre: "María",
      apellido: "López",
      email: "maria@mail.com",
      telefono: "987654321",
      direccion: "Avenida 456",
    },
    pet: {
      nombre: "Michi",
      especie: "Gato",
      raza: "Siames",
    },
  },
  {
    id: 3,
    owner: {
      nombre: "Juan",
      apellido: "Rodríguez",
      email: "juan@mail.com",
      telefono: "555555555",
      direccion: "Boulevard 789",
    },
    pet: {
      nombre: "Rocky",
      especie: "Perro",
      raza: "Bulldog",
    },
  },
];

const Patients = () => {
  const [search, setSearch] = useState("");

  const filteredPatients = patientsMock.filter((p) =>
    p.pet.nombre.toLowerCase().includes(search.toLowerCase()),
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

          <Button className="btn-primary-custom">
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
              <td className="fw-semibold">{p.pet.nombre}</td>
              <td>{p.pet.especie}</td>
              <td>{p.pet.raza}</td>
              <td>
                {p.owner.nombre} {p.owner.apellido}
              </td>
              <td>{p.owner.email}</td>
              <td>{p.owner.telefono}</td>
              <td>{p.owner.direccion}</td>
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
    </section>
  );
};

export default Patients;
