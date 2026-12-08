import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Row, Col, Card, Badge } from 'react-bootstrap'
import { PlantillaPublica } from '../components/templates/PlantillaPublica'
import { FormularioPerfilAdmin } from '../components/molecules/FormularioPerfilAdmin'
import { useAuth } from '../context/AuthContext'
import { actualizarPerfil } from '../services/AuthService'
import { useTituloPagina } from '../hooks/useTituloPagina'

export function Perfil() {
  useTituloPagina('Mi Perfil')
  const { usuario, actualizarUsuario, esAdmin, esVendedor, esContratista, esStaff, nombreRol } = useAuth()

  const [nombre, setNombre] = useState(usuario?.nombre || usuario?.nombre_user || '')
  const [email, setEmail] = useState(usuario?.email || '')
  const [telefono, setTelefono] = useState(usuario?.telefono_user || usuario?.telefono || '')
  const [contrasena, setContrasena] = useState('')
  const [mensajeGuardado, setMensajeGuardado] = useState(false)
  const [errorGuardado, setErrorGuardado] = useState('')
  const [guardando, setGuardando] = useState(false)

  useEffect(() => {
    if (usuario) {
      setNombre(usuario.nombre || usuario.nombre_user || '')
      setEmail(usuario.email || '')
      setTelefono(usuario.telefono_user || usuario.telefono || '')
    }
  }, [usuario])

  async function guardarPerfil(e) {
    e.preventDefault()
    setErrorGuardado('')
    setMensajeGuardado(false)

    const idUsuario = usuario?.id || usuario?.id_user
    if (!idUsuario) {
      setErrorGuardado('No se pudo identificar tu usuario en la sesión.')
      return
    }

    setGuardando(true)
    try {
      const payload = {
        nombre_user: nombre.trim(),
        email: email.trim().toLowerCase(),
        telefono_user: telefono.trim() || null,
        ...(contrasena.trim() ? { contrasena: contrasena.trim() } : {})
      }

      const resultado = await actualizarPerfil(idUsuario, payload)

      if (!resultado.ok) {
        setErrorGuardado(resultado.mensaje)
        return
      }

      actualizarUsuario({
        nombre: payload.nombre_user,
        nombre_user: payload.nombre_user,
        email: payload.email,
        telefono_user: payload.telefono_user,
        telefono: payload.telefono_user
      })

      setContrasena('')
      setMensajeGuardado(true)
      setTimeout(() => setMensajeGuardado(false), 3000)
    } finally {
      setGuardando(false)
    }
  }

  const colorBadge = esAdmin
    ? 'danger'
    : esVendedor
      ? 'primary'
      : esContratista
        ? 'info'
        : 'secondary'

  return (
    <PlantillaPublica>
      <div className="container py-4">
        <h2 className="h3 mb-4 fw-bold border-start border-4 border-warning ps-3">
          Mi Perfil
        </h2>

        <Row className="g-4">
          <Col lg={4}>
            <Card className="border-0 shadow-sm rounded-4">
              <Card.Body className="p-4">
                <div className="d-flex align-items-center justify-content-between mb-3">
                  <h5 className="fw-bold m-0">Resumen de Cuenta</h5>
                  <Badge bg={colorBadge} text={esContratista ? 'dark' : undefined}>
                    {nombreRol || 'Cliente'}
                  </Badge>
                </div>

                <p className="mb-2 small text-muted">
                  <strong>Nombre:</strong> {usuario?.nombre || usuario?.nombre_user || 'Sin registrar'}
                </p>
                <p className="mb-2 small text-muted">
                  <strong>Correo:</strong> {usuario?.email || 'Sin registrar'}
                </p>
                {(usuario?.rut_user || usuario?.rut) && (
                  <p className="mb-2 small text-muted">
                    <strong>RUT:</strong> {usuario.rut_user || usuario.rut}
                  </p>
                )}
                <p className="mb-3 small text-muted">
                  <strong>Teléfono:</strong> {usuario?.telefono_user || usuario?.telefono || 'No registrado'}
                </p>

                {esContratista && (
                  <div className="alert alert-info py-2 px-3 small rounded-3 mb-3">
                    Cuenta <strong>Contratista</strong> activa: 10% de descuento y emisión de factura habilitada.
                  </div>
                )}

                <div className="d-grid gap-2">
                  <Link to="/mis-pedidos" className="btn btn-outline-dark btn-sm fw-semibold">
                    Ver Mis Pedidos
                  </Link>
                  {esStaff && (
                    <Link to="/admin" className="btn btn-warning btn-sm fw-bold">
                      {esAdmin ? 'Ir al Panel Admin' : 'Ir al Panel de Gestión'}
                    </Link>
                  )}
                </div>
              </Card.Body>
            </Card>
          </Col>

          <Col lg={8}>
            <FormularioPerfilAdmin
              titulo="Actualizar Mis Datos"
              nombreAdmin={nombre}
              setNombreAdmin={setNombre}
              emailAdmin={email}
              setEmailAdmin={setEmail}
              telefonoAdmin={telefono}
              setTelefonoAdmin={setTelefono}
              contrasenaAdmin={contrasena}
              setContrasenaAdmin={setContrasena}
              mensajeGuardado={mensajeGuardado}
              errorGuardado={errorGuardado}
              guardando={guardando}
              onGuardar={guardarPerfil}
            />
          </Col>
        </Row>
      </div>
    </PlantillaPublica>
  )
}

export default Perfil