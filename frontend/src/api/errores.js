// Error común de toda la capa de servicios.
// Lleva el mismo código HTTP que devolverá el backend, para que las vistas
// manejen los errores igual hoy (datos locales) y mañana (API de Express).
export class ErrorApi extends Error {
  constructor(status, mensaje, errores = {}) {
    super(mensaje);
    this.name = "ErrorApi";
    this.status = status;
    this.errores = errores; // errores por campo: { campo: "mensaje" }
  }
}

export const errorValidacion = (errores, mensaje = "Revisa los datos ingresados.") => new ErrorApi(400, mensaje, errores);
export const errorNoAutorizado = (mensaje = "Inicia sesión para continuar.") => new ErrorApi(401, mensaje);
export const errorProhibido = (mensaje = "No tienes permisos para esta acción.") => new ErrorApi(403, mensaje);
export const errorNoEncontrado = (mensaje = "El recurso no existe.") => new ErrorApi(404, mensaje);
export const errorConflicto = (mensaje, errores = {}) => new ErrorApi(409, mensaje, errores);
