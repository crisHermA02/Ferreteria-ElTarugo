import { Navigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

function obtenerRolUsuario(usuario) {
  const rolObjeto = usuario?.rol && typeof usuario.rol === 'object' ? usuario.rol : null
  const idCrudo = usuario?.id_rol ?? rolObjeto?.id_rol ?? rolObjeto?.id ?? usuario?.rol
  const idRol = Number(idCrudo)
  const textoCrudo =
    usuario?.nombre_rol ??
    usuario?.rol_nombre ??
    rolObjeto?.nombre_rol ??
    rolObjeto?.nombre ??
    (typeof usuario?.rol === 'string' ? usuario.rol : '')

  return {
    id: Number.isNaN(idRol) ? null : idRol,
    nombre: String(textoCrudo || '').trim().toLowerCase(),
  }
}

export function RutaProtegida({
  children,
  soloAdmin = false,
  rolesPermitidos = null,
}) {
  const { usuario, cargando } = useAuth()

  if (cargando) {
    return (
      <div className="d-flex justify-content-center align-items-center min-vh-100">
        <div className="spinner-border text-warning" role="status">
          <span className="visually-hidden">Cargando...</span>
        </div>
      </div>
    )
  }

  if (!usuario) {
    return <Navigate to="/login" replace />
  }

  const { id, nombre } = obtenerRolUsuario(usuario)
  const esAdmin = id === 1 || nombre === 'administrador' || nombre === 'admin'

  if (soloAdmin && !esAdmin) {
    return <Navigate to="/" replace />
  }

  if (Array.isArray(rolesPermitidos) && rolesPermitidos.length > 0) {
    const permitido = rolesPermitidos.some((rol) => {
      if (typeof rol === 'number') {
        return id === rol
      }
      return nombre === String(rol).trim().toLowerCase()
    })

    if (!permitido) {
      return <Navigate to="/" replace />
    }
  }

  return children
}

export default RutaProtegida