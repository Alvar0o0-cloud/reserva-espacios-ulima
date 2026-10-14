import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { PublicLayout } from '../components/Layouts.jsx';
import Field, { PasswordField } from '../components/Field.jsx';
import Button from '../components/Button.jsx';
import Alert from '../components/Alert.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { isUlimaEmail } from '../lib.js';

const MAX_ATTEMPTS = 4;

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '', remember: false });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [failed, setFailed] = useState(0);

  const remaining = MAX_ATTEMPTS - failed;
  const locked = remaining <= 0;
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    const next = {};
    if (!isUlimaEmail(form.email)) next.email = 'Usa tu correo institucional @ulima.edu.pe.';
    if (!form.password) next.password = 'Ingresa tu contraseña.';
    setErrors(next);
    if (Object.keys(next).length) return;

    setLoading(true);
    const res = await login(form.email, form.password);
    setLoading(false);

    if (res.ok) {
      navigate(res.user.role === 'ENCARGADO' ? '/espacios' : '/buscar');
    } else {
      setFailed((n) => n + 1);
      setErrors({ password: 'Verifica tu contraseña.' });
    }
  };

  return (
    <PublicLayout hideLogin>
      <div className="grid min-h-[calc(100vh-64px-60px)] lg:grid-cols-2">
        {/* Panel lateral */}
        <aside className="hidden flex-col justify-end bg-brand-dark p-14 text-white lg:flex">
          <blockquote className="max-w-md font-display text-3xl font-bold leading-snug">
            «Reservamos la sala E-201 todos los martes para el trabajo del curso.»
          </blockquote>
          <p className="mt-5 text-sm text-white/70">Camila Rojas · Ingeniería de Sistemas</p>
        </aside>

        {/* Formulario */}
        <section className="grid place-items-center px-6 py-12">
          <form onSubmit={onSubmit} noValidate className="w-full max-w-md">
            <h1 className="text-3xl font-extrabold">Iniciar sesión</h1>
            <p className="mt-2 text-sm text-muted">Usa tu correo institucional @ulima.edu.pe</p>

            {failed > 0 && (
              <Alert tone="error" title="Error de credenciales" className="mt-6">
                {locked
                  ? 'Superaste los intentos permitidos. Tu cuenta quedó bloqueada temporalmente.'
                  : `Correo o contraseña incorrectos. Te quedan ${remaining} intentos antes del bloqueo temporal.`}
              </Alert>
            )}

            <div className="mt-6 space-y-5">
              <Field
                label="Correo institucional" type="email" autoComplete="email"
                placeholder="nombre.apellido@ulima.edu.pe"
                value={form.email} onChange={set('email')} error={errors.email} disabled={locked}
              />
              <PasswordField
                autoComplete="current-password" placeholder="••••••••"
                value={form.password} onChange={set('password')} error={errors.password} disabled={locked}
              />
            </div>

            <div className="mt-4 flex items-center justify-between text-sm">
              <label className="flex items-center gap-2">
                <input type="checkbox" checked={form.remember} onChange={set('remember')} className="h-4 w-4 accent-brand" />
                Recordarme
              </label>
              <Link to="/recuperar" className="font-semibold text-brand hover:text-brand-dark">¿Olvidaste tu contraseña?</Link>
            </div>

            <Button type="submit" loading={loading} loadingText="Verificando…" disabled={locked} className="mt-6 w-full">
              Ingresar
            </Button>

            <p className="mt-6 text-center text-sm text-muted">
              ¿No tienes cuenta? <Link to="/registro" className="font-semibold text-brand hover:text-brand-dark">Regístrate</Link>
            </p>
          </form>
        </section>
      </div>
    </PublicLayout>
  );
}
