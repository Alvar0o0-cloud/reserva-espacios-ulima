// Reglas de negocio y catálogos compartidos por todas las historias.
// El backend repite estas mismas validaciones: el cliente solo las usa para avisar antes.

export const ROLES = { ESTUDIANTE: "ESTUDIANTE", ENCARGADO: "ENCARGADO" };

// HU-4: tope de horas reservadas por semana (lunes a domingo) y ventana de cancelación.
export const TOPE_HORAS_SEMANA = 8;
export const HORAS_MINIMAS_CANCELACION = 2;
export const LIMITE_MOTIVO = 200;

// RESERVA.estado guardado en la base. "Finalizada" no se guarda: se calcula
// cuando el bloque de una reserva confirmada ya terminó.
export const ESTADOS_RESERVA = {
  CONFIRMADA: { etiqueta: "Confirmada", clases: "bg-blue-50 text-info" },
  FINALIZADA: { etiqueta: "Finalizada", clases: "bg-green-50 text-success" },
  CANCELADA: { etiqueta: "Cancelada", clases: "bg-slate-100 text-muted" },
};

export const CARRERAS = [
  "Ingeniería de Sistemas",
  "Ingeniería Industrial",
  "Arquitectura",
  "Comunicación",
  "Derecho",
  "Administración",
  "Psicología",
];

export const CICLOS = ["Primero", "Segundo", "Tercero", "Cuarto", "Quinto", "Sexto", "Séptimo", "Octavo", "Noveno", "Décimo"];

export const REGLAS_DESTACADAS = [
  {
    titulo: `Tope de ${TOPE_HORAS_SEMANA} horas semanales`,
    texto: `Cada estudiante reserva hasta ${TOPE_HORAS_SEMANA} horas por semana entre todos los espacios.`,
  },
  {
    titulo: "Respeta el aforo",
    texto: "Declara cuántas personas asistirán. No se aceptan reservas que superen el aforo del espacio.",
  },
  {
    titulo: `Cancelación con ${HORAS_MINIMAS_CANCELACION} horas`,
    texto: `Puedes cancelar tu reserva hasta ${HORAS_MINIMAS_CANCELACION} horas antes del inicio del bloque.`,
  },
];

export const esCorreoUlima = (valor) => /^[^\s@]+@ulima\.edu\.pe$/i.test(String(valor ?? "").trim());
export const esContrasenaValida = (valor) => String(valor ?? "").length >= 8 && /[A-Z]/.test(valor) && /\d/.test(valor);
export const REGLA_CONTRASENA = "Mínimo 8 caracteres, una mayúscula y un número.";
