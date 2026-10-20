// Envuelve un control de formulario con su etiqueta y su mensaje de error o ayuda.
export default function Campo({ id, etiqueta, error, ayuda, children, className = "" }) {
  return (
    <div className={`cat-campo ${error ? "cat-campo--error" : ""} ${className}`}>
      <label htmlFor={id}>{etiqueta}</label>
      {children}
      {error ? (
        <p className="cat-campo__error">{error}</p>
      ) : (
        ayuda && <p className="cat-campo__ayuda">{ayuda}</p>
      )}
    </div>
  );
}
