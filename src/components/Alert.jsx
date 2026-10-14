const tones = {
  error: { box: 'border-danger/30 bg-red-50 text-danger', icon: '!' },
  success: { box: 'border-success/30 bg-green-50 text-success', icon: '✓' },
  warning: { box: 'border-warning/30 bg-amber-50 text-warning', icon: '!' },
  info: { box: 'border-info/30 bg-blue-50 text-info', icon: 'i' },
};

export default function Alert({ tone = 'error', title, children, className = '' }) {
  const t = tones[tone];
  return (
    <div role={tone === 'error' ? 'alert' : 'status'} className={`flex gap-3 rounded-lg border px-4 py-3 text-sm ${t.box} ${className}`}>
      <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-current text-[11px] font-bold">
        <span className="text-white">{t.icon}</span>
      </span>
      <div>
        {title && <p className="font-semibold">{title}</p>}
        <div className={title ? 'mt-0.5 text-ink/80' : ''}>{children}</div>
      </div>
    </div>
  );
}
