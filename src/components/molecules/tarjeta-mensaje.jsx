export function TarjetaMensaje({ icono, titulo, descripcion, children }) {
    return (
        <div className="caja-acceso w-100">
            <div className="card p-4 p-md-5 text-center">
                {icono && <div className="mb-4">{icono}</div>}
                <h1 className="h3 fw-bold mb-3">{titulo}</h1>
                {descripcion && <p className="text-muted mb-4">{descripcion}</p>}
                {children}
            </div>
        </div>
    )
}

export default TarjetaMensaje
