import React, { useState } from "react";
import Swal from "sweetalert2";
import axios from "axios";
import "./Login.module.css";
import { GoogleOAuthProvider, GoogleLogin } from '@react-oauth/google';

//const GOOGLE_CLIENT_ID = "564899103049-0k986nfivncptj45731oopqom1le7k24.apps.googleusercontent.com";
const GOOGLE_CLIENT_ID= "146226899644-cdj8cmef4g6ghurtpd2s280mredijfqc.apps.googleusercontent.com";

const Login = () => {

  const handleGoogleSuccess = async (credentialResponse) => {
    const token_google = credentialResponse.credential;

    if (!token_google) {
      Swal.fire({ text: "No se recibió token de Google. Intenta de nuevo.", icon: "error" });
      return;
    }

    // Debug: inspect the token's aud claim to confirm it matches the backend's expected client_id
    try {
      const payload = JSON.parse(atob(token_google.split(".")[1]));
      console.log("[Google Auth] token aud (client_id used):", payload.aud);
      console.log("[Google Auth] token sub (user id):", payload.sub);
      console.log("[Google Auth] token email:", payload.email);
    } catch (_) {}

    try {
      // POST /api/usuario/google-login
      const response = await axios.post(`/api/usuario/google-login`, { token_google });
      const token = response.data.token;
      localStorage.setItem("Token", token);
      window.location.href = "/index";
    } catch (loginError) {
      console.error("[Google Auth] google-login error:", loginError.response?.data);

      if (loginError.response?.status === 404 || loginError.response?.status === 401) {
        try {
          // POST /api/usuario/google-registro
          const response = await axios.post(`/api/usuario/google-registro`, {
            token_google,
            id_empresa: null,
          });
          const token = response.data.token;
          localStorage.setItem("Token", token);
          window.location.href = "/index";
        } catch (registerError) {
          console.error("[Google Auth] google-registro error:", registerError.response?.data);
          Swal.fire({
            text: registerError.response?.data?.mensaje || "Error al registrarse con Google.",
            icon: "error",
          });
        }
      } else {
        Swal.fire({
          text: loginError.response?.data?.mensaje || "Error al iniciar sesión con Google.",
          icon: "error",
        });
      }
    }
  };

  const handleGoogleError = () => {
    Swal.fire({
      text: "No se pudo autenticar con Google.",
      icon: "error",
    });
  };

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    const ingreso = { email, password };
    console.log(ingreso);
    const response = await axios.post(`/api/usuario/login`, ingreso);

    const mensaje = response.data.mensaje;

    console.log(mensaje);

    if (mensaje === "Bienvenido") {
      const token = response.data.token;
      localStorage.setItem("Token", token);
      window.location.href = "/index";
    } else {
      Swal.fire({
        text: "Usuario o contraseña incorrectas..",
        icon: "error",
      });
    }
  };

  const mystyle = {
    backgroundImage: "url(/assets/images/backgrounds/pexels-pixabay-159760.jpg)",
    objectFit:"fill",
    width:"75%"
  };
  return (
    <div>
      <div id="main-wrapper">
        
        <div className="position-relative overflow-hidden radial-gradient min-vh-100 w-100">
          <div className="position-relative z-index-5 min-vh-100">
            <div className="row justify-content-center">
              <div className="col-md-8 col-lg-9 col-xl-9 col-xxl-9">
                <div className="bg-holder" style={mystyle}>

                 {/* <img
                    src="assets/images/backgrounds/pexels-andrew-neel-2312369.jpg"
                    alt="img"
                    object-fit="fill"
                    width="100%"
                    height="100%"
                    overflow-y="hidden"
                  /> */}
                </div> 

               
                 
               
              </div>
              <div className="col-xl-3 col-xxl-3 col-md-8 mt-1 mt-lg-0 bg-lg-white">
                <div className="authentication-login auth-card-login min-vh-100 min-height-auto bg-white row justify-content-center align-items-center p-4 mx-3 mx-lg-auto mt-5 mt-sm-0">
                  <div className="z-index-5">
                    <h2 className="mb-1 fs-7 fw-bold">Portal Viales RH</h2>
                    <p className="mb-4">Los mejores empleos ejecutivos</p>
                    <div className="row">
                      <div className="col-6 mb-2 mb-sm-0"></div>
                      <div className="col-6"></div>
                    </div>
                    <div className="position-relative text-center my-4">
                      <p className="mb-0 fs-4 px-3 d-inline-block bg-white text-dark z-index-5 position-relative"></p>
                      <span className="border-top w-100 position-absolute top-50 start-50 translate-middle"></span>
                    </div>
                    <form>
                      <div className="mb-3">
                        <label for="exampleInputEmail1" className="form-label">
                          Email
                        </label>
                        <input
                          type="email"
                          className="form-control"
                          id="exampleInputEmail1"
                          aria-describedby="emailHelp"
                          onChange={(e) => setEmail(e.target.value)}
                        />
                      </div>
                      <div className="mb-4">
                        <label
                          for="exampleInputPassword1"
                          className="form-label"
                        >
                          Password
                        </label>
                        <input
                          type="password"
                          className="form-control"
                          id="exampleInputPassword1"
                          onChange={(e) => setPassword(e.target.value)}
                        />
                      </div>
                      <div className="d-sm-flex align-items-center justify-content-between mb-4">
                        <div className="form-check">
                          
                          
                        </div>
                        <a
                          className="text-primary fw-medium"
                          href="/forgotpassword"
                        >
                          ¿ Olvido la contraseña ?
                        </a>
                      </div>

                      <button
                        className="btn btn-primary w-100 py-3 mb-4 rounded-2"
                        onClick={handleLogin}
                      >
                        Login
                      </button>

                      <div className="d-sm-flex align-items-center justify-content-center">
                        <p className="fs-9 mb-0 fw-medium">¿ Nuevo en Viales RH ?</p>
                        <a className="text-primary fw-medium" href="/register">
                          Crear una cuenta
                        </a>
                      </div>

                    {/* <div id="g_id_onload"
                        data-client_id="564899103049-0k986nfivncptj45731oopqom1le7k24.apps.googleusercontent.com"
                        data-callback="handleCredentialResponse"
                        data-auto_prompt="false">
                    </div>
                    <div className="g_id_signin"
                        data-type="standard"
                        data-size="large"
                        data-theme="outline"
                        data-text="sign_in_with"
                        data-shape="rectangular"
                        data-logo_alignment="left">
                    </div> */}
                    <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}>
                      <GoogleLogin
                        onSuccess={handleGoogleSuccess}
                        onError={handleGoogleError}
                      />
                    </GoogleOAuthProvider>
                    
                    
                    
                    
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
