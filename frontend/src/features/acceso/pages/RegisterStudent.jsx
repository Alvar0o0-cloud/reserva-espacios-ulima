import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { PublicLayout } from '../components/Layouts.jsx';
import Field, { PasswordField, SelectField } from '../components/Field.jsx';
import Button from '../components/Button.jsx';
import Modal from '../components/Modal.jsx';
import { careers, cycles } from '../data/spaces.js';
import { isUlimaEmail, hasMinAndUpper } from '../lib.js';

export default function RegisterStudent() {
  const navigate = useNavigate();
  const [f, setF] = useState({
    nombres: '', apellidos: '', email: '', password: '', confirm: '',
    carrera: careers[0], ciclo: cycles[0], accept: false,
  });
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [done, setDone] = useState(false);

  const set = (k) => (e) => setF({ ...f, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value });
  const blur = (k) => () => setTouched((t) => ({ ...t, [k]: true }));
  const show = (k) => touched[k] || submitted;

  // Validación en línea
  const errors = {};
  if (!f.nombres.trim()) errors.nombres = 'Ingresa tus nombres.';
  if (!f.apellidos.trim()) errors.apellidos = 'Ingresa tus apellidos.';
  if (!isUlimaEmail(f.email)) errors.email = 'El correo debe terminar en @ulima.edu.pe';
  if (!hasMinAndUpper(f.password)) errors.password = 'Usa al menos 8 caracteres y una mayúscula.';
  if (f.confirm !== f.password || !f.confirm) errors.confirm = 'Las contraseñas no coinciden.';
  if (!f.accept) errors.accept = 'Debes aceptar el reglamento para continuar.';

  const err = (k) => (show(k) ? errors[k] : undefined);

  const onSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    if (Object.keys(errors).length === 0) setDone(true); // aquí iría la llamada a tu API
  };

  return (
    <PublicLayout hideRegister>
      <div className="mx-auto max-w-2xl px-6 py-12">
        <form onSubmit={onSubmit} noValidate className="card p-8">
          <h1 className="text-3xl font-extrabold">Crear cuenta de estudiante</h1>
          <p className="mt-2 text-sm text-muted">Solo correos @ulima.edu.pe. La cuenta se activa al confirmar el correo.</p>

          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            <Field label="Nombres" value={f.nombres} onChange={set('nombres')} onBlur={blur('nombres')} error={err('nombres')} autoComplete="given-name" />
            <Field label="Apellidos" value={f.apellidos} onChange={set('apellidos')} onBlur={blur('apellidos')} error={err('apellidos')} autoComplete="family-name" />
            <Field
              className="sm:col-span-2" label="Correo institucional" type="email"
              value={f.email} onChange={set('email')} onBlur={blur('email')} error={err('email')}
              success={show('email') && !errors.email ? 'Correo institucional válido.' : undefined}
              autoComplete="email"
            />
            <PasswordField
              label="Contraseña" value={f.password} onChange={set('password')} onBlur={blur('password')}
              error={err('password')} success={f.password && !errors.password ? 'Cumple los 8 caracteres y una mayúscula.' : undefined}
              hint="Mínimo 8 caracteres y una mayúscula." autoComplete="new-password"
            />
            <PasswordField
              label="Confirmar contraseña" value={f.confirm} onChange={set('confirm')} onBlur={blur('confirm')}
              error={f.confirm || submitted ? errors.confirm : undefined} autoComplete="new-password"
            />
            <SelectField label="Carrera" options={careers} value={f.carrera} onChange={set('carrera')} />
            <SelectField label="Ciclo" options={cycles} value={f.ciclo} onChange={set('ciclo')} />
          </div>

          <div className="mt-6">
            <label className="flex items-start gap-2.5 text-sm">
              <input type="checkbox" checked={f.accept} onChange={set('accept')} className="mt-0.5 h-4 w-4 accent-brand" />
              Acepto el reglamento de uso de espacios y el registro de mis inasistencias.
            </label>
            {submitted && errors.accept && <p role="alert" className="mt-1 text-xs text-danger">{errors.accept}</p>}
          </div>

          <div className="mt-8 flex justify-end gap-3">
            <Button type="button" variant="outline" onClick={() => navigate('/login')}>Cancelar</Button>
            <Button type="submit">Crear cuenta</Button>
          </div>

          <p className="mt-6 text-sm text-muted">
            ¿Eres encargado de espacios? <Link to="/registro-encargado" className="font-semibold text-brand">Regístrate aquí</Link>
          </p>
        </form>
      </div>

      <Modal open={done} labelledBy="ok-title">
        <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-green-100 text-2xl text-success">✓</div>
        <h2 id="ok-title" className="mt-4 text-xl font-bold">Cuenta creada</h2>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          Enviamos un enlace de confirmación a <strong className="text-ink">{f.email}</strong>. Tienes 24 horas para activarla.
        </p>
        <Button className="mt-6 w-full" onClick={() => navigate('/login')}>Ir a iniciar sesión</Button>
      </Modal>
    </PublicLayout>
  );
}
