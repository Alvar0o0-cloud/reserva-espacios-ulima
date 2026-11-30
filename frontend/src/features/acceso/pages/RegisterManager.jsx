import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Field, { PasswordField, SelectField } from '../../../components/ui/Field.jsx';
import Button from '../../../components/ui/Button.jsx';
import Alert from '../../../components/ui/Alert.jsx';
import { listarSedes, registrarUsuario } from '../servicios/authService.js';
import { REGLA_CONTRASENA, esContrasenaValida, esCorreoUlima } from '../../../constantes/reglas.js';

export default function RegisterManager() {
  const navigate = useNavigate();
  const [sedes, setSedes] = useState([]);
  const [f, setF] = useState({ nombres: '', apellidos: '', correo: '', contrasena: '', id_sede: '' });
  const [enviado, setEnviado] = useState(false);
  const [erroresServidor, setErroresServidor] = useState({});
  const [errorGeneral, setErrorGeneral] = useState('');
  const [guardando, setGuardando] = useState(false);
  const [creado, setCreado] = useState(false);

  useEffect(() => {
    listarSedes().then((lista) => {
      setSedes(lista);
      setF((actual) => ({ ...actual, id_sede: actual.id_sede || String(lista[0]?.id_sede ?? '') }));
    });
  }, []);

  const set = (k) => (e) => {
    setErroresServidor((prev) => ({ ...prev, [k]: undefined }));
    setF({ ...f, [k]: e.target.value });
  };

  const errores = {};
  if (!f.nombres.trim()) errores.nombres = 'Ingresa tus nombres.';
  if (!f.apellidos.trim()) errores.apellidos = 'Ingresa tus apellidos.';
  if (!esCorreoUlima(f.correo)) errores.correo = 'El correo debe terminar en @ulima.edu.pe';
  if (!esContrasenaValida(f.contrasena)) errores.contrasena = REGLA_CONTRASENA;
  const err = (k) => erroresServidor[k] ?? (enviado ? errores[k] : undefined);

  const onSubmit = async (e) => {
    e.preventDefault();
    setEnviado(true);
    setErrorGeneral('');
    if (Object.keys(errores).length) return;
    setGuardando(true);
    try {
      await registrarUsuario({ ...f, rol: 'ENCARGADO' });
      setCreado(true);
    } catch (error) {
      setErroresServidor(error.errores ?? {});
      setErrorGeneral(error.message);
    } finally {
      setGuardando(false);
    }
  };

  if (creado) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6">
        <div className="card p-8 text-center">
          <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-green-100 text-2xl text-success">✓</div>
          <h1 className="mt-4 text-2xl font-extrabold">Cuenta de encargado creada</h1>
          <p className="mx-auto mt-2 max-w-md text-sm text-muted">Ya puedes iniciar sesión con {f.correo}.</p>
          <Button className="mt-6" onClick={() => navigate('/login')}>Ir a iniciar sesión</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6">
      <form onSubmit={onSubmit} noValidate className="card p-6 shadow-sm sm:p-8">
        <h1 className="text-3xl font-extrabold">Registro de encargado de espacios</h1>
        <Alert tone="info" className="mt-4">El encargado administra el catálogo de espacios de la sede asignada.</Alert>

        {errorGeneral && <Alert tone="error" className="mt-4">{errorGeneral}</Alert>}

        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          <Field label="Nombres" value={f.nombres} onChange={set('nombres')} error={err('nombres')} />
          <Field label="Apellidos" value={f.apellidos} onChange={set('apellidos')} error={err('apellidos')} />
          <Field className="sm:col-span-2" label="Correo institucional" type="email" value={f.correo} onChange={set('correo')} error={err('correo')} />
          <PasswordField label="Contraseña" value={f.contrasena} onChange={set('contrasena')} error={err('contrasena')} hint={REGLA_CONTRASENA} autoComplete="new-password" />
          <SelectField
            label="Sede asignada"
            options={sedes.map((s) => ({ valor: String(s.id_sede), etiqueta: s.nombre }))}
            value={f.id_sede} onChange={set('id_sede')} error={erroresServidor.id_sede}
          />
        </div>

        <div className="mt-8 flex justify-end gap-3 border-t border-line pt-5">
          <Button type="button" variant="outline" onClick={() => navigate('/login')}>Cancelar</Button>
          <Button type="submit" loading={guardando} loadingText="Creando…">Crear cuenta</Button>
        </div>
      </form>
    </div>
  );
}
