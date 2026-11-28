import { useId, useState } from 'react';

/** Campo de texto con etiqueta, ayuda, error y éxito. */
export default function Field({ label, error, hint, success, labelRight, className = '', ...props }) {
  const id = useId();
  const msgId = `${id}-msg`;
  return (
    <div className={className}>
      <div className="flex items-center justify-between">
        <label htmlFor={id} className="label">{label}</label>
        {labelRight}
      </div>
      <input
        id={id}
        aria-invalid={!!error}
        aria-describedby={error || hint || success ? msgId : undefined}
        className={`input ${error ? 'input-error' : ''}`}
        {...props}
      />
      {error ? (
        <p id={msgId} role="alert" className="mt-1 text-xs text-danger">{error}</p>
      ) : success ? (
        <p id={msgId} className="mt-1 text-xs text-success">✓ {success}</p>
      ) : hint ? (
        <p id={msgId} className="mt-1 text-xs text-muted">{hint}</p>
      ) : null}
    </div>
  );
}

/** Campo de contraseña con botón Mostrar/Ocultar. */
export function PasswordField({ label = 'Contraseña', error, hint, success, labelRight, className = '', ...props }) {
  const id = useId();
  const msgId = `${id}-msg`;
  const [show, setShow] = useState(false);
  return (
    <div className={className}>
      <div className="flex items-center justify-between">
        <label htmlFor={id} className="label">{label}</label>
        {labelRight}
      </div>
      <div className="relative">
        <input
          id={id}
          type={show ? 'text' : 'password'}
          aria-invalid={!!error}
          aria-describedby={error || hint || success ? msgId : undefined}
          className={`input pr-20 ${error ? 'input-error' : ''}`}
          {...props}
        />
        <button
          type="button"
          onClick={() => setShow((s) => !s)}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-brand hover:text-brand-dark"
        >
          {show ? 'Ocultar' : 'Mostrar'}
        </button>
      </div>
      {error ? (
        <p id={msgId} role="alert" className="mt-1 text-xs text-danger">{error}</p>
      ) : success ? (
        <p id={msgId} className="mt-1 text-xs text-success">✓ {success}</p>
      ) : hint ? (
        <p id={msgId} className="mt-1 text-xs text-muted">{hint}</p>
      ) : null}
    </div>
  );
}

/** Lista desplegable. options: ["texto"] o [{ valor, etiqueta }]. */
export function SelectField({ label, options, error, className = '', ...props }) {
  const id = useId();
  const msgId = `${id}-msg`;
  return (
    <div className={className}>
      <label htmlFor={id} className="label">{label}</label>
      <select
        id={id}
        aria-invalid={!!error}
        aria-describedby={error ? msgId : undefined}
        className={`input ${error ? 'input-error' : ''}`}
        {...props}
      >
        {options.map((o) => {
          const valor = typeof o === 'object' ? o.valor : o;
          const etiqueta = typeof o === 'object' ? o.etiqueta : o;
          return <option key={valor} value={valor}>{etiqueta}</option>;
        })}
      </select>
      {error && <p id={msgId} role="alert" className="mt-1 text-xs text-danger">{error}</p>}
    </div>
  );
}
