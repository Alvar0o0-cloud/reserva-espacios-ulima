import { Link } from 'react-router-dom';

export default function Logo({ to = '/' }) {
  return (
    <Link to={to} className="flex items-center gap-2.5">
      <span className="grid h-8 w-8 place-items-center rounded-lg bg-brand font-display text-base font-extrabold text-white">R</span>
      <span className="font-display text-lg font-extrabold text-ink">ReservaUL</span>
    </Link>
  );
}
