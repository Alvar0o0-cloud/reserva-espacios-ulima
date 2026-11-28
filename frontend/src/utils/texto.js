// Utilidades de texto compartidas.

// Plural simple en español: "pizarra acrílica" -> "pizarras acrílicas",
// "mesa de trabajo" -> "mesas de trabajo", "proyector" -> "proyectores".
function pluralPalabra(palabra) {
  if (/[sx]$/i.test(palabra)) return palabra;
  if (/[aeiouáéó]$/i.test(palabra)) return `${palabra}s`;
  return `${palabra}es`;
}

export function pluralizar(texto) {
  const palabras = texto.split(' ');
  const corte = palabras.indexOf('de');
  return palabras.map((p, i) => (corte === -1 || i < corte ? pluralPalabra(p) : p)).join(' ');
}

// (30, "Computadoras") -> "30 computadoras"; (2, "Pizarra acrílica") -> "2 pizarras acrílicas"
export function cantidadConNombre(cantidad, nombre) {
  const base = nombre.toLowerCase();
  return `${cantidad} ${cantidad === 1 ? base : pluralizar(base)}`;
}
