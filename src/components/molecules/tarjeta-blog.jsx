import { useState } from 'react'

export function TarjetaBlog({ titulo, resumen, fecha, categoria, lectura, contenido }) {
    const [expandido, setExpandido] = useState(false)

    return (
        <article className="card h-100 shadow-sm">
            <div className="card-body d-flex flex-column">
                <div className="d-flex justify-content-between align-items-center mb-2">
                    <span className="badge bg-warning text-dark">
                        {categoria || 'Consejos'}
                    </span>
                    <small className="text-muted">
                        {fecha} {lectura ? `· ${lectura}` : ''}
                    </small>
                </div>

                <h3 className="h5 fw-bold card-title">{titulo}</h3>
                <p className="card-text text-muted">{resumen}</p>

                {expandido && (
                    <div className="mt-2 pt-3 border-top">
                        {contenido.map((parrafo, index) => (
                            <p key={index} className="card-text small text-dark mb-2">
                                {parrafo}
                            </p>
                        ))}
                    </div>
                )}

                <div className="mt-auto pt-3">
                    <button
                        type="button"
                        onClick={() => setExpandido(!expandido)}
                        className="btn btn-outline-dark w-100"
                    >
                        {expandido ? 'Ocultar artículo' : 'Leer artículo completo'}
                    </button>
                </div>
            </div>
        </article>
    )
}