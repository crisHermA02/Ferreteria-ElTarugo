import { useState, useEffect } from 'react'
import { Badge, Alert, Spinner } from 'react-bootstrap'
import { PlantillaAdmin } from '../../components/templates/PlantillaAdmin'
import { FiltrosSolicitudes } from '../../components/molecules/filtro-solicitudes'
import { TablaSolicitudes } from '../../components/molecules/tabla-solicitudes'
import { ModalComprobante } from '../../components/organism/modalComprobante'
import { PedidoService } from '../../services/pedidoService'
import { useTituloPagina } from '../../hooks/useTituloPagina'

export function SolicitudesAdmin() {
  useTituloPagina('Gestión de Solicitudes')

  const [pedidos, setPedidos] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState(null)
  const [busqueda, setBusqueda] = useState('')
  const [filtroEstado, setFiltroEstado] = useState('todos')
  const [pedidoSeleccionado, setPedidoSeleccionado] = useState(null)

  useEffect(() => {
    cargarSolicitudes()
  }, [])

  async function cargarSolicitudes() {
    try {
      setCargando(true)
      setError(null)
      const lista = await PedidoService.listarTodos()
      setPedidos(lista)
    } catch (err) {
      console.error('Error al cargar solicitudes:', err)
      setError('No se pudieron cargar las solicitudes desde el servidor.')
    } finally {
      setCargando(false)
    }
  }

  async function cambiarEstado(id, nuevoEstado) {
    try {
      await PedidoService.cambiarEstado(id, nuevoEstado)

      setPedidos((prev) =>
        prev.map((p) => (p.id === id ? { ...p, estado: nuevoEstado } : p))
      )

      if (pedidoSeleccionado && pedidoSeleccionado.id === id) {
        setPedidoSeleccionado({ ...pedidoSeleccionado, estado: nuevoEstado })
      }
    } catch (err) {
      console.error('Error al cambiar estado:', err)
      setError('No se pudo actualizar el estado de la solicitud.')
    }
  }

  const pedidosFiltrados = pedidos.filter((pedido) => {
    const coincideTexto =
      pedido.id?.toString().includes(busqueda) ||
      pedido.numeroOrden?.toLowerCase().includes(busqueda.toLowerCase()) ||
      pedido.cliente?.nombre?.toLowerCase().includes(busqueda.toLowerCase()) ||
      pedido.cliente?.email?.toLowerCase().includes(busqueda.toLowerCase())

    const coincideEstado =
      filtroEstado === 'todos' || pedido.estado === filtroEstado

    return coincideTexto && coincideEstado
  })

  function obtenerBadgeEstado(estado) {
    switch (estado) {
      case 'Entregado':
        return <Badge bg="success">Entregado</Badge>
      case 'Enviado':
        return <Badge bg="info" className="text-dark">Enviado</Badge>
      case 'Cancelado':
        return <Badge bg="danger">Cancelado</Badge>
      default:
        return <Badge bg="warning" className="text-dark">En preparación</Badge>
    }
  }

  return (
    <PlantillaAdmin>
      <div className="mb-4">
        <h2 className="h3 fw-bold text-dark mb-1">Solicitudes Recibidas</h2>
        <p className="text-muted m-0">
          Revisa, gestiona y emite el comprobante oficial de cada pedido.
        </p>
      </div>

      {error && (
        <Alert variant="danger" dismissible onClose={() => setError(null)}>
          {error}
        </Alert>
      )}

      <FiltrosSolicitudes
        busqueda={busqueda}
        setBusqueda={setBusqueda}
        filtroEstado={filtroEstado}
        setFiltroEstado={setFiltroEstado}
      />

      {cargando ? (
        <div className="text-center py-5">
          <Spinner animation="border" variant="warning" />
        </div>
      ) : (
        <TablaSolicitudes
          pedidos={pedidosFiltrados}
          onVerComprobante={setPedidoSeleccionado}
          obtenerBadgeEstado={obtenerBadgeEstado}
        />
      )}

      <ModalComprobante
        pedido={pedidoSeleccionado}
        onCerrar={() => setPedidoSeleccionado(null)}
        onCambiarEstado={cambiarEstado}
      />
    </PlantillaAdmin>
  )
}

export default SolicitudesAdmin