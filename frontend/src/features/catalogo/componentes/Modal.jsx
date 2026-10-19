import { useEffect, useRef } from "react";

// Diálogo accesible: se cierra con Escape o al hacer clic fuera, y devuelve el foco al salir.
export default function Modal({ titulo, onCerrar, children, pie }) {
  const refDialogo = useRef(null);
  const refCerrar = useRef(onCerrar);

  useEffect(() => {
    refCerrar.current = onCerrar;
  });

  useEffect(() => {
    const elementoPrevio = document.activeElement;
    refDialogo.current?.focus();
    const alPresionarTecla = (e) => {
      if (e.key === "Escape") refCerrar.current();
    };
    document.addEventListener("keydown", alPresionarTecla);
    return () => {
      document.removeEventListener("keydown", alPresionarTecla);
      elementoPrevio?.focus?.();
    };
  }, []);

  return (
    <div
      className="cat-modal-fondo"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onCerrar();
      }}
    >
      <div
        className="cat-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="cat-modal-titulo"
        tabIndex={-1}
        ref={refDialogo}
      >
        <header className="cat-modal__cabecera">
          <h2 id="cat-modal-titulo">{titulo}</h2>
          <button type="button" className="cat-boton-icono" onClick={onCerrar} aria-label="Cerrar">
            ✕
          </button>
        </header>
        <div className="cat-modal__cuerpo">{children}</div>
        {pie && <footer className="cat-modal__pie">{pie}</footer>}
      </div>
    </div>
  );
}
