import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { Button, Badge } from 'react-bootstrap'
import { PlantillaAdmin } from '../../components/templates/PlantillaAdmin'
import { EncabezadoPagina } from '../../components/atoms/encabezado-pagina'
import { TablaSolicitudes } from '../../components/molecules/tabla-solicitudes'
import { PedidoService } from '../../services/pedidoService'
import { useTituloPagina } from '../../hooks/useTituloPagina'

export function HistorialUsuarioAdmin() {
  const { email } = useParams()
  const emailDecodificado = decodeURIComponent(email || '')
  useTituloPagina(`Historial - ${emailDecodificado}`)
  const navigate = useNavigate()

  const [pedidosUsuario, setPedidosUsuario] = useState([])
  const [cargando, setCargando] = useState(true)

  useEffect(() => {
    async function cargarHistorial() {
      try {
        setCargando(true)
        const todos = await PedidoService.listarTodos()
        const filtrados = todos.filter(
          (p) => (p.email || p.cliente?.email) === emailDecodificado
        )
        setPedidosUsuario(filtrados)
      } catch (error) {
        console.error('Error al cargar historial del usuario:', error)
      } finally {
        setCargando(false)
      }
    }
    cargarHistorial()
  }, [emailDecodificado])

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
      <EncabezadoPagina titulo="Historial de Solicitudes" descripcion={emailDecodificado}>
        <Button variant="outline-secondary" size="sm" onClick={() => navigate('/admin/usuarios')}>
          ← Volver a Usuarios
        </Button>
      </EncabezadoPagina>

      {cargando ? (
        <p className="text-muted">Cargando historial desde el servidor...</p>
      ) : (
        <TablaSolicitudes
          pedidos={pedidosUsuario}
          onVerComprobante={() => navigate('/admin/solicitudes')}
          obtenerBadgeEstado={obtenerBadgeEstado}
        />
      )}
    </PlantillaAdmin>
  )
}

export default HistorialUsuarioAdmin