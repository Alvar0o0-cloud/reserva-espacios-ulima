// Base de datos TEMPORAL en el navegador (primera entrega y transición).
//
// Guarda las mismas tablas del contrato de datos (data/semilla.json) en localStorage.
// Los servicios de cada HU leen y escriben aquí con la misma forma que tendrá PostgreSQL.
// Cuando el backend esté listo, cada servicio reemplaza estas llamadas por api.get/post/...
// (src/api/cliente.js) y este archivo se elimina.
import semilla from "../data/semilla.json";

const CLAVE = "reservaul:datos:v2";
let cache = null;

function copiaSemilla() {
  return structuredClone(semilla);
}

export function leerTablas() {
  if (cache) return cache;
  try {
    const guardado = localStorage.getItem(CLAVE);
    cache = guardado ? JSON.parse(guardado) : copiaSemilla();
  } catch {
    cache = copiaSemilla();
  }
  return cache;
}

export function guardarTablas(tablas) {
  cache = tablas;
  try {
    localStorage.setItem(CLAVE, JSON.stringify(tablas));
  } catch {
    // Si no hay espacio o está bloqueado, los cambios viven solo en memoria.
  }
}

// Vuelve a los datos de la semilla (útil antes de una demo).
export function restablecerDatos() {
  cache = null;
  try {
    localStorage.removeItem(CLAVE);
  } catch {
    // nada que borrar
  }
}

export const siguienteId = (filas, campo) => filas.reduce((max, fila) => Math.max(max, fila[campo]), 0) + 1;

// Simula la demora de la red para que se vean los estados de carga.
export const simularRed = (ms = 250) => new Promise((resolver) => setTimeout(resolver, ms));
