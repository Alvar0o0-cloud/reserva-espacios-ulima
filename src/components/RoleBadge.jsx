const styles = {
  VISITANTE: 'bg-slate-100 text-slate-600',
  ESTUDIANTE: 'bg-brand-light text-brand-dark',
  ENCARGADO: 'bg-amber-100 text-warning',
  ADMINISTRADOR: 'bg-blue-100 text-info',
};

export default function RoleBadge({ role }) {
  return (
    <span className={`rounded-md px-2.5 py-1 text-[11px] font-bold tracking-wide ${styles[role] || styles.VISITANTE}`}>
      {role}
    </span>
  );
}
