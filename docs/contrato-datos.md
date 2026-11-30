# Contrato de datos · ReservaUL

Forma de las tablas compartidas. Es la interfaz entre las historias: cambiarla requiere acuerdo del grupo.
Los datos de prueba están en `frontend/src/data/semilla.json` y el backend los cargará con el seed de Prisma.

Alcance: HU-1 a HU-4. HU-5 (operación diaria) se retiró al quedar el grupo con cuatro integrantes; HU-6 y HU-7 no corresponden.

| Tabla | Dueña | Campos |
|---|---|---|
| `sede` | HU-2 | `id_sede`, `nombre` |
| `tipo_espacio` | HU-2 | `id_tipo_espacio`, `nombre` |
| `espacio` | HU-2 | `id_espacio`, `codigo` (único por sede, p. ej. `E-201`), `nombre`, `id_sede`, `id_tipo_espacio`, `pabellon`, `piso`, `aforo` (> 0), `descripcion`, `estado` (`DISPONIBLE` \| `MANTENIMIENTO` \| `BAJA`) |
| `foto_espacio` | HU-2 | `id_foto`, `id_espacio`, `url`, `orden` |
| `equipamiento` | HU-2 | `id_equipamiento`, `nombre` |
| `espacio_equipamiento` | HU-2 | `id_espacio`, `id_equipamiento`, `cantidad` |
| `horario_atencion` | HU-2 | `id_horario`, `id_espacio`, `dia_semana` (`LUNES`…`DOMINGO`), `hora_apertura`, `hora_cierre` (`HH:MM` o `null`), `duracion_bloque` (minutos), `activo` |
| `usuario` | HU-1 | `id_usuario`, `nombres`, `apellidos`, `correo` (único, `@ulima.edu.pe`), `contrasena`, `rol` (`ESTUDIANTE` \| `ENCARGADO`), `codigo`, `carrera`, `ciclo`, `id_sede` (solo encargado), `estado` (`ACTIVO`) |
| `bloque_horario` | HU-4 | `id_bloque`, `id_espacio`, `fecha` (`AAAA-MM-DD`), `hora_inicio`, `hora_fin` |
| `reserva` | HU-4 | `id_reserva`, `codigo_reserva` (`RSV-AAAA-NNNN`), `id_usuario`, `id_bloque`, `motivo`, `numero_asistentes`, `estado` (`CONFIRMADA` \| `CANCELADA`), `fecha_creacion`, `fecha_cancelacion`, `motivo_cancelacion` |
| `reserva_invitado` | HU-4 | `id_invitado`, `id_reserva`, `nombre`, `correo` |

## Reglas

- **Bloques libres (HU-3):** no se guardan. Se calculan con el `horario_atencion` del día menos las reservas `CONFIRMADA`. Un `bloque_horario` se crea la primera vez que alguien reserva ese bloque.
- **Estado "Finalizada":** no se guarda. Es una reserva `CONFIRMADA` cuyo bloque ya terminó.
- **Al reservar (HU-4):**
  - el espacio está `DISPONIBLE`;
  - el bloque cae dentro del horario y no ha empezado;
  - el bloque no tiene otra reserva confirmada;
  - el usuario no tiene otra reserva que se cruce ese día;
  - el usuario no pasa de **8 horas** confirmadas en la semana (lunes a domingo);
  - los asistentes van de 1 al aforo, y los invitados son como máximo `asistentes - 1`, con correo `@ulima.edu.pe` y sin repetirse.
- **Cancelar:** solo reservas `CONFIRMADA` y hasta **2 horas** antes del inicio.
- **Contraseña:** mínimo 8 caracteres, una mayúscula y un número. En el backend se guarda cifrada con bcrypt. La semilla la trae en texto solo para que el seed la cifre al cargarla.

## Errores

Los servicios lanzan `ErrorApi` (`src/api/errores.js`) con el código HTTP que devolverá el backend:

| Código | Cuándo |
|---|---|
| 400 | Validación (`errores` trae un objeto `{ campo: mensaje }`) |
| 401 | Sin sesión o credenciales incorrectas |
| 403 | El rol no tiene permiso |
| 404 | No existe, o no es del usuario |
| 409 | Conflicto de negocio: bloque tomado, cruce, tope semanal, plazo de cancelación |
