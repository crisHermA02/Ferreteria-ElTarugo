export function EncabezadoPagina({ titulo, descripcion, children }) {
  return (
    <header className="encabezado-pagina">
      <div className="encabezado-pagina__texto">
        <h1 className="titulo-pagina">{titulo}</h1>
        {descripcion && <p className="encabezado-pagina__descripcion">{descripcion}</p>}
      </div>
      {children && <div className="encabezado-pagina__acciones">{children}</div>}
    </header>
  )
}

export default EncabezadoPagina
