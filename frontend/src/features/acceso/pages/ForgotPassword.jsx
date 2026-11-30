import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Field, { PasswordField } from '../../../components/ui/Field.jsx';
import Button from '../../../components/ui/Button.jsx';
import Alert from '../../../components/ui/Alert.jsx';
import { REGLA_CONTRASENA, esContrasenaValida, esCorreoUlima } from '../../../constantes/reglas.js';
import { restablecerContrasena, solicitarRecuperacion } from '../servicios/authService.js';

const steps = ['Correo', 'Enlace', 'Nueva contraseña'];

// Pasos como pastillas (mockup 1.5): el actual en verde, el resto con borde.
function Stepper({ current }) {
  return (
    <ol className="mb-6 flex flex-wrap items-center justify-center gap-2" aria-label="Progreso">
      {steps.map((s, i) => {
        const n = i + 1;
        const active = n === current;
        const done = n < current;
        return (
          <li key={s} aria-current={active ? 'step' : undefined}
            className={`rounded-[3px] px-3 py-1.5 text-xs font-semibold ${active ? 'bg-brand text-white' : done ? 'bg-brand-light text-brand-dark' : 'border border-line bg-white text-muted'}`}>
            {done ? '✓ ' : ''}Paso {n} · {s}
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
  const [cargando, setCargando] = useState(false);
  const [listo, setListo] = useState(false);

  // El envío real de correos está fuera del alcance: el paso 2 simula abrir el enlace.
  const sendLink = async (e) => {
    e.preventDefault();
    if (!esCorreoUlima(email)) return setError({ email: 'Ingresa un correo institucional @ulima.edu.pe.' });
    setError({});
    setCargando(true);
    try {
      await solicitarRecuperacion(email);
      setStep(2);
    } catch (err) {
      setError({ email: err.errores?.correo ?? err.message });
    } finally {
      setCargando(false);
    }
  };

  const savePass = async (e) => {
    e.preventDefault();
    const next = {};
    if (!esContrasenaValida(pass.a)) next.a = REGLA_CONTRASENA;
    if (pass.a !== pass.b) next.b = 'Las contraseñas no coinciden.';
    setError(next);
    if (Object.keys(next).length) return;
    setCargando(true);
    try {
      await restablecerContrasena(email, pass.a);
      setListo(true);
    } catch (err) {
      setError({ a: err.errores?.nueva ?? err.message });
    } finally {
      setCargando(false);
    }
  };

  return (
    <div className="mx-auto max-w-xl px-4 py-12 sm:px-6">
        <Stepper current={step} />
        <div className="card p-6 shadow-sm sm:p-8">
          {step === 1 && (
            <form onSubmit={sendLink} noValidate>
              <h1 className="text-2xl font-extrabold">Ingresa tu correo institucional</h1>
              <p className="mt-2 text-sm text-muted">Te enviaremos un enlace para crear una nueva contraseña. El enlace vence en 30 minutos.</p>
              <Field className="mt-6" label="Correo institucional" type="email" value={email} onChange={(e) => setEmail(e.target.value)} error={error.email} placeholder="nombre.apellido@ulima.edu.pe" />
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Button type="button" variant="outline" onClick={() => navigate('/login')}>Volver al inicio de sesión</Button>
                <Button type="submit" loading={cargando} loadingText="Enviando…">Enviar enlace</Button>
              </div>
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

          {step === 3 && listo && (
            <div>
              <h1 className="text-2xl font-extrabold">Contraseña actualizada</h1>
              <Alert tone="success" className="mt-5">Ya puedes iniciar sesión con tu nueva contraseña.</Alert>
              <Button className="mt-8 w-full" onClick={() => navigate('/login')}>Ir a iniciar sesión</Button>
            </div>
          )}

          {step === 3 && !listo && (
            <form onSubmit={savePass} noValidate>
              <h1 className="text-2xl font-extrabold">Crea tu nueva contraseña</h1>
              <div className="mt-6 space-y-5">
                <PasswordField label="Nueva contraseña" value={pass.a} onChange={(e) => setPass({ ...pass, a: e.target.value })} error={error.a} hint={REGLA_CONTRASENA} autoComplete="new-password" />
                <PasswordField label="Confirmar nueva contraseña" value={pass.b} onChange={(e) => setPass({ ...pass, b: e.target.value })} error={error.b} autoComplete="new-password" />
              </div>
              <Button type="submit" loading={cargando} loadingText="Guardando…" className="mt-8 w-full">Guardar contraseña</Button>
            </form>
          )}
        </div>
        {step === 1 && (
          <Alert tone="info" className="mt-4">
            Si no recibes el correo en 5 minutos, revisa la carpeta de correo no deseado o escribe a reservas@ulima.edu.pe.
          </Alert>
        )}
    </div>
  );
}
