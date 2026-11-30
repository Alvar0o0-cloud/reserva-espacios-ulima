// HU-1 · Servicio de cuentas y acceso.
// Cada función indica el endpoint REST que la reemplazará en el backend.
// Hoy trabaja sobre la tabla USUARIO del almacén local.
import { guardarTablas, leerTablas, siguienteId, simularRed } from "../../../api/almacenLocal.js";
import { errorConflicto, errorNoAutorizado, errorNoEncontrado, errorValidacion } from "../../../api/errores.js";
import { CARRERAS, CICLOS, REGLA_CONTRASENA, ROLES, esContrasenaValida, esCorreoUlima } from "../../../constantes/reglas.js";

// Nunca se devuelve la contraseña a las vistas.
export function sinContrasena(usuario) {
  const copia = { ...usuario };
  delete copia.contrasena;
  return copia;
}

const normalizarCorreo = (correo) => String(correo ?? "").trim().toLowerCase();
const buscarPorCorreo = (tablas, correo) => tablas.usuario.find((u) => u.correo === normalizarCorreo(correo));

function validarDatosPersonales(datos) {
  const errores = {};
  if (!String(datos.nombres ?? "").trim()) errores.nombres = "Ingresa tus nombres.";
  if (!String(datos.apellidos ?? "").trim()) errores.apellidos = "Ingresa tus apellidos.";
  return errores;
}

// POST /auth/login  { correo, contrasena } -> { usuario, token }
export async function iniciarSesion(correo, contrasena) {
  await simularRed(600);
  const usuario = buscarPorCorreo(leerTablas(), correo);
  if (!usuario || usuario.contrasena !== contrasena) throw errorNoAutorizado("Correo o contraseña incorrectos.");
  if (usuario.estado !== "ACTIVO") throw errorNoAutorizado("Tu cuenta no está activa.");
  return { usuario: sinContrasena(usuario), token: `local-${usuario.id_usuario}` };
}

// POST /auth/registro  { nombres, apellidos, correo, contrasena, rol, carrera, ciclo, id_sede }
export async function registrarUsuario(datos) {
  await simularRed();
  const tablas = leerTablas();
  const rol = datos.rol === ROLES.ENCARGADO ? ROLES.ENCARGADO : ROLES.ESTUDIANTE;

  const errores = validarDatosPersonales(datos);
  if (!esCorreoUlima(datos.correo)) errores.correo = "El correo debe terminar en @ulima.edu.pe.";
  else if (buscarPorCorreo(tablas, datos.correo)) errores.correo = "Ya existe una cuenta con este correo.";
  if (!esContrasenaValida(datos.contrasena)) errores.contrasena = REGLA_CONTRASENA;
  if (rol === ROLES.ESTUDIANTE) {
    if (!CARRERAS.includes(datos.carrera)) errores.carrera = "Elige tu carrera.";
    if (!CICLOS.includes(datos.ciclo)) errores.ciclo = "Elige tu ciclo.";
  } else if (!tablas.sede.some((s) => s.id_sede === Number(datos.id_sede))) {
    errores.id_sede = "Elige la sede asignada.";
  }
  if (Object.keys(errores).length) {
    throw errores.correo === "Ya existe una cuenta con este correo."
      ? errorConflicto(errores.correo, errores)
      : errorValidacion(errores);
  }

  const nuevo = {
    id_usuario: siguienteId(tablas.usuario, "id_usuario"),
    nombres: datos.nombres.trim(),
    apellidos: datos.apellidos.trim(),
    correo: normalizarCorreo(datos.correo),
    contrasena: datos.contrasena,
    rol,
    codigo: null,
    carrera: rol === ROLES.ESTUDIANTE ? datos.carrera : null,
    ciclo: rol === ROLES.ESTUDIANTE ? datos.ciclo : null,
    id_sede: rol === ROLES.ENCARGADO ? Number(datos.id_sede) : null,
    estado: "ACTIVO",
  };
  tablas.usuario.push(nuevo);
  guardarTablas(tablas);
  return sinContrasena(nuevo);
}

// PUT /usuarios/me  { nombres, apellidos, carrera, ciclo }
export async function actualizarPerfil(idUsuario, datos) {
  await simularRed();
  const tablas = leerTablas();
  const usuario = tablas.usuario.find((u) => u.id_usuario === idUsuario);
  if (!usuario) throw errorNoEncontrado("La cuenta no existe.");

  const errores = validarDatosPersonales(datos);
  if (usuario.rol === ROLES.ESTUDIANTE) {
    if (!CARRERAS.includes(datos.carrera)) errores.carrera = "Elige tu carrera.";
    if (!CICLOS.includes(datos.ciclo)) errores.ciclo = "Elige tu ciclo.";
  }
  if (Object.keys(errores).length) throw errorValidacion(errores);

  usuario.nombres = datos.nombres.trim();
  usuario.apellidos = datos.apellidos.trim();
  if (usuario.rol === ROLES.ESTUDIANTE) {
    usuario.carrera = datos.carrera;
    usuario.ciclo = datos.ciclo;
  }
  guardarTablas(tablas);
  return sinContrasena(usuario);
}

// PUT /usuarios/me/contrasena  { actual, nueva }
export async function cambiarContrasena(idUsuario, actual, nueva) {
  await simularRed();
  const tablas = leerTablas();
  const usuario = tablas.usuario.find((u) => u.id_usuario === idUsuario);
  if (!usuario) throw errorNoEncontrado("La cuenta no existe.");
  if (usuario.contrasena !== actual) throw errorValidacion({ actual: "La contraseña actual no es correcta." });
  if (!esContrasenaValida(nueva)) throw errorValidacion({ nueva: REGLA_CONTRASENA });
  usuario.contrasena = nueva;
  guardarTablas(tablas);
}

// POST /auth/recuperar  { correo }
// No se envían correos reales (fuera del alcance): el servidor solo confirma la solicitud.
export async function solicitarRecuperacion(correo) {
  await simularRed();
  if (!esCorreoUlima(correo)) throw errorValidacion({ correo: "Ingresa un correo institucional @ulima.edu.pe." });
}

// POST /auth/restablecer  { correo, nueva }
export async function restablecerContrasena(correo, nueva) {
  await simularRed();
  const tablas = leerTablas();
  const usuario = buscarPorCorreo(tablas, correo);
  if (!esContrasenaValida(nueva)) throw errorValidacion({ nueva: REGLA_CONTRASENA });
  // Por seguridad no se revela si el correo existe.
  if (usuario) {
    usuario.contrasena = nueva;
    guardarTablas(tablas);
  }
}

// GET /sedes
export async function listarSedes() {
  await simularRed(100);
  return leerTablas().sede;
}
