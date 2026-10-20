export default function EstadoVacio({ simbolo = "▤", titulo, children, acciones }) {
  return (
    <div className="cat-vacio">
      <span className="cat-vacio__simbolo" aria-hidden="true">
        {simbolo}
      </span>
      <h2>{titulo}</h2>
      {children && <p>{children}</p>}
      {acciones && <div className="cat-vacio__acciones">{acciones}</div>}
    </div>
  );
}
