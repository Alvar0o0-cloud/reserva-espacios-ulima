import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { PublicLayout } from '../components/Layouts.jsx';
import Field, { PasswordField } from '../components/Field.jsx';
import Button from '../components/Button.jsx';
import Alert from '../components/Alert.jsx';
import { isUlimaEmail, hasMinAndUpper } from '../lib.js';

const steps = ['Correo', 'Enlace', 'Nueva contraseña'];

function Stepper({ current }) {
  return (
    <ol className="mb-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2" aria-label="Progreso">
      {steps.map((s, i) => {
        const n = i + 1;
        const active = n === current;
        const done = n < current;
        return (
          <li key={s} aria-current={active ? 'step' : undefined} className="flex items-center gap-2 text-sm">
            <span className={`grid h-6 w-6 place-items-center rounded-full text-xs font-bold ${active || done ? 'bg-brand text-white' : 'bg-line text-muted'}`}>
              {done ? '✓' : n}
            </span>
            <span className={active ? 'font-semibold text-ink' : 'text-muted'}>Paso {n} · {s}</span>
          </li>
        );
      })}
    </ol>
  );
}

export default function ForgotPassword() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState('');
  const [pass, setPass] = useState({ a: '', b: '' });
  const [error, setError] = useState({});

  const sendLink = (e) => {
    e.preventDefault();
    if (!isUlimaEmail(email)) return setError({ email: 'Ingresa un correo institucional @ulima.edu.pe.' });
    setError({});
    setStep(2); // aquí iría la llamada a tu API
  };

  const savePass = (e) => {
    e.preventDefault();
    const next = {};
    if (!hasMinAndUpper(pass.a)) next.a = 'Usa al menos 8 caracteres y una mayúscula.';
    if (pass.a !== pass.b) next.b = 'Las contraseñas no coinciden.';
    setError(next);
    if (!Object.keys(next).length) navigate('/login');
  };

  return (
    <PublicLayout>
      <div className="mx-auto max-w-xl px-6 py-12">
        <Stepper current={step} />
        <div className="card p-8">
          {step === 1 && (
            <form onSubmit={sendLink} noValidate>
              <h1 className="text-2xl font-extrabold">Ingresa tu correo institucional</h1>
              <p className="mt-2 text-sm text-muted">Te enviaremos un enlace para crear una nueva contraseña. El enlace vence en 30 minutos.</p>
              <Field className="mt-6" label="Correo institucional" type="email" value={email} onChange={(e) => setEmail(e.target.value)} error={error.email} placeholder="nombre.apellido@ulima.edu.pe" />
              <div className="mt-8 flex items-center justify-between">
                <Link to="/login" className="text-sm font-semibold text-brand hover:text-brand-dark">Volver al inicio de sesión</Link>
                <Button type="submit">Enviar enlace</Button>
              </div>
              <p className="mt-6 text-xs text-muted">
                Si no recibes el correo en 5 minutos, revisa la carpeta de correo no deseado o escribe a reservas@ulima.edu.pe.
              </p>
            </form>
          )}

          {step === 2 && (
            <div>
              <h1 className="text-2xl font-extrabold">Revisa tu correo</h1>
              <Alert tone="success" className="mt-5">Enviamos el enlace a {email}. Vence en 30 minutos.</Alert>
              <div className="mt-8 flex items-center justify-between">
                <Button variant="outline" onClick={() => setStep(1)}>Cambiar correo</Button>
                {/* Simula abrir el enlace del correo */}
                <Button onClick={() => setStep(3)}>Ya abrí el enlace</Button>
              </div>
            </div>
          )}

          {step === 3 && (
            <form onSubmit={savePass} noValidate>
              <h1 className="text-2xl font-extrabold">Crea tu nueva contraseña</h1>
              <div className="mt-6 space-y-5">
                <PasswordField label="Nueva contraseña" value={pass.a} onChange={(e) => setPass({ ...pass, a: e.target.value })} error={error.a} hint="Mínimo 8 caracteres y una mayúscula." autoComplete="new-password" />
                <PasswordField label="Confirmar nueva contraseña" value={pass.b} onChange={(e) => setPass({ ...pass, b: e.target.value })} error={error.b} autoComplete="new-password" />
              </div>
              <Button type="submit" className="mt-8 w-full">Guardar contraseña</Button>
            </form>
          )}
        </div>
      </div>
    </PublicLayout>
  );
}
