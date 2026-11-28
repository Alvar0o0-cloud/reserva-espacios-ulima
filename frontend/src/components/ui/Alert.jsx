// Caja de mensaje del mockup: fondo suave, borde del color del tono y título en negrita
// en la misma línea ("Tope de horas excedido. Ya tienes…").
const tones = {
  error: 'border-danger/50 bg-[#FBEDED] text-danger',
  success: 'border-success/40 bg-[#EAF5EF] text-success',
  warning: 'border-warning/50 bg-[#FFF5E8] text-[#855913]',
  info: 'border-brand/20 bg-brand-light text-brand-dark',
};

export default function Alert({ tone = 'error', title, children, className = '' }) {
  return (
    <div role={tone === 'error' ? 'alert' : 'status'} className={`rounded-[4px] border px-4 py-3 text-sm leading-relaxed ${tones[tone]} ${className}`}>
      {title && <strong className="font-semibold">{title}{children ? ' ' : ''}</strong>}
      {children}
    </div>
  );
}
