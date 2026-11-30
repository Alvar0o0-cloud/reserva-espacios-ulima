import { useEffect } from 'react';

/** Diálogo modal común. Cierra con Escape o clic fuera. size: "sm" | "lg". align: "center" | "left". */
export default function Modal({ open, onClose, children, labelledBy, size = 'sm', align = 'center' }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && onClose?.();
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-ink/50 p-4" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={labelledBy}
        onClick={(e) => e.stopPropagation()}
        className={`max-h-[90vh] w-full overflow-y-auto rounded-[6px] bg-white p-6 shadow-xl ${size === 'lg' ? 'max-w-2xl' : 'max-w-md'} ${align === 'center' ? 'text-center' : 'text-left'}`}
      >
        {children}
      </div>
    </div>
  );
}
