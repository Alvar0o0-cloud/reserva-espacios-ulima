import { useState } from 'react';
import { PublicLayout } from '../components/Layouts.jsx';
import Alert from '../components/Alert.jsx';
import Button from '../components/Button.jsx';
import Modal from '../components/Modal.jsx';
import { PasswordField } from '../components/Field.jsx';

/** 1.9 Galería de mensajes y modales de acceso (solo componentes). */
export default function AccessMessages() {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const simulate = () => { setLoading(true); setTimeout(() => setLoading(false), 2000); };

  return (
    <PublicLayout>
      <div className="mx-auto max-w-5xl space-y-10 px-6 py-12">
        <h1 className="text-3xl font-extrabold">Mensajes y modales de acceso</h1>

        <section className="grid gap-8 md:grid-cols-2">
          <div className="card p-6">
            <h2 className="mb-4 text-lg font-bold">Error de credenciales</h2>
            <Alert tone="error" title="Error de credenciales">
              Correo o contraseña incorrectos. Te quedan 3 intentos antes del bloqueo temporal.
            </Alert>
            <PasswordField className="mt-5" defaultValue="••••••" error="Verifica tu contraseña." />
          </div>

          <div className="card p-6">
            <h2 className="mb-4 text-lg font-bold">Botón en estado de carga</h2>
            <Button loading loadingText="Verificando…" className="w-full" />
            <p className="mt-3 text-sm text-muted">El botón queda deshabilitado mientras se validan las credenciales.</p>
            <Button variant="outline" onClick={simulate} loading={loading} loadingText="Verificando…" className="mt-4">
              Probar en vivo
            </Button>
          </div>
        </section>

        <section className="card p-6">
          <h2 className="mb-4 text-lg font-bold">Modal de cuenta creada</h2>
          <Button onClick={() => setOpen(true)}>Abrir modal</Button>
        </section>
      </div>

      <Modal open={open} onClose={() => setOpen(false)} labelledBy="m-title">
        <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-green-100 text-2xl text-success">✓</div>
        <h2 id="m-title" className="mt-4 text-xl font-bold">Cuenta creada</h2>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          Enviamos un enlace de confirmación a <strong className="text-ink">camila.rojas@ulima.edu.pe</strong>. Tienes 24 horas para activarla.
        </p>
        <Button className="mt-6 w-full" onClick={() => setOpen(false)}>Ir a iniciar sesión</Button>
      </Modal>
    </PublicLayout>
  );
}
