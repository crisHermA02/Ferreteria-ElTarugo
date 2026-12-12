import { PlantillaPublica } from '../components/templates/PlantillaPublica'
import { EncabezadoPagina } from '../components/atoms/encabezado-pagina'
import { Item } from '../components/molecules/item'
import { useProductos } from '../context/ProductosContext'
import { useCarrito } from '../context/CarritoContext'
import { useTituloPagina } from '../hooks/useTituloPagina'

export function Ofertas() {
    const { productos } = useProductos()
    const carrito = useCarrito()
    useTituloPagina('Ofertas Especiales')

    const productosEnOferta = productos.filter(p => p.precioAnterior).length > 0 
        ? productos.filter(p => p.precioAnterior)
        : productos.slice(0, 4).map(p => ({ 
            ...p, 
            precioAnterior: Math.round((p.precio ?? p.pVentaClp ?? 0) * 1.2) 
          }))

    return (
        <PlantillaPublica>
            <EncabezadoPagina
                titulo="Ofertas Destacadas"
                descripcion="Aprovecha estos descuentos por tiempo limitado."
            />
            <div>
                <div className="row g-4">
                    {productosEnOferta.map(producto => (
                        <div key={producto.id} className="col-12 col-sm-6 col-md-4 col-lg-3">
                            <Item 
                                producto={producto} 
                                onAdd={carrito.add} 
                            />
                        </div>
                    ))}
                </div>
            </div>
        </PlantillaPublica>
    )
}

export default Ofertas