import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Field, { PasswordField, SelectField } from '../../../components/ui/Field.jsx';
import Button from '../../../components/ui/Button.jsx';
import Alert from '../../../components/ui/Alert.jsx';
import Modal from '../../../components/ui/Modal.jsx';
import { listarOpcionesAcademicas, registrarUsuario } from '../servicios/authService.js';
import { REGLA_CONTRASENA, esContrasenaValida, esCorreoUlima } from '../../../constantes/reglas.js';

export default function RegisterStudent() {
  const navigate = useNavigate();
  const [f, setF] = useState({
    nombres: '', apellidos: '', correo: '', contrasena: '', confirmar: '',
    carrera: '', ciclo: '', acepta: false,
  });
  const [tocados, setTocados] = useState({});
  const [enviado, setEnviado] = useState(false);
  const [erroresServidor, setErroresServidor] = useState({});
  const [errorGeneral, setErrorGeneral] = useState('');
  const [guardando, setGuardando] = useState(false);
  const [creado, setCreado] = useState(false);

  // Carreras y ciclos vienen del API (GET /carreras).
  const [opciones, setOpciones] = useState({ carreras: [], ciclos: [] });
  useEffect(() => {
    listarOpcionesAcademicas()
      .then((o) => {
        setOpciones(o);
        setF((prev) => ({ ...prev, carrera: prev.carrera || o.carreras[0], ciclo: prev.ciclo || o.ciclos[0] }));
      })
      .catch((err) => setErrorGeneral(err.message));
  }, []);

  const set = (k) => (e) => {
    setErroresServidor((prev) => ({ ...prev, [k]: undefined }));
    setF({ ...f, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value });
  };
  const blur = (k) => () => setTocados((t) => ({ ...t, [k]: true }));
  const mostrar = (k) => tocados[k] || enviado;

  // Validación en línea (el servicio la repite antes de guardar).
  const errores = {};
  if (!f.nombres.trim()) errores.nombres = 'Ingresa tus nombres.';
  if (!f.apellidos.trim()) errores.apellidos = 'Ingresa tus apellidos.';
  if (!esCorreoUlima(f.correo)) errores.correo = 'El correo debe terminar en @ulima.edu.pe';
  if (!esContrasenaValida(f.contrasena)) errores.contrasena = REGLA_CONTRASENA;
  if (!f.confirmar || f.confirmar !== f.contrasena) errores.confirmar = 'Las contraseñas no coinciden.';
  if (!f.acepta) errores.acepta = 'Debes aceptar el reglamento para continuar.';

  const err = (k) => erroresServidor[k] ?? (mostrar(k) ? errores[k] : undefined);

  const onSubmit = async (e) => {
    e.preventDefault();
    setEnviado(true);
    setErrorGeneral('');
    if (Object.keys(errores).length) return;
    setGuardando(true);
    try {
      await registrarUsuario({ ...f, rol: 'ESTUDIANTE' });
      setCreado(true);
    } catch (error) {
      setErroresServidor(error.errores ?? {});
      setErrorGeneral(error.message);
    } finally {
      setGuardando(false);
    }
  };

  return (
    <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6">
      <form onSubmit={onSubmit} noValidate className="card p-6 shadow-sm sm:p-8">
        <h1 className="text-3xl font-extrabold">Crear cuenta de estudiante</h1>
        <p className="mt-2 text-sm text-muted">Solo correos @ulima.edu.pe.</p>

        {errorGeneral && <Alert tone="error" className="mt-6">{errorGeneral}</Alert>}

        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          <Field label="Nombres" value={f.nombres} onChange={set('nombres')} onBlur={blur('nombres')} error={err('nombres')} autoComplete="given-name" />
          <Field label="Apellidos" value={f.apellidos} onChange={set('apellidos')} onBlur={blur('apellidos')} error={err('apellidos')} autoComplete="family-name" />
          <Field
            className="sm:col-span-2" label="Correo institucional" type="email"
            value={f.correo} onChange={set('correo')} onBlur={blur('correo')} error={err('correo')}
            success={mostrar('correo') && !err('correo') ? 'Correo institucional válido.' : undefined}
            autoComplete="email"
          />
          <PasswordField
            label="Contraseña" value={f.contrasena} onChange={set('contrasena')} onBlur={blur('contrasena')}
            error={err('contrasena')} success={f.contrasena && !errores.contrasena ? 'Contraseña válida.' : undefined}
            hint={REGLA_CONTRASENA} autoComplete="new-password"
          />
          <PasswordField
            label="Confirmar contraseña" value={f.confirmar} onChange={set('confirmar')} onBlur={blur('confirmar')}
            error={f.confirmar || enviado ? errores.confirmar : undefined} autoComplete="new-password"
          />
          <SelectField label="Carrera" options={opciones.carreras} value={f.carrera} onChange={set('carrera')} error={erroresServidor.carrera} />
          <SelectField label="Ciclo" options={opciones.ciclos} value={f.ciclo} onChange={set('ciclo')} error={erroresServidor.ciclo} />
        </div>

        <div className="mt-6">
          <label className="flex items-start gap-2.5 text-sm">
            <input type="checkbox" checked={f.acepta} onChange={set('acepta')} className="mt-0.5 h-4 w-4 accent-brand" />
            <span>Acepto el <Link to="/#reglas" className="font-semibold text-brand hover:underline">reglamento de uso de espacios</Link>.</span>
          </label>
          {enviado && errores.acepta && <p role="alert" className="mt-1 text-xs text-danger">{errores.acepta}</p>}
        </div>

        <div className="mt-8 flex justify-end gap-3">
          <Button type="button" variant="outline" onClick={() => navigate('/login')}>Cancelar</Button>
          <Button type="submit" loading={guardando} loadingText="Creando…">Crear cuenta</Button>
        </div>

        <p className="mt-6 text-sm text-muted">
          ¿Eres encargado de espacios? <Link to="/registro-encargado" className="font-semibold text-brand">Regístrate aquí</Link>
        </p>
      </form>

      <Modal open={creado} labelledBy="ok-title">
        <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-green-100 text-2xl text-success">✓</div>
        <h2 id="ok-title" className="mt-4 text-xl font-bold">Cuenta creada</h2>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          Ya puedes iniciar sesión con <strong className="text-ink">{f.correo}</strong>.
        </p>
        <Button className="mt-6 w-full" onClick={() => navigate('/login')}>Ir a iniciar sesión</Button>
      </Modal>
    </div>
  );
}
