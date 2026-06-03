import React, { useEffect, useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import { Link } from "react-router-dom";
import { useParams } from "react-router-dom";

const TIPOS_CONTRATO = [
  "Tiempo Completo",
  "Medio Tiempo",
  "Por Contrato",
  "Freelance",
  "Temporal",
  "Pasantía",
];

const FormEditEmpleo = () => {
  const { id } = useParams();

  const [puesto, setPuesto] = useState("");
  const [salario, setSalario] = useState("");
  const [tcontrato, setTcontrato] = useState("");
  const [requisitos, setRequisitos] = useState("");
  const [estatus, setEstatus] = useState(true);
  const [idEmpresa, setIdEmpresa] = useState("");

  useEffect(() => {
    axios.get(`/api/empleo/obtenerempleo/${id}`)
      .then(({ data }) => {
        const e = data[0];
        setPuesto(e.puesto || "");
        setSalario(e.salario || "");
        setTcontrato(e.tipo_contrato || "");
        setRequisitos(e.requisitos || "");
        setEstatus(e.estatus ?? true);
        setIdEmpresa(e.id_empresa || "");
      })
      .catch(() => {
        Swal.fire({ text: "Error al cargar el empleo.", icon: "error" });
      });
  }, [id]);

  const handleEdit = async (e) => {
    e.preventDefault();

    const empleo = {
      id_empresa: idEmpresa,
      puesto,
      salario: Number(salario),
      tcontrato,
      requisitos,
      estatus,
    };

    try {
      const response = await axios.put(`/api/empleo/actualizarempleo/${id}`, empleo);
      const respuesta = response.data;

      if (!respuesta) {
        Swal.fire({ text: "Error actualizando empleo.", icon: "error" });
      } else {
        Swal.fire({ text: "Empleo actualizado con éxito.", icon: "success" });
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
            <h3 className="text-themecolor">Editar Empleo</h3>
          </div>
        </div>

        <div className="row">
          <div className="col-lg-8 col-xlg-9">
            <div className="card">
              <div className="card-body">
                <form className="form-horizontal form-material mx-2">

                  <div className="form-group">
                    <label className="col-md-12">Puesto</label>
                    <div className="col-md-12">
                      <input
                        type="text"
                        placeholder="Ej. Gerente de Ventas"
                        className="form-control form-control-line"
                        value={puesto}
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
                        value={salario}
                        onChange={(e) => setSalario(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="col-sm-12">Tipo de Contrato</label>
                    <div className="col-sm-12">
                      <select
                        className="form-control form-control-line"
                        value={tcontrato}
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
                        value={requisitos}
                        onChange={(e) => setRequisitos(e.target.value)}
                      ></textarea>
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="col-sm-12">Estatus</label>
                    <div className="col-sm-12">
                      <select
                        className="form-control form-control-line"
                        value={estatus.toString()}
                        onChange={(e) => setEstatus(e.target.value === "true")}
                      >
                        <option value="true">Activo</option>
                        <option value="false">Inactivo</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-group">
                    <div className="col-sm-12">
                      <button className="btn btn-success" onClick={handleEdit}>
                        <i className="mdi mdi-content-save me-1"></i> Actualizar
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

export default FormEditEmpleo;
