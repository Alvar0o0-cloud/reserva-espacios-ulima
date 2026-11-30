// Cliente HTTP para la API de Express (segunda entrega).
// Los servicios de cada HU lo usarán en lugar de almacenLocal.js cuando el backend esté listo.
import { ErrorApi } from "./errores.js";
import { leerSesion } from "./sesion.js";

// Sin barra final, p. ej. https://reservaul-api.onrender.com
// Si la variable llega vacía (p. ej. sin configurar en GitHub), se usa el API local.
const API_URL = (import.meta.env.VITE_API_URL || "http://localhost:3000").replace(/\/$/, "");

export async function request(ruta, { method = "GET", body, query } = {}) {
  const url = new URL(`${API_URL}${ruta}`);
  if (query) {
    Object.entries(query).forEach(([clave, valor]) => {
      if (valor !== undefined && valor !== null && valor !== "") url.searchParams.set(clave, valor);
    });
  }

  const headers = { "Content-Type": "application/json" };
  const token = leerSesion()?.token;
  if (token) headers.Authorization = `Bearer ${token}`;

  let respuesta;
  try {
    respuesta = await fetch(url, { method, headers, body: body === undefined ? undefined : JSON.stringify(body) });
  } catch {
    throw new ErrorApi(0, "No se pudo conectar con el servidor. Revisa tu conexión.");
  }

  if (respuesta.status === 204) return null;
  const datos = await respuesta.json().catch(() => null);
  if (!respuesta.ok) {
    throw new ErrorApi(respuesta.status, datos?.mensaje ?? `Error ${respuesta.status}`, datos?.errores ?? {});
  }
  return datos;
}

export const api = {
  get: (ruta, query) => request(ruta, { query }),
  post: (ruta, body) => request(ruta, { method: "POST", body }),
  put: (ruta, body) => request(ruta, { method: "PUT", body }),
  patch: (ruta, body) => request(ruta, { method: "PATCH", body }),
  delete: (ruta) => request(ruta, { method: "DELETE" }),
};
