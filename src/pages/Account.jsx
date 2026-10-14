import { useState } from 'react';
import { AppLayout } from '../components/Layouts.jsx';
import Field, { PasswordField, SelectField } from '../components/Field.jsx';
import Button from '../components/Button.jsx';
import Alert from '../components/Alert.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { careers, cycles } from '../data/spaces.js';
import { hasMinUpperNumber } from '../lib.js';

export default function Account() {
  const { user } = useAuth();
  const initial = { nombres: user.nombres, apellidos: user.apellidos, carrera: user.carrera || careers[0], ciclo: user.ciclo || cycles[0] };
  const [data, setData] = useState(initial);
  const [saved, setSaved] = useState(false);
  const [pw, setPw] = useState({ actual: '', nueva: '', confirmar: '' });
  const [pwErr, setPwErr] = useState({});
  const [pwOk, setPwOk] = useState(false);

  const set = (k) => (e) => { setSaved(false); setData({ ...data, [k]: e.target.value }); };

  const updatePassword = (e) => {
    e.preventDefault();
    const next = {};
    if (!pw.actual) next.actual = 'Ingresa tu contraseña actual.';
    if (!hasMinUpperNumber(pw.nueva)) next.nueva = 'Usa mínimo 8 caracteres, una mayúscula y un número.';
    if (pw.nueva !== pw.confirmar) next.confirmar = 'Las contraseñas no coinciden.';
    setPwErr(next);
    setPwOk(false);
    if (!Object.keys(next).length) { setPwOk(true); setPw({ actual: '', nueva: '', confirmar: '' }); } // llamada a tu API
  };

  const used = 5, max = 8;

  return (
    <AppLayout>
      <div className="mx-auto max-w-[1100px] px-6 py-10 lg:px-10">
        <h1 className="text-3xl font-extrabold">Mi cuenta</h1>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_320px]">
          <div className="space-y-6">
            {/* Datos personales */}
            <form className="card p-6" onSubmit={(e) => { e.preventDefault(); setSaved(true); }}>
              <h2 className="text-lg font-bold">Datos personales</h2>
              {saved && <Alert tone="success" className="mt-4">Cambios guardados.</Alert>}
              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                <Field label="Nombres" value={data.nombres} onChange={set('nombres')} />
                <Field label="Apellidos" value={data.apellidos} onChange={set('apellidos')} />
                <Field className="sm:col-span-2" label="Correo institucional" value={user.email || 'camila.rojas@ulima.edu.pe'} disabled hint="No editable." readOnly />
                <Field label="Código" value={user.codigo || '—'} disabled readOnly />
                <span className="hidden sm:block" />
                <SelectField label="Carrera" options={careers} value={data.carrera} onChange={set('carrera')} />
                <SelectField label="Ciclo" options={cycles} value={data.ciclo} onChange={set('ciclo')} />
              </div>
              <div className="mt-6 flex justify-end gap-3">
                <Button type="button" variant="outline" onClick={() => { setData(initial); setSaved(false); }}>Descartar</Button>
                <Button type="submit">Guardar cambios</Button>
              </div>
            </form>

            {/* Cambiar contraseña */}
            <form className="card p-6" onSubmit={updatePassword} noValidate>
              <h2 className="text-lg font-bold">Cambiar contraseña</h2>
              {pwOk && <Alert tone="success" className="mt-4">Contraseña actualizada.</Alert>}
              <div className="mt-5 space-y-5">
                <PasswordField label="Contraseña actual" value={pw.actual} onChange={(e) => setPw({ ...pw, actual: e.target.value })} error={pwErr.actual} autoComplete="current-password" />
                <PasswordField label="Nueva contraseña" value={pw.nueva} onChange={(e) => setPw({ ...pw, nueva: e.target.value })} error={pwErr.nueva} hint="Mínimo 8 caracteres, una mayúscula y un número." autoComplete="new-password" />
                <PasswordField label="Confirmar nueva contraseña" value={pw.confirmar} onChange={(e) => setPw({ ...pw, confirmar: e.target.value })} error={pwErr.confirmar} autoComplete="new-password" />
              </div>
              <div className="mt-6 flex justify-end">
                <Button type="submit">Actualizar contraseña</Button>
              </div>
            </form>
          </div>

          {/* Uso de la semana */}
          <aside className="card h-fit p-6">
            <p className="label">Uso de la semana (14/09 – 19/09)</p>
            <p className="font-display text-3xl font-extrabold">{used} <span className="text-base font-semibold text-muted">de {max} horas reservadas</span></p>
            <div className="mt-4 h-2.5 overflow-hidden rounded-full bg-line" role="progressbar" aria-valuenow={used} aria-valuemin={0} aria-valuemax={max}>
              <div className="h-full rounded-full bg-brand" style={{ width: `${(used / max) * 100}%` }} />
            </div>
            <p className="mt-5 text-sm text-warning">1 inasistencia acumulada.</p>
          </aside>
        </div>
      </div>
    </AppLayout>
  );
}
