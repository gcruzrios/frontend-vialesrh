import React, { useEffect, useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import { Link } from "react-router-dom";

const getTokenPayload = () => {
  const token = localStorage.getItem("Token");
  if (!token) return null;
  try {
    return JSON.parse(atob(token.split(".")[1]));
  } catch {
    return null;
  }
};

const TIPOS_CONTRATO = [
  "Tiempo Completo",
  "Medio Tiempo",
  "Por Contrato",
  "Freelance",
  "Temporal",
  "Pasantía",
];

const FormAddEmpleo = () => {
  const [puesto, setPuesto] = useState("");
  const [salario, setSalario] = useState("");
  const [tcontrato, setTcontrato] = useState("");
  const [requisitos, setRequisitos] = useState("");
  const [idEmpresa, setIdEmpresa] = useState(null);
  const [nombreEmpresa, setNombreEmpresa] = useState("");

  useEffect(() => {
    const payload = getTokenPayload();
    const usuarioId = payload?._id || payload?.id || payload?.usuario_id;
    if (!usuarioId) return;

    axios.get(`/api/usuario/obtenerusuario/${usuarioId}`)
      .then(({ data }) => {
        const empresaId = data[0]?.id_empresa;
        if (!empresaId) return;
        setIdEmpresa(empresaId);

        return axios.get(`/api/empresa/obtenerempresa/${empresaId}`)
          .then(({ data: emp }) => {
            setNombreEmpresa(emp[0]?.nombre || empresaId);
          });
      })
      .catch(console.error);
  }, []);

  const handleAdd = async (e) => {
    e.preventDefault();

    if (!idEmpresa) {
      Swal.fire({ text: "No tiene una empresa asociada.", icon: "error" });
      return;
    }

    const empleo = { id_empresa: idEmpresa, puesto, salario: Number(salario), tcontrato, requisitos };

    try {
      const response = await axios.post("/api/empleo/agregarempleo", empleo);
      const mensaje = response.data;

      if (!mensaje) {
        Swal.fire({ text: "Error insertando empleo.", icon: "error" });
      } else {
        Swal.fire({ text: "Empleo agregado con éxito.", icon: "success" });
        window.location.href = "/empleos";
      }
    } catch {
      Swal.fire({ text: "Error al conectar con el servidor.", icon: "error" });
    }
  };

  return (
    <div>
      <div className="container-fluid">
        <div className="row page-titles">
          <div className="col-md-5 align-self-center">
            <h3 className="text-themecolor">Agregar Empleo</h3>
          </div>
        </div>

        <div className="row">
          <div className="col-lg-8 col-xlg-9">
            <div className="card">
              <div className="card-body">
                <form className="form-horizontal form-material mx-2">

                  <div className="form-group">
                    <label className="col-md-12">Empresa</label>
                    <div className="col-md-12">
                      <input
                        type="text"
                        className="form-control form-control-line"
                        value={nombreEmpresa || idEmpresa || "Cargando..."}
                        disabled
                        readOnly
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="col-md-12">Puesto</label>
                    <div className="col-md-12">
                      <input
                        type="text"
                        placeholder="Ej. Gerente de Ventas"
                        className="form-control form-control-line"
                        onChange={(e) => setPuesto(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="col-md-12">Salario</label>
                    <div className="col-md-12">
                      <input
                        type="number"
                        placeholder="Ej. 5000"
                        className="form-control form-control-line"
                        onChange={(e) => setSalario(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="col-sm-12">Tipo de Contrato</label>
                    <div className="col-sm-12">
                      <select
                        className="form-control form-control-line"
                        onChange={(e) => setTcontrato(e.target.value)}
                      >
                        <option value="">Seleccione el tipo de contrato</option>
                        {TIPOS_CONTRATO.map((tipo) => (
                          <option key={tipo} value={tipo}>{tipo}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="col-md-12">Requisitos</label>
                    <div className="col-md-12">
                      <textarea
                        rows="5"
                        placeholder="Describe los requisitos del puesto..."
                        className="form-control form-control-line"
                        onChange={(e) => setRequisitos(e.target.value)}
                      ></textarea>
                    </div>
                  </div>

                  <div className="form-group">
                    <div className="col-sm-12">
                      <button className="btn btn-success" onClick={handleAdd}>
                        <i className="mdi mdi-content-save me-1"></i> Guardar
                      </button>{" "}
                      <Link to="/empleos" className="btn btn-secondary">
                        Volver
                      </Link>
                    </div>
                  </div>

                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FormAddEmpleo;
