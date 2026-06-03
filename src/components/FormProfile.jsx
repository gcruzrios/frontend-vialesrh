import React, { useEffect, useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";

const getTokenPayload = () => {
  const token = localStorage.getItem("Token");
  if (!token) return null;
  try {
    return JSON.parse(atob(token.split(".")[1]));
  } catch {
    return null;
  }
};

const FormProfile = () => {
  const payload = getTokenPayload();
  const usuarioId = payload?._id || payload?.id || payload?.usuario_id || null;
  const googlePicture = payload?.picture || null;

  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [telefono, setTelefono] = useState("");
  const [pais, setPais] = useState("");
  const [role, setRole] = useState("");
  const [password, setPassword] = useState("");
  const [foto, setFoto] = useState(googlePicture || "/assets/images/users/5.jpg");

  useEffect(() => {
    if (!usuarioId) return;

    const fetchUsuario = async () => {
      try {
        const response = await axios.get(`/api/usuario/obtenerusuario/${usuarioId}`);
        const u = response.data[0];
        setNombre(u.nombre || "");
        setEmail(u.email || "");
        setTelefono(u.telefono || "");
        setPais(u.pais || "");
        setRole(u.role || "");
        setPassword(u.password || "");
        if (!googlePicture && u.foto) {
          setFoto(u.foto);
        }
      } catch {
        Swal.fire({ text: "Error al cargar los datos del perfil.", icon: "error" });
      }
    };

    fetchUsuario();
  }, [usuarioId]);

  const handleUpdate = async (e) => {
    e.preventDefault();

    if (!usuarioId) {
      Swal.fire({ text: "Sesión no válida. Por favor inicia sesión nuevamente.", icon: "error" });
      return;
    }

    try {
      const response = await axios.put(`/api/usuario/actualizarusuario/${usuarioId}`, {
        nombre,
        email,
        telefono,
        pais,
        role,
      });

      if (response.data === null) {
        Swal.fire({ text: "Error al actualizar el perfil.", icon: "error" });
      } else {
        Swal.fire({ text: "Perfil actualizado con éxito.", icon: "success" });
      }
    } catch {
      Swal.fire({ text: "Error al actualizar el perfil.", icon: "error" });
    }
  };

  return (
    <div>
      <div className="container-fluid">
        <div className="row page-titles">
          <div className="col-md-5 align-self-center">
            <h3 className="text-themecolor">Mi Perfil</h3>
          </div>
        </div>

        <div className="row">
          {/* Tarjeta de perfil */}
          <div className="col-lg-4 col-xlg-3">
            <div className="card">
              <div className="card-body">
                <center className="mt-4">
                  <img
                    src={foto}
                    className="img-circle"
                    width="150"
                    alt="Foto de perfil"
                    onError={(e) => { e.target.src = "/assets/images/users/5.jpg"; }}
                  />
                  <h4 className="card-title mt-2">{nombre || "—"}</h4>
                  <h6 className="card-subtitle text-muted">{email || "—"}</h6>
                  {role && (
                    <span className="badge bg-primary mt-2">{role}</span>
                  )}
                </center>
              </div>
            </div>
          </div>

          {/* Formulario de edición */}
          <div className="col-lg-8 col-xlg-9">
            <div className="card">
              <div className="card-body">
                <form className="form-horizontal form-material mx-2">

                  <div className="form-group">
                    <label className="col-md-12">Nombre Completo</label>
                    <div className="col-md-12">
                      <input
                        type="text"
                        placeholder="Nombre completo"
                        className="form-control form-control-line"
                        value={nombre}
                        onChange={(e) => setNombre(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="col-md-12">Correo Electrónico</label>
                    <div className="col-md-12">
                      <input
                        type="email"
                        placeholder="correo@ejemplo.com"
                        className="form-control form-control-line"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="col-md-12">Contraseña</label>
                    <div className="col-md-12">
                      <input
                        type="password"
                        className="form-control form-control-line"
                        value={password}
                        disabled
                        readOnly
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="col-md-12">Teléfono</label>
                    <div className="col-md-12">
                      <input
                        type="text"
                        placeholder="123 456 7890"
                        className="form-control form-control-line"
                        value={telefono}
                        onChange={(e) => setTelefono(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="col-sm-12">País</label>
                    <div className="col-sm-12">
                      <select
                        className="form-control form-control-line"
                        value={pais}
                        onChange={(e) => setPais(e.target.value)}
                      >
                        <option value="">Seleccione un país</option>
                        <option value="Guatemala">Guatemala</option>
                        <option value="Honduras">Honduras</option>
                        <option value="El Salvador">El Salvador</option>
                        <option value="Nicaragua">Nicaragua</option>
                        <option value="Costa Rica">Costa Rica</option>
                        <option value="Panama">Panamá</option>
                        <option value="Mexico">México</option>
                        <option value="Brasil">Brasil</option>
                        <option value="Colombia">Colombia</option>
                        <option value="Argentina">Argentina</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-group">
                    <div className="col-sm-12">
                      <button className="btn btn-success" onClick={handleUpdate}>
                        Actualizar Perfil
                      </button>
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

export default FormProfile;
