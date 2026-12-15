import { useNavigate, Link } from "react-router-dom"
import PlantillaPublica from "../components/templates/PlantillaPublica"
import TarjetaBienvenida from "../components/molecules/tarjeta-bienvenida"
import { TituloSeccion } from "../components/atoms/titulo-seccion"
import { useProductos } from "../context/ProductosContext"
import { useCarrito } from "../context/CarritoContext"
import { useAuth } from "../context/AuthContext"
import { TarjetaProducto } from "../components/organism/tarjeta-producto"
import { categoriasDe } from "../utils/categorias"
import { obtenerImagen } from "../utils/imagenes"
import { useTituloPagina } from "../hooks/useTituloPagina"

function imagenDeCategoria(productos, categoria) {
    const sinImagen = obtenerImagen(null)
    const producto = productos.find((p) => p.categoria === categoria && p.imagen && obtenerImagen(p.imagen) !== sinImagen)
    return producto ? { src: obtenerImagen(producto.imagen), alt: producto.nombre } : null
}

export function Inicio() {
    const navigate = useNavigate()
    const productosCtx = useProductos()
    const carrito = useCarrito()
    const { usuario } = useAuth()
    useTituloPagina('Inicio')

    const categorias = categoriasDe(productosCtx.productos)
    const destacados = productosCtx.productos.slice(0, 4)

    const portada = (
        <TarjetaBienvenida
            onCatalogo={() => navigate("/catalogo")}
            onLogin={usuario ? undefined : () => navigate("/login")}
            onRegister={usuario ? undefined : () => navigate("/registro")}
            totalProductos={productosCtx.productos.length}
        />
    )

    return (
        <PlantillaPublica portada={portada}>
            <section className="seccion">
                <TituloSeccion
                    accion={<Link to="/catalogo" className="btn btn-sm btn-outline-dark">Ver todas</Link>}
                >
                    Explora por categorías
                </TituloSeccion>
                <div className="row g-3 g-md-4">
                    {categorias.map((cat) => {
                        const imagen = imagenDeCategoria(productosCtx.productos, cat)
                        return (
                            <div key={cat} className="col-6 col-md-4 col-xl-3">
                                <Link to={`/categoria/${encodeURIComponent(cat)}`} className="categoria-tile">
                                    <div className="categoria-tile__imagen">
                                        {imagen ? (
                                            <img src={imagen.src} alt="" loading="lazy" />
                                        ) : (
                                            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-secondary opacity-50" aria-hidden="true">
                                                <path d="M21 8l-9-5-9 5v8l9 5 9-5V8z" />
                                                <path d="M3 8l9 5 9-5M12 13v8" />
                                            </svg>
                                        )}
                                    </div>
                                    <span className="categoria-tile__nombre">{cat}</span>
                                </Link>
                            </div>
                        )
                    })}
                </div>
            </section>

            <section className="seccion">
                <TituloSeccion
                    accion={<Link to="/catalogo" className="btn btn-sm btn-warning">Ver todo el catálogo</Link>}
                >
                    Productos destacados
                </TituloSeccion>
                <TarjetaProducto productos={destacados} onAdd={carrito.add} />
            </section>
        </PlantillaPublica>
    )
}

export default Inicio
