import { useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import Field, { PasswordField } from '../../../components/ui/Field.jsx';
import Button from '../../../components/ui/Button.jsx';
import Alert from '../../../components/ui/Alert.jsx';
import { rutaInicioPorRol, useAuth } from '../../../context/AuthContext.jsx';
import { esCorreoUlima } from '../../../constantes/reglas.js';

export default function Login() {
  const { usuario, login } = useAuth();
  const navigate = useNavigate();
  const { state } = useLocation();
  const [form, setForm] = useState({ correo: '', contrasena: '', recordar: false });
  const [errores, setErrores] = useState({});
  const [errorGeneral, setErrorGeneral] = useState('');
  const [cargando, setCargando] = useState(false);

  // Si ya hay sesión, no tiene sentido mostrar el formulario.
  if (usuario) return <Navigate to={rutaInicioPorRol(usuario.rol)} replace />;

  const set = (campo) => (e) => setForm({ ...form, [campo]: e.target.type === 'checkbox' ? e.target.checked : e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    const nuevos = {};
    if (!esCorreoUlima(form.correo)) nuevos.correo = 'Usa tu correo institucional @ulima.edu.pe.';
    if (!form.contrasena) nuevos.contrasena = 'Ingresa tu contraseña.';
    setErrores(nuevos);
    setErrorGeneral('');
    if (Object.keys(nuevos).length) return;

    setCargando(true);
    try {
      const u = await login(form.correo, form.contrasena, form.recordar);
      navigate(state?.desde ?? rutaInicioPorRol(u.rol), { replace: true });
    } catch (err) {
      setErrorGeneral(err.message);
      if (err.status === 401) setErrores({ contrasena: 'Verifica tu contraseña.' });
      setCargando(false);
    }
  };

  return (
    <div className="grid min-h-[calc(100vh-64px-60px)] lg:grid-cols-2">
      {/* Fotografía con testimonio (mockup 1.2) */}
      <aside className="foto-vacia relative hidden lg:block">
        <span className="absolute inset-0 grid place-items-center">fotografía · estudiantes en sala</span>
        <figure className="absolute bottom-8 left-8 max-w-sm rounded-[6px] bg-white p-4 text-ink shadow-md [font-family:var(--font-body)]">
          <blockquote className="font-display text-base font-semibold leading-snug">
            «Reservamos la sala E-201 todos los martes para el trabajo del curso.»
          </blockquote>
          <figcaption className="mt-2 text-xs text-muted">Camila Rojas · Ingeniería de Sistemas</figcaption>
        </figure>
      </aside>

      <section className="grid place-items-center px-4 py-12 sm:px-6">
        <form onSubmit={onSubmit} noValidate className="w-full max-w-md">
          <h1 className="text-3xl font-extrabold">Iniciar sesión</h1>
          <p className="mt-2 text-sm text-muted">Usa tu correo institucional @ulima.edu.pe</p>

          {errorGeneral && <Alert tone="error" className="mt-6">{errorGeneral}</Alert>}

          <div className="mt-6 space-y-5">
            <Field
              label="Correo institucional" type="email" autoComplete="email"
              placeholder="nombre.apellido@ulima.edu.pe"
              value={form.correo} onChange={set('correo')} error={errores.correo}
            />
            <PasswordField
              autoComplete="current-password" placeholder="••••••••"
              value={form.contrasena} onChange={set('contrasena')} error={errores.contrasena}
            />
          </div>

          <div className="mt-4 flex items-center justify-between text-sm">
            <label className="flex items-center gap-2 text-muted">
              <input type="checkbox" checked={form.recordar} onChange={set('recordar')} className="h-4 w-4 accent-brand" />
              Recordarme
            </label>
            <Link to="/recuperar" className="font-semibold text-brand hover:text-brand-dark">¿Olvidaste tu contraseña?</Link>
          </div>

          <Button type="submit" loading={cargando} loadingText="Verificando…" className="mt-6 w-full">
            Ingresar
          </Button>

          <p className="mt-6 text-center text-sm text-muted">
            ¿No tienes cuenta? <Link to="/registro" className="font-semibold text-brand hover:text-brand-dark">Regístrate</Link>
          </p>
        </form>
      </section>
    </div>
  );
}
