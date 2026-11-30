// Sesión del usuario en el navegador: { usuario, token }.
// En la segunda entrega el token será el JWT que devuelva POST /auth/login.
// "Recordarme" la guarda en localStorage (sobrevive al cerrar el navegador);
// sin marcarlo va a sessionStorage (se borra al cerrar la pestaña).
const CLAVE_SESION = 'reservaul:sesion';

function leerDe(almacen) {
  try {
    return JSON.parse(almacen.getItem(CLAVE_SESION));
  } catch {
    return null;
  }
}

export function leerSesion() {
  return leerDe(sessionStorage) ?? leerDe(localStorage);
}

export function guardarSesion(sesion, recordar = true) {
  try {
    borrarSesion();
    (recordar ? localStorage : sessionStorage).setItem(CLAVE_SESION, JSON.stringify(sesion));
  } catch {
    // Sin almacenamiento (modo privado): la sesión dura mientras la página esté abierta.
  }
}

// Reemplaza los datos guardados donde ya esté la sesión.
export function actualizarSesion(sesion) {
  const enLocal = leerDe(localStorage) !== null;
  guardarSesion(sesion, enLocal);
}

export function borrarSesion() {
  try {
    localStorage.removeItem(CLAVE_SESION);
    sessionStorage.removeItem(CLAVE_SESION);
  } catch {
    // nada que borrar
  }
}
