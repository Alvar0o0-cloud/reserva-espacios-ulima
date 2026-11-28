import { createContext, useContext, useState } from "react";
import { actualizarSesion, borrarSesion, guardarSesion, leerSesion } from "../api/sesion.js";
import { iniciarSesion } from "../features/acceso/servicios/authService.js";

// Sesión del usuario compartida por toda la aplicación (HU-1).
// Las vistas leen el usuario con useAuth(); nadie debe escribir nombres o roles a mano.
const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [sesion, setSesion] = useState(() => leerSesion());

  async function login(correo, contrasena, recordar = true) {
    const nueva = await iniciarSesion(correo, contrasena);
    guardarSesion(nueva, recordar);
    setSesion(nueva);
    return nueva.usuario;
  }

  function logout() {
    borrarSesion();
    setSesion(null);
  }

  // Tras editar el perfil, se refrescan los datos guardados en la sesión.
  function actualizarUsuario(usuario) {
    const nueva = { ...sesion, usuario };
    actualizarSesion(nueva);
    setSesion(nueva);
  }

  const valor = { usuario: sesion?.usuario ?? null, login, logout, actualizarUsuario };
  return <AuthContext.Provider value={valor}>{children}</AuthContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const contexto = useContext(AuthContext);
  if (!contexto) throw new Error("useAuth debe usarse dentro de <AuthProvider>.");
  return contexto;
}

// Ruta de inicio según el rol.
// eslint-disable-next-line react-refresh/only-export-components
export const rutaInicioPorRol = (rol) => (rol === "ENCARGADO" ? "/encargado/espacios" : "/buscar");
