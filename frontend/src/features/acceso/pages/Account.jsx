import { useEffect, useState } from 'react';
import Field, { PasswordField, SelectField } from '../../../components/ui/Field.jsx';
import Button from '../../../components/ui/Button.jsx';
import Alert from '../../../components/ui/Alert.jsx';
import { useAuth } from '../../../context/AuthContext.jsx';
import { actualizarPerfil, cambiarContrasena, listarOpcionesAcademicas } from '../servicios/authService.js';
import { resumenSemanal } from '../../reservas/servicios/reservasService.js';
import { REGLA_CONTRASENA, esContrasenaValida } from '../../../constantes/reglas.js';
import { formatoCorto } from '../../../utils/fechas.js';

const datosIniciales = (u) => ({
  nombres: u.nombres,
  apellidos: u.apellidos,
  carrera: u.carrera ?? '',
  ciclo: u.ciclo ?? '',
});

export default function Account() {
  const { usuario, actualizarUsuario } = useAuth();
  const esEstudiante = usuario.rol === 'ESTUDIANTE';
  const [datos, setDatos] = useState(() => datosIniciales(usuario));
  const [erroresDatos, setErroresDatos] = useState({});
  const [avisoDatos, setAvisoDatos] = useState(null);
  const [guardandoDatos, setGuardandoDatos] = useState(false);

  const [pw, setPw] = useState({ actual: '', nueva: '', confirmar: '' });
  const [erroresPw, setErroresPw] = useState({});
  const [avisoPw, setAvisoPw] = useState(null);
  const [guardandoPw, setGuardandoPw] = useState(false);

  const [uso, setUso] = useState(null);
  // Carreras y ciclos vienen del API (GET /carreras).
  const [opciones, setOpciones] = useState({ carreras: [], ciclos: [] });
  useEffect(() => {
    if (!esEstudiante) return;
    resumenSemanal(usuario.id_usuario).then(setUso);
    listarOpcionesAcademicas()
      .then((o) => {
        setOpciones(o);
        setDatos((prev) => ({ ...prev, carrera: prev.carrera || o.carreras[0], ciclo: prev.ciclo || o.ciclos[0] }));
      })
      .catch((err) => setAvisoDatos({ tono: 'error', texto: err.message }));
  }, [esEstudiante, usuario.id_usuario]);

  const set = (k) => (e) => { setAvisoDatos(null); setDatos({ ...datos, [k]: e.target.value }); };

  const guardarDatos = async (e) => {
    e.preventDefault();
    setGuardandoDatos(true);
    setErroresDatos({});
    try {
      const actualizado = await actualizarPerfil(usuario.id_usuario, datos);
      actualizarUsuario(actualizado);
      setAvisoDatos({ tono: 'success', texto: 'Cambios guardados.' });
    } catch (err) {
      setErroresDatos(err.errores ?? {});
      setAvisoDatos({ tono: 'error', texto: err.message });
    } finally {
      setGuardandoDatos(false);
    }
  };

  const guardarContrasena = async (e) => {
    e.preventDefault();
    const nuevos = {};
    if (!pw.actual) nuevos.actual = 'Ingresa tu contraseña actual.';
    if (!esContrasenaValida(pw.nueva)) nuevos.nueva = REGLA_CONTRASENA;
    if (pw.nueva !== pw.confirmar) nuevos.confirmar = 'Las contraseñas no coinciden.';
    setErroresPw(nuevos);
    setAvisoPw(null);
    if (Object.keys(nuevos).length) return;
    setGuardandoPw(true);
    try {
      await cambiarContrasena(usuario.id_usuario, pw.actual, pw.nueva);
      setPw({ actual: '', nueva: '', confirmar: '' });
      setAvisoPw({ tono: 'success', texto: 'Contraseña actualizada.' });
    } catch (err) {
      setErroresPw(err.errores ?? {});
      setAvisoPw({ tono: 'error', texto: err.message });
    } finally {
      setGuardandoPw(false);
    }
  };

  const uso_ = uso && (
    <section className="card p-5">
      <p className="label">Uso de la semana ({formatoCorto(uso.lunes)} – {formatoCorto(uso.domingo)})</p>
      <p className="font-display text-xl font-extrabold">{uso.horasUsadas} de {uso.tope} horas reservadas</p>
      <div className="mt-3 h-2 overflow-hidden rounded-full bg-brand-light" role="progressbar" aria-valuenow={uso.horasUsadas} aria-valuemin={0} aria-valuemax={uso.tope}>
        <div className="h-full rounded-full bg-brand" style={{ width: `${Math.min(100, (uso.horasUsadas / uso.tope) * 100)}%` }} />
      </div>
      <p className="mt-3 text-xs text-muted">Te quedan {uso.horasRestantes} horas para reservar esta semana.</p>
    </section>
  );

  // Mockup 1.6: datos personales a la izquierda; contraseña y uso de la semana a la derecha.
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <h1 className="text-3xl font-extrabold">Mi cuenta</h1>

      <div className="mt-6 grid items-start gap-6 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <form className="card p-6" onSubmit={guardarDatos} noValidate>
          <h2 className="titulo-seccion">Datos personales</h2>
          {avisoDatos && <Alert tone={avisoDatos.tono} className="mt-4">{avisoDatos.texto}</Alert>}
          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            <Field label="Nombres" value={datos.nombres} onChange={set('nombres')} error={erroresDatos.nombres} />
            <Field label="Apellidos" value={datos.apellidos} onChange={set('apellidos')} error={erroresDatos.apellidos} />
            <Field label="Correo institucional" value={usuario.correo} disabled hint="No editable." readOnly />
            {esEstudiante && (
              <>
                <Field label="Código" value={usuario.codigo || '—'} disabled readOnly />
                <SelectField label="Carrera" options={opciones.carreras} value={datos.carrera} onChange={set('carrera')} error={erroresDatos.carrera} />
                <SelectField label="Ciclo" options={opciones.ciclos} value={datos.ciclo} onChange={set('ciclo')} error={erroresDatos.ciclo} />
              </>
            )}
          </div>
          <div className="mt-6 flex justify-end gap-3">
            <Button type="button" variant="ghost" onClick={() => { setDatos(datosIniciales(usuario)); setAvisoDatos(null); setErroresDatos({}); }}>Descartar</Button>
            <Button type="submit" loading={guardandoDatos} loadingText="Guardando…">Guardar cambios</Button>
          </div>
        </form>

        <div className="space-y-6">
          <form className="card p-6" onSubmit={guardarContrasena} noValidate>
            <h2 className="titulo-seccion">Cambiar contraseña</h2>
            {avisoPw && <Alert tone={avisoPw.tono} className="mt-4">{avisoPw.texto}</Alert>}
            <div className="mt-5 space-y-4">
              <PasswordField label="Contraseña actual" value={pw.actual} onChange={(e) => setPw({ ...pw, actual: e.target.value })} error={erroresPw.actual} autoComplete="current-password" />
              <PasswordField label="Nueva contraseña" value={pw.nueva} onChange={(e) => setPw({ ...pw, nueva: e.target.value })} error={erroresPw.nueva} hint={REGLA_CONTRASENA} autoComplete="new-password" />
              <PasswordField label="Confirmar nueva contraseña" value={pw.confirmar} onChange={(e) => setPw({ ...pw, confirmar: e.target.value })} error={erroresPw.confirmar} autoComplete="new-password" />
            </div>
            <Button type="submit" loading={guardandoPw} loadingText="Actualizando…" className="mt-5 w-full">Actualizar contraseña</Button>
          </form>

          {esEstudiante && (uso_ || <p className="text-sm text-muted">Cargando uso de la semana…</p>)}
        </div>
      </div>
    </div>
  );
}
