import { useNavigate } from 'react-router-dom'
import { PlantillaPublica } from '../components/templates/PlantillaPublica'
import { EncabezadoPagina } from '../components/atoms/encabezado-pagina'
import TarjetaBienvenida from '../components/molecules/tarjeta-bienvenida'
import { useTituloPagina } from '../hooks/useTituloPagina'
import { useProductos } from '../context/ProductosContext'

export function Nosotros() {
    const navigate = useNavigate()
    const { productos } = useProductos()
    useTituloPagina('Nosotros')

    return (
        <PlantillaPublica>
            <EncabezadoPagina
                titulo="Nosotros"
                descripcion="Conoce la historia y el compromiso de Ferretería El Tarugo en La Serena."
            />

            <TarjetaBienvenida
                totalProductos={productos.length}
                onCatalogo={() => navigate('/catalogo')}
                onLogin={() => navigate('/login')}
                onRegister={() => navigate('/registro')}
            />
            
            <div className="row g-4 mt-4">
                <div className="col-md-4">
                    <div className="card h-100 shadow-sm">
                        <div className="card-body">
                            <h3 className="h5 fw-bold">Misión</h3>
                            <p className="card-text text-muted small mb-0">
                                Proveer materiales de construcción, herramientas y artículos de ferretería con
                                stock visible, precios claros y atención cercana para cada proyecto.
                            </p>
                        </div>
                    </div>
                </div>

                <div className="col-md-4">
                    <div className="card h-100 shadow-sm">
                        <div className="card-body">
                            <h3 className="h5 fw-bold">Visión</h3>
                            <p className="card-text text-muted small mb-0">
                                Consolidarnos como la ferretería de referencia en La Serena, integrando
                                atención personalizada en tienda con pedidos ágiles en línea.
                            </p>
                        </div>
                    </div>
                </div>

                <div className="col-md-4">
                    <div className="card h-100 shadow-sm">
                        <div className="card-body">
                            <h3 className="h5 fw-bold">Compromiso</h3>
                            <p className="card-text text-muted small mb-0">
                                Más de 22 años acompañando a familias, maestros y contratistas de la Región de
                                Coquimbo con asesoría confiable y cumplimiento.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </PlantillaPublica>
    )
}

export default Nosotros