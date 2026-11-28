// Sede elegida en la cabecera (preferencia del navegador, no es un dato del sistema).
const CLAVE = 'reservaul:sede';

export function leerSedePreferida() {
  try {
    return localStorage.getItem(CLAVE) || '';
  } catch {
    return '';
  }
}

export function guardarSedePreferida(idSede) {
  try {
    localStorage.setItem(CLAVE, String(idSede));
  } catch {
    // sin almacenamiento: la preferencia dura hasta recargar
  }
}
