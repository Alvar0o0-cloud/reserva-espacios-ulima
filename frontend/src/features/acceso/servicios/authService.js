// HU-1 · Servicio de cuentas y acceso: llama al API de Express (src/api/cliente.js).
// El usuario de la sesión sale del token; los parámetros idUsuario quedan por compatibilidad.
import { api } from "../../../api/cliente.js";

// POST /auth/login  { correo, contrasena } -> { usuario, token }
export const iniciarSesion = (correo, contrasena) => api.post("/auth/login", { correo, contrasena });

// POST /auth/registro
export const registrarUsuario = (datos) => api.post("/auth/registro", datos);

// PUT /usuarios/me  { nombres, apellidos, carrera, ciclo }
export const actualizarPerfil = (_idUsuario, datos) => api.put("/usuarios/me", datos);

// PUT /usuarios/me/contrasena  { actual, nueva }
export const cambiarContrasena = (_idUsuario, actual, nueva) => api.put("/usuarios/me/contrasena", { actual, nueva });

// POST /auth/recuperar  { correo } -> { mensaje }
export const solicitarRecuperacion = (correo) => api.post("/auth/recuperar", { correo });

// POST /auth/restablecer  { correo, codigo, nueva }
export const restablecerContrasena = (correo, codigo, nueva) => api.post("/auth/restablecer", { correo, codigo, nueva });

// GET /sedes
export const listarSedes = () => api.get("/sedes");

// GET /carreras -> { carreras, ciclos }
export const listarOpcionesAcademicas = () => api.get("/carreras");
