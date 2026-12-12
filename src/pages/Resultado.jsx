import { useSearchParams, useNavigate } from 'react-router-dom'
import { PlantillaPublica } from '../components/templates/PlantillaPublica'
import { Boton } from '../components/atoms/boton'
import { TarjetaMensaje } from '../components/molecules/tarjeta-mensaje'
import { useTituloPagina } from '../hooks/useTituloPagina'
import { formatoPrecio } from '../utils/formato'

export function Resultado() {
  useTituloPagina('Estado de la Solicitud')
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()

  const estado = searchParams.get('estado')
  const orden = searchParams.get('orden')
  const total = searchParams.get('total')

  const esExito = estado === 'exito'

  return (
    <PlantillaPublica>
      <TarjetaMensaje
        icono={
          <span
            className={`d-inline-flex align-items-center justify-content-center rounded-circle px-4 py-3 fs-5 fw-bold ${
              esExito ? 'bg-success-subtle text-success' : 'bg-danger-subtle text-danger'
            }`}
          >
            {esExito ? 'Éxito' : 'Error'}
          </span>
        }
        titulo={esExito ? '¡Solicitud Confirmada!' : 'Algo salió mal'}
        descripcion={
          esExito
            ? `Tu orden #${orden} por ${formatoPrecio(total ? Number(total) : 0)} ha sido procesada con éxito y se encuentra en preparación.`
            : 'Tuvimos un problema procesando tu pago o guardando tu solicitud.'
        }
      >
        <div className="d-grid gap-2 d-sm-flex justify-content-sm-center">
          {esExito ? (
            <>
              <Boton variant="warning" onClick={() => navigate('/mis-pedidos')}>
                Ver Mis Pedidos
              </Boton>
              <Boton variant="outline-secondary" onClick={() => navigate('/catalogo')}>
                Volver al catálogo
              </Boton>
            </>
          ) : (
            <Boton variant="danger" onClick={() => navigate('/checkout')}>
              Reintentar Solicitud
            </Boton>
          )}
        </div>
      </TarjetaMensaje>
    </PlantillaPublica>
  )
}

export default Resultado