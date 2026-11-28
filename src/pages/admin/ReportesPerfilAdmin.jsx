import { useState, useEffect } from 'react'
import { Row, Col } from 'react-bootstrap'
import { PlantillaAdmin } from '../../components/templates/PlantillaAdmin'
import { ReportesTarjetasMetricas } from '../../components/molecules/ReportesTarjetasMetricas'
import { FormularioPerfilAdmin } from '../../components/molecules/FormularioPerfilAdmin'
import { ResumenInventarioAdmin } from '../../components/molecules/ResumenInventarioAdmin'
import { useAuth } from '../../context/AuthContext'
import { useProductos } from '../../context/ProductosContext'
import { PedidoService } from '../../services/pedidoService'
import { api } from '../../services/api'
import { useTituloPagina } from '../../hooks/useTituloPagina'

export function ReportesPerfilAdmin() {
  useTituloPagina('Reportes y Perfil de Administración')
  const { usuario } = useAuth()
  const { productos } = useProductos()

  const [nombreAdmin, setNombreAdmin] = useState(usuario?.nombre || usuario?.nombre_user || 'Administrador')
  const [emailAdmin, setEmailAdmin] = useState(usuario?.email || 'admin@eltarugo.cl')
  const [mensajeGuardado, setMensajeGuardado] = useState(false)
  const [pedidos, setPedidos] = useState([])

  useEffect(() => {
    if (usuario) {
      setNombreAdmin(usuario.nombre || usuario.nombre_user || 'Administrador')
      setEmailAdmin(usuario.email || '')
    }
  }, [usuario])

  useEffect(() => {
    let activo = true
    PedidoService.listarTodos()
      .then((lista) => {
        if (activo) setPedidos(lista)
      })
      .catch((err) => {
        console.error('Error al cargar métricas de pedidos:', err)
      })

    return () => {
      activo = false
    }
  }, [])
  const pedidosValidos = pedidos.filter((p) => p.estado !== 'Cancelado')
  const totalVentas = pedidosValidos.reduce((acc, p) => acc + Number(p.total || 0), 0)
  const promedioOrden = pedidosValidos.length > 0 ? Math.round(totalVentas / pedidosValidos.length) : 0

  async function guardarPerfil(e) {
    e.preventDefault()
    try {
      const idAdmin = usuario?.id || usuario?.id_user
      if (idAdmin) {
        await api.put(`/usuarios/${idAdmin}`, {
          nombre_user: nombreAdmin,
          email: emailAdmin,
        })
      }

      const usuarioActualizado = { ...usuario, nombre: nombreAdmin, nombre_user: nombreAdmin, email: emailAdmin }
      localStorage.setItem('usuario_sesion', JSON.stringify(usuarioActualizado))
      setMensajeGuardado(true)
      setTimeout(() => setMensajeGuardado(false), 3000)
    } catch (err) {
      console.error('Error al actualizar perfil de administrador:', err)
    }
  }

  return (
    <PlantillaAdmin>
      <div className="mb-4">
        <h2 className="h3 fw-bold text-dark mb-1">Reportes y Perfil de Administración</h2>
        <p className="text-muted m-0">Métricas operacionales e información de la cuenta administradora.</p>
      </div>

      <ReportesTarjetasMetricas
        totalVentas={totalVentas}
        promedioOrden={promedioOrden}
        totalPedidos={pedidos.length}
      />

      <Row className="g-4">
        <Col lg={6}>
          <FormularioPerfilAdmin
            nombreAdmin={nombreAdmin}
            setNombreAdmin={setNombreAdmin}
            emailAdmin={emailAdmin}
            setEmailAdmin={setEmailAdmin}
            mensajeGuardado={mensajeGuardado}
            onGuardar={guardarPerfil}
          />
        </Col>

        <Col lg={6}>
          <ResumenInventarioAdmin productos={productos} />
        </Col>
      </Row>
    </PlantillaAdmin>
  )
}

export default ReportesPerfilAdmin