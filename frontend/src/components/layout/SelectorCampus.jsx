import { useEffect, useState } from 'react';
import { listarSedes } from '../../features/acceso/servicios/authService.js';
import { guardarSedePreferida, leerSedePreferida } from './sedePreferida.js';

// Selector "Campus Monterrico ▾" de la cabecera. Guarda la sede preferida,
// que el buscador (HU-3) usa como filtro inicial.
export default function SelectorCampus() {
  const [sedes, setSedes] = useState([]);
  const [valor, setValor] = useState(() => leerSedePreferida());

  useEffect(() => {
    listarSedes().then(setSedes);
  }, []);

  if (sedes.length === 0) return null;
  return (
    <select
      aria-label="Campus"
      value={valor || sedes[0].id_sede}
      onChange={(e) => {
        setValor(e.target.value);
        guardarSedePreferida(e.target.value);
      }}
      className="rounded-[4px] border border-line bg-white px-3 py-2 text-xs font-medium text-ink"
    >
      {sedes.map((s) => <option key={s.id_sede} value={s.id_sede}>{s.nombre}</option>)}
    </select>
  );
}
