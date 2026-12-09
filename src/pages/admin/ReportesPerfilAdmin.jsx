import { useState, useEffect } from 'react'
import { Row, Col } from 'react-bootstrap'
import { PlantillaAdmin } from '../../components/templates/PlantillaAdmin'
import { ReportesTarjetasMetricas } from '../../components/molecules/ReportesTarjetasMetricas'
import { FormularioPerfilAdmin } from '../../components/molecules/FormularioPerfilAdmin'
import { ResumenInventarioAdmin } from '../../components/molecules/ResumenInventarioAdmin'
import { useAuth } from '../../context/AuthContext'
import { useProductos } from '../../context/ProductosContext'
import { PedidoService } from '../../services/pedidoService'
import { api, obtenerMensajeError } from '../../services/api'
import { useTituloPagina } from '../../hooks/useTituloPagina'

export function ReportesPerfilAdmin() {
  const { usuario, actualizarUsuario, esAdmin, rol, nombreRol: nombreRolAuth } = useAuth()
  const { productos } = useProductos()

  const nombreRol =
    nombreRolAuth || usuario?.nombre_rol || rol || usuario?.rol || (esAdmin ? 'Administrador' : 'Usuario')
  const tituloPagina = esAdmin ? 'Reportes y Perfil' : 'Reportes y Mi Perfil'
  useTituloPagina(tituloPagina)

  const [pedidos, setPedidos] = useState([])
  const [nombreAdmin, setNombreAdmin] = useState('')
  const [emailAdmin, setEmailAdmin] = useState('')
  const [telefonoAdmin, setTelefonoAdmin] = useState('')
  const [contrasenaAdmin, setContrasenaAdmin] = useState('')
  const [mensajeGuardado, setMensajeGuardado] = useState(false)
  const [errorGuardado, setErrorGuardado] = useState('')
  const [guardando, setGuardando] = useState(false)

  useEffect(() => {
    if (usuario) {
      setNombreAdmin(usuario.nombre || usuario.nombre_user || '')
      setEmailAdmin(usuario.email || '')
      setTelefonoAdmin(usuario.telefono_user || usuario.telefono || '')
    }
  }, [usuario])

  useEffect(() => {
    let activo = true
    PedidoService.listarTodos()
      .then((lista) => { if (activo) setPedidos(lista) })
      .catch((err) => console.error('Error al cargar métricas de pedidos:', err))
    return () => { activo = false }
  }, [])

  const pedidosValidos = pedidos.filter((p) => p.estado !== 'Cancelado')
  const totalVentas = pedidosValidos.reduce((acc, p) => acc + Number(p.total || 0), 0)
  const promedioOrden = pedidosValidos.length > 0 ? Math.round(totalVentas / pedidosValidos.length) : 0

  async function guardarPerfil(e) {
    e.preventDefault()
    setErrorGuardado('')
    setMensajeGuardado(false)
    setGuardando(true)
    try {
      const idUsuario = usuario?.id || usuario?.id_user
      const payload = {
        nombre_user: nombreAdmin.trim(),
        email: emailAdmin.trim().toLowerCase(),
        telefono_user: telefonoAdmin.trim() || null,
        ...(contrasenaAdmin.trim() ? { contrasena: contrasenaAdmin.trim() } : {})
      }

      if (idUsuario) {
        await api.put(`/usuarios/${idUsuario}`, payload)
      }

      actualizarUsuario({
        nombre: payload.nombre_user,
        nombre_user: payload.nombre_user,
        email: payload.email,
        telefono_user: payload.telefono_user,
        telefono: payload.telefono_user
      })

      setContrasenaAdmin('')
      setMensajeGuardado(true)
      setTimeout(() => setMensajeGuardado(false), 3000)
    } catch (err) {
      setErrorGuardado(obtenerMensajeError(err))
    } finally {
      setGuardando(false)
    }
  }

  return (
    <PlantillaAdmin>
      <div className="mb-4">
        <h2 className="h3 fw-bold text-dark mb-1">{tituloPagina}</h2>
        <p className="text-muted m-0">
          Métricas operacionales e información de tu cuenta ({nombreRol || 'Usuario'}).
        </p>
      </div>

      <ReportesTarjetasMetricas
        totalVentas={totalVentas}
        promedioOrden={promedioOrden}
        totalPedidos={pedidos.length}
      />

      <Row className="g-4">
        <Col lg={6}>
          <FormularioPerfilAdmin
            titulo={esAdmin ? 'Perfil del Administrador' : `Perfil de ${nombreRol || 'Usuario'}`}
            nombreAdmin={nombreAdmin}
            setNombreAdmin={setNombreAdmin}
            emailAdmin={emailAdmin}
            setEmailAdmin={setEmailAdmin}
            telefonoAdmin={telefonoAdmin}
            setTelefonoAdmin={setTelefonoAdmin}
            contrasenaAdmin={contrasenaAdmin}
            setContrasenaAdmin={setContrasenaAdmin}
            mensajeGuardado={mensajeGuardado}
            errorGuardado={errorGuardado}
            guardando={guardando}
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