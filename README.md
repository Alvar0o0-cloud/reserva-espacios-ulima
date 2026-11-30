# ReservaUL · Reserva de espacios de estudio y laboratorios

Proyecto de Programación Web 2026-2 (Universidad de Lima). El grupo tiene cuatro integrantes, así que el alcance es **HU-1 a HU-4**:

| HU | Historia | Carpeta |
|---|---|---|
| HU-1 | Cuenta y acceso | `frontend/src/features/acceso` |
| HU-2 | Catálogo de espacios | `frontend/src/features/catalogo` |
| HU-3 | Disponibilidad y búsqueda | `frontend/src/features/disponibilidad` |
| HU-4 | Reservas | `frontend/src/features/reservas` |

HU-5 (operación diaria) se retiró del alcance, de acuerdo con el docente.

- App publicada: https://alvar0o0-cloud.github.io/reserva-espacios-ulima/
- API (Express + Prisma + PostgreSQL en Render): https://reservaul-api.onrender.com · código en [reserva-espacios-ulima-api](https://github.com/Alvar0o0-cloud/reserva-espacios-ulima-api)

Todos los datos vienen del API. El plan gratis de Render apaga el API tras 15 minutos sin uso: la primera carga después puede tardar cerca de un minuto.

## Iniciar el frontend

```bash
cd frontend
npm ci
npm run dev
```

En Windows PowerShell, usar `npm.cmd` en lugar de `npm`.

En desarrollo el frontend llama al API en `http://localhost:3000` (levántalo con el README del repo del API). Para usar el API de Render desde tu PC, crea `frontend/.env.development.local` con `VITE_API_URL=https://reservaul-api.onrender.com`. El build publicado usa `frontend/.env.production`.

Las cuentas de prueba están en la tabla `usuario` de `prisma/semilla.json` del repo del API; todas usan la misma contraseña de prueba, que figura en esa tabla:

- `camila.rojas@ulima.edu.pe`: estudiante con reservas.
- `sebastian.loayza@ulima.edu.pe`: estudiante sin reservas.
- `jramirez@ulima.edu.pe`: encargado.

## Estructura del frontend

```
frontend/src/
├── api/              Capa de acceso a datos común
│   ├── cliente.js        fetch al API de Express (VITE_API_URL + token; un 401 cierra la sesión)
│   ├── errores.js        ErrorApi con códigos HTTP (400, 401, 403, 404, 409)
│   └── sesion.js         sesión del usuario en el navegador
├── components/       Componentes comunes del grupo
│   ├── layout/           Header (menú según rol), Footer, Layout
│   ├── ui/               Button, Field, Alert, Modal, ModalConfirmacion, EstadoVacio, RoleBadge
│   └── RutaProtegida.jsx protección por sesión y por rol
├── context/          AuthContext (usuario en sesión)
├── constantes/       reglas.js: tope semanal, cancelación, validaciones compartidas
├── utils/            fechas.js, texto.js
└── features/<hu>/
    ├── paginas/ (o pages/)  vistas
    ├── componentes/         componentes propios de la HU
    └── servicios/           única puerta a los datos de la HU
```

**Regla de capas:** las vistas nunca usan `fetch`. Siempre llaman a una función de `servicios/`, que llama al API con `api.get/post/put/patch/delete` (`api/cliente.js`). Cada función indica en un comentario su endpoint, por ejemplo `// POST /reservas`.

El contrato de datos y las reglas de negocio están en [`docs/contrato-datos.md`](docs/contrato-datos.md).

## Revisar antes de un pull request

```bash
cd frontend
npm run lint
npm run build
```

## Despliegue en GitHub Pages

El workflow [`.github/workflows/desplegar-frontend.yml`](.github/workflows/desplegar-frontend.yml) compila `frontend/` y lo publica en GitHub Pages cada vez que se actualiza `main`. También se puede lanzar a mano desde la pestaña Actions.

La app usa `HashRouter` (las direcciones quedan como `/#/mis-reservas`) y `base: './'` en Vite, porque GitHub Pages solo sirve archivos: con rutas normales, recargar una página daría 404.

Configuración única en GitHub:

1. El repositorio debe ser público, o la cuenta debe tener GitHub Pro, para que Pages funcione.
2. Settings → Pages → Source: **GitHub Actions**.
3. Cuando el API esté en Render: Settings → Secrets and variables → Actions → **Variables** → `VITE_API_URL` con la URL del API, sin barra final.

La app queda en `https://alvar0o0-cloud.github.io/reserva-espacios-ulima/`. El API debe aceptar ese origen en `CORS_ORIGINS` (`https://alvar0o0-cloud.github.io`).

## Trabajo en equipo

- `main`: versión que se entrega y se despliega.
- `integracion/reservaul`: integración del trabajo del grupo.
- Cada integrante trabaja en su propia rama y propone sus cambios con un pull request hacia `integracion/reservaul`, revisado por otro integrante.
- Se respetan el contrato de datos y los componentes comunes.
