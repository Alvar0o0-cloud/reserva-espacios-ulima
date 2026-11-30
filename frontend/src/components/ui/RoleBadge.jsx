// Insignia de rol con los colores de la leyenda del mockup.
const styles = {
  VISITANTE: 'bg-slate-100 text-muted',
  ESTUDIANTE: 'bg-brand-light text-brand-dark',
  ENCARGADO: 'bg-[#E7EFF8] text-info',
  ADMINISTRADOR: 'bg-[#FDF1E2] text-warning',
};

export default function RoleBadge({ role }) {
  return (
    <span className={`rounded-[3px] px-2 py-1 text-[10px] font-bold tracking-wide ${styles[role] || styles.VISITANTE}`}>
      {role}
    </span>
  );
}
