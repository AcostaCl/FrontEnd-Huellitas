const urlpacientes = import.meta.env.VITE_API_PACIENTES;

export const leerPacientes = async () => {
  try {
    const respuesta = await fetch(urlpacientes);
    return respuesta;
  } catch (error) {
    console.error(error);
    return null;
  }
};

export const obtenerPacientePorID = async (id) => {
  try {
    const respuesta = await fetch(urlpacientes + `/${id}`);
    return respuesta;
  } catch (error) {
    console.error(error);
    return null;
  }
};

export const crearPaciente = async (pacienteNuevo) => {
  try {
    const respuesta = await fetch(urlpacientes, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-token": JSON.parse(sessionStorage.getItem("userKey")).token,
      },
      body: JSON.stringify(pacienteNuevo),
    });
    return respuesta;
  } catch (error) {
    console.error(error);
    return null;
  }
};

export const editarPaciente = async (pacienteEditado, id) => {
  try {
    const respuesta = await fetch(urlpacientes + `/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        "x-token": JSON.parse(sessionStorage.getItem("userKey")).token,
      },
      body: JSON.stringify(pacienteEditado),
    });
    return respuesta;
  } catch (error) {
    console.error(error);
    return null;
  }
};
export const borrarPacientePorID = async (id) => {
  try {
    const respuesta = await fetch(urlpacientes + `/${id}`, {
      method: "DELETE",
      headers: {
        "x-token": JSON.parse(sessionStorage.getItem("userKey")).token,
      },
    });
    return respuesta;
  } catch (error) {
    console.error(error);
    return null;
  }
};
