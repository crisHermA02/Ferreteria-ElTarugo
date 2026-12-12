export function TituloSeccion({ children, accion }) {
  return (
    <div className="encabezado-seccion">
      <h2 className="titulo-seccion">{children}</h2>
      {accion}
    </div>
  )
}

export default TituloSeccion
