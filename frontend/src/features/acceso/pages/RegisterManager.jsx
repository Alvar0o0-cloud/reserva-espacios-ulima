import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { PublicLayout } from '../components/Layouts.jsx';
import Field, { PasswordField, SelectField } from '../components/Field.jsx';
import Button from '../components/Button.jsx';
import Alert from '../components/Alert.jsx';
import { campuses } from '../data/spaces.js';
import { isUlimaEmail, hasMinAndUpper } from '../lib.js';

export default function RegisterManager() {
  const navigate = useNavigate();
  const [f, setF] = useState({ nombres: '', apellidos: '', email: '', password: '', sede: campuses[0] });
  const [submitted, setSubmitted] = useState(false);
  const [sent, setSent] = useState(false);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const errors = {};
  if (!f.nombres.trim()) errors.nombres = 'Ingresa tus nombres.';
  if (!f.apellidos.trim()) errors.apellidos = 'Ingresa tus apellidos.';
  if (!isUlimaEmail(f.email)) errors.email = 'El correo debe terminar en @ulima.edu.pe';
  if (!hasMinAndUpper(f.password)) errors.password = 'Usa al menos 8 caracteres y una mayúscula.';
  const err = (k) => (submitted ? errors[k] : undefined);

  const onSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    if (Object.keys(errors).length === 0) setSent(true); // aquí iría la llamada a tu API
  };

  return (
    <PublicLayout footer="public">
      <div className="mx-auto max-w-2xl px-6 py-12">
        {sent ? (
          <div className="card p-8 text-center">
            <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-amber-100 text-2xl text-warning">⏳</div>
            <h1 className="mt-4 text-2xl font-extrabold">Solicitud enviada</h1>
            <p className="mx-auto mt-2 max-w-md text-sm text-muted">
              Tu cuenta queda pendiente de aprobación por la Dirección de Servicios Académicos. Te avisaremos a {f.email} cuando esté activa.
            </p>
            <Button className="mt-6" onClick={() => navigate('/')}>Volver al inicio</Button>
          </div>
        ) : (
          <form onSubmit={onSubmit} noValidate className="card p-8">
            <h1 className="text-3xl font-extrabold">Registro de encargado de espacios</h1>
            <p className="mt-2 text-sm text-muted">La cuenta queda pendiente de aprobación por la Dirección de Servicios Académicos.</p>
            <Alert tone="info" className="mt-6">No podrás ingresar hasta que tu solicitud sea aprobada.</Alert>

            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <Field label="Nombres" value={f.nombres} onChange={set('nombres')} error={err('nombres')} />
              <Field label="Apellidos" value={f.apellidos} onChange={set('apellidos')} error={err('apellidos')} />
              <Field className="sm:col-span-2" label="Correo institucional" type="email" value={f.email} onChange={set('email')} error={err('email')} />
              <PasswordField label="Contraseña" value={f.password} onChange={set('password')} error={err('password')} hint="Mínimo 8 caracteres y una mayúscula." autoComplete="new-password" />
              <SelectField label="Sede asignada" options={campuses} value={f.sede} onChange={set('sede')} />
            </div>

            <div className="mt-8 flex justify-end gap-3">
              <Button type="button" variant="outline" onClick={() => navigate('/login')}>Cancelar</Button>
              <Button type="submit">Enviar solicitud</Button>
            </div>
          </form>
        )}
      </div>
    </PublicLayout>
  );
}
