import { useNavigate } from 'react-router-dom'
import { PlantillaPublica } from '../components/templates/PlantillaPublica'
import { EncabezadoPagina } from '../components/atoms/encabezado-pagina'
import { TarjetaMensaje } from '../components/molecules/tarjeta-mensaje'
import { Boton } from '../components/atoms/boton'
import { TarjetaPedido } from '../components/organism/tarjeta-pedido'
import { useTituloPagina } from '../hooks/useTituloPagina'
import { usePedidos } from '../hooks/usePedidos'

export function MisPedidos() {
  useTituloPagina('Mis Pedidos')
  const navigate = useNavigate()
  const { pedidos } = usePedidos()

  if (pedidos.length === 0) {
    return (
      <PlantillaPublica>
        <TarjetaMensaje
          titulo="Aún no tienes pedidos registrados"
          descripcion="Haz tus compras en el catálogo para revisar aquí tu historial de pedidos."
        >
          <Boton variant="warning" onClick={() => navigate('/catalogo')}>
            Ir al catálogo
          </Boton>
        </TarjetaMensaje>
      </PlantillaPublica>
    )
  }

  return (
    <PlantillaPublica>
      <EncabezadoPagina titulo="Historial de Pedidos" descripcion="Revisa el estado y el comprobante de cada solicitud." />
      {pedidos.map((pedido) => (
        <TarjetaPedido key={pedido.id} pedido={pedido} />
      ))}
    </PlantillaPublica>
  )
}

export default MisPedidos
