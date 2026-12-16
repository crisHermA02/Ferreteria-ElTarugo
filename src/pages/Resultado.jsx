
import { useCallback, useEffect, useState } from 'react'
import { useSearchParams, useNavigate } from 'react-router-dom'
import { PlantillaPublica } from '../components/templates/PlantillaPublica'
import { Boton } from '../components/atoms/boton'
import { TarjetaMensaje } from '../components/molecules/tarjeta-mensaje'
import { useCarrito } from '../context/CarritoContext'
import { useTituloPagina } from '../hooks/useTituloPagina'
import { PedidoService } from '../services/pedidoService'
import { obtenerMensajeError } from '../services/api'
import { formatoPrecio } from '../utils/formato'
import { CLAVE_PEDIDO_EN_PAGO, nombreTipoPago } from '../utils/webpay'

const MOTIVOS = {
  Rechazado: 'El pago fue rechazado.',
  Anulado: 'Anulaste el pago en Webpay.',
  Expirado: 'Se acabó el tiempo para pagar en Webpay.',
}

export function Resultado() {
  useTituloPagina('Estado del pago')
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const { clear } = useCarrito()
  const id = searchParams.get('id')

  const [pedido, setPedido] = useState(null)
  const [error, setError] = useState('')
  const [cargando, setCargando] = useState(Boolean(id))

  const consultar = useCallback(async () => {
    if (!id) return
    setCargando(true)
    setError('')
    try {
      setPedido(await PedidoService.obtener(id))
    } catch (e) {
      setError(obtenerMensajeError(e))
    } finally {
      setCargando(false)
    }
  }, [id])

  useEffect(() => {
    consultar()
  }, [consultar])

  const estadoPago = pedido?.pago.estado

  useEffect(() => {
    if (
      estadoPago === 'Aprobado' &&
      localStorage.getItem(CLAVE_PEDIDO_EN_PAGO) === String(pedido.id)
    ) {
      localStorage.removeItem(CLAVE_PEDIDO_EN_PAGO)
      clear()
    }
  }, [estadoPago, pedido, clear])

  const irAPedidos = (
    <Boton variant="outline-secondary" onClick={() => navigate('/mis-pedidos')}>
      Ver mis pedidos
    </Boton>
  )

  let contenido

  if (cargando) {
    contenido = <TarjetaMensaje titulo="Consultando tu pago..." />
  } else if (!pedido) {
    contenido = (
      <TarjetaMensaje
        titulo="No pudimos revisar tu pago"
        descripcion={error || 'Revisa el estado en tus pedidos antes de pagar de nuevo.'}
      >
        <div className="d-grid gap-2 d-sm-flex justify-content-sm-center">
          {id && <Boton variant="warning" onClick={consultar}>Volver a consultar</Boton>}
          {irAPedidos}
        </div>
      </TarjetaMensaje>
    )
  } else if (estadoPago === 'Aprobado') {
    contenido = <Comprobante pedido={pedido}>{irAPedidos}</Comprobante>
  } else if (estadoPago === 'Pendiente') {
    contenido = (
      <TarjetaMensaje
        titulo="Tu pago aún no está confirmado"
        descripcion={`Orden ${pedido.numeroOrden}. Espera un momento y consulta otra vez.`}
      >
        <div className="d-grid gap-2 d-sm-flex justify-content-sm-center">
          <Boton variant="warning" onClick={consultar}>Volver a consultar</Boton>
          {irAPedidos}
        </div>
      </TarjetaMensaje>
    )
  } else {
    contenido = (
      <TarjetaMensaje
        titulo="El pago no se completó"
        descripcion={`${MOTIVOS[estadoPago] || ''} Orden ${pedido.numeroOrden}. Tu carrito sigue guardado.`}
      >
        <Boton variant="warning" onClick={() => navigate('/checkout')}>
          Volver a intentar
        </Boton>
      </TarjetaMensaje>
    )
  }

  return <PlantillaPublica>{contenido}</PlantillaPublica>
}

function Comprobante({ pedido, children }) {
  const { pago } = pedido

  const datos = [
    ['Comercio', 'Ferretería El Tarugo'],
    ['Orden de compra', pedido.numeroOrden],
    ['Fecha', new Date(pago.fecha || pedido.fecha).toLocaleString('es-CL')],
    ['Código de autorización', pago.codigoAutorizacion || 'No informado'],
    ['Tipo de pago', nombreTipoPago(pago.tipoPago)],
    ['Cuotas', pago.cuotas || 'Sin cuotas'],
    ['Tarjeta', pago.ultimosDigitos ? `Terminada en ${pago.ultimosDigitos}` : 'No informada'],
  ]

  return (
    <div className="caja-acceso w-100">
      <div className="card p-4">
        <h1 className="h3 fw-bold text-center mb-4">Pago aprobado</h1>

        <dl className="mb-3">
          {datos.map(([etiqueta, valor]) => (
            <div key={etiqueta} className="d-flex justify-content-between gap-3 mb-1">
              <dt className="fw-normal text-muted">{etiqueta}</dt>
              <dd className="mb-0 text-end">{valor}</dd>
            </div>
          ))}
        </dl>

        <ul className="list-group list-group-flush border-top mb-3">
          {pedido.items.map(({ producto, cantidad }) => (
            <li key={producto.id} className="list-group-item d-flex justify-content-between gap-3 px-0">
              <span>{cantidad} × {producto.nombre}</span>
              <span>{formatoPrecio(producto.precio * cantidad)}</span>
            </li>
          ))}
        </ul>

        {pedido.descuento > 0 && (
          <div className="d-flex justify-content-between text-success">
            <span>Descuento</span>
            <span>-{formatoPrecio(pedido.descuento)}</span>
          </div>
        )}

        <div className="d-flex justify-content-between fw-bold fs-5 mb-4">
          <span>Total pagado</span>
          <span>{formatoPrecio(pedido.total)}</span>
        </div>

        <div className="d-grid">{children}</div>
      </div>
    </div>
  )
}

export default Resultado
