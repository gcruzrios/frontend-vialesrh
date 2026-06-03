import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Swal from "sweetalert2";
import axios from "axios";

const getTokenPayload = () => {
  const token = localStorage.getItem("Token");
  if (!token) return null;
  try {
    return JSON.parse(atob(token.split(".")[1]));
  } catch {
    return null;
  }
};

const DataTableEmpleos = () => {
  const [empleos, setEmpleos] = useState([]);
  const [idEmpresa, setIdEmpresa] = useState(null);
  const [cargando, setCargando] = useState(true);

  const fetchEmpleos = async (empresaId) => {
    const response = await axios.get(`/api/empleo/obtenerempleos/${empresaId}`);
    setEmpleos(response.data);
  };

  useEffect(() => {
    const payload = getTokenPayload();
    const usuarioId = payload?._id || payload?.id || payload?.usuario_id;
    if (!usuarioId) { setCargando(false); return; }

    axios.get(`/api/usuario/obtenerusuario/${usuarioId}`)
      .then(({ data }) => {
        const empresaId = data[0]?.id_empresa;
        if (empresaId) {
          setIdEmpresa(empresaId);
          return fetchEmpleos(empresaId);
        }
      })
      .catch(console.error)
      .finally(() => setCargando(false));
  }, []);

  const eliminarConfirmado = async (id) => {
    await axios.delete(`/api/empleo/borrarempleo/${id}`);
    fetchEmpleos(idEmpresa);
  };

  const eliminar = (id) => {
    Swal.fire({
      title: "¿Está seguro de borrar el empleo?",
      showCancelButton: true,
      confirmButtonText: "Borrar",
      cancelButtonText: "Cancelar",
      confirmButtonColor: "#d33",
    }).then((result) => {
      if (result.isConfirmed) {
        eliminarConfirmado(id);
        Swal.fire("Empleo eliminado", "", "success");
      }
    });
  };

  return (
    <div>
      <div className="container-fluid">
        <h1 className="h3 mb-2 text-gray-800">Empleos</h1>

        <div className="card shadow mb-4">
          <div className="card-header py-3 d-flex align-items-center justify-content-between">
            <h6 className="m-0 font-weight-bold text-primary">Listado de Empleos</h6>
            <Link to="/addempleo" className="btn btn-primary btn-sm">
              <i className="mdi mdi-plus-circle me-1"></i> Nuevo Empleo
            </Link>
          </div>

          <div className="card-body">
            {cargando ? (
              <p className="text-muted">Cargando empleos...</p>
            ) : !idEmpresa ? (
              <div className="alert alert-warning">
                No tiene una empresa asociada. <Link to="/addempresa">Crear empresa</Link>.
              </div>
            ) : empleos.length === 0 ? (
              <p className="text-muted">No hay empleos registrados para su empresa.</p>
            ) : (
              <div className="table-responsive">
                <table className="table table-bordered" width="100%" cellSpacing="0">
                  <thead>
                    <tr>
                      <th>Puesto</th>
                      <th>Salario</th>
                      <th>Tipo Contrato</th>
                      <th>Requisitos</th>
                      <th>Estatus</th>
                      <th>Acciones</th>
                    </tr>
                  </thead>
                  <tbody>
                    {empleos.map((empleo) => (
                      <tr key={empleo._id}>
                        <td>{empleo.puesto}</td>
                        <td>¢ {Number(empleo.salario).toLocaleString()}</td>
                        <td>{empleo.tipo_contrato}</td>
                        <td>{empleo.requisitos}</td>
                        <td>
                          <span className={`badge ${empleo.estatus ? "bg-success" : "bg-secondary"}`}>
                            {empleo.estatus ? "Activo" : "Inactivo"}
                          </span>
                        </td>
                        <td>
                          <Link
                            to={`/editempleo/${empleo._id}`}
                            className="btn btn-info btn-sm me-1"
                            title="Editar"
                          >
                            <i className="mdi mdi-pencil"></i>
                          </Link>
                          <button
                            className="btn btn-danger btn-sm"
                            title="Eliminar"
                            onClick={() => eliminar(empleo._id)}
                          >
                            <i className="mdi mdi-delete"></i>
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DataTableEmpleos;
