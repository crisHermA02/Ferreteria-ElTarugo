import { Badge, NavDropdown } from 'react-bootstrap'

export function NavMenuUsuario({ usuario, ir, logout }) {
  function manejarCerrarSesion(e) {
    e.preventDefault()
    logout()
    ir(e, '/login')
  }

  if (usuario) {
    const rolObjeto = usuario?.rol && typeof usuario.rol === 'object' ? usuario.rol : null
    const idRol = Number(usuario?.id_rol ?? usuario?.idRol ?? rolObjeto?.id_rol ?? rolObjeto?.id)
    const rolTexto = String(
      usuario?.nombre_rol ??
      usuario?.rol_nombre ??
      rolObjeto?.nombre_rol ??
      rolObjeto?.nombre ??
      (typeof usuario?.rol === 'string' ? usuario.rol : '')
    ).trim().toLowerCase()

    const esAdmin = idRol === 1 || rolTexto === 'admin' || rolTexto === 'administrador'
    const esContratista = idRol === 3 || rolTexto === 'contratista'
    const esVendedor = idRol === 4 || rolTexto === 'vendedor'
    const esStaff = esAdmin || esVendedor

    const nombreRol = esAdmin
      ? 'Administrador'
      : esVendedor
        ? 'Vendedor'
        : esContratista
          ? 'Contratista'
          : 'Cliente'

    return (
      <NavDropdown
        title={
          <span className="d-inline-flex align-items-center gap-2 text-warning fw-bold">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
            <span>{usuario.nombre || usuario.nombre_user || 'Mi Cuenta'}</span>
            {esContratista && (
              <Badge bg="info" text="dark" className="fw-semibold">
                Contratista
              </Badge>
            )}
            {esVendedor && (
              <Badge bg="primary" className="fw-semibold">
                Vendedor
              </Badge>
            )}
            {esAdmin && (
              <Badge bg="danger" className="fw-semibold">
                Admin
              </Badge>
            )}
          </span>
        }
        id="menu-usuario"
        align="end"
        className="ms-lg-2"
      >
        <NavDropdown.Header>
          <div className="fw-bold text-dark">Rol: {nombreRol}</div>
          {esContratista && (
            <small className="text-success fw-semibold">10% dcto. · Factura habilitada</small>
          )}
        </NavDropdown.Header>
        <NavDropdown.Divider />

        {esStaff && (
          <>
            <NavDropdown.Item
              href="/admin"
              onClick={(e) => ir(e, '/admin')}
              className="fw-bold text-dark"
            >
              {esAdmin ? 'Panel Admin' : 'Panel Gestión'}
            </NavDropdown.Item>
            <NavDropdown.Divider />
          </>
        )}

        <NavDropdown.Item href="/perfil" onClick={(e) => ir(e, '/perfil')}>
          Mi Perfil
        </NavDropdown.Item>
        <NavDropdown.Item href="/mis-pedidos" onClick={(e) => ir(e, '/mis-pedidos')}>
          Mis Pedidos
        </NavDropdown.Item>
        <NavDropdown.Divider />
        <NavDropdown.Item onClick={manejarCerrarSesion} className="text-danger fw-semibold">
          Cerrar Sesión
        </NavDropdown.Item>
      </NavDropdown>
    )
  }

  return (
    <>
      <a href="/login" onClick={(e) => ir(e, '/login')} className="btn btn-sm btn-outline-light px-3 ms-lg-2 mt-2 mt-lg-0">
        Ingresar
      </a>
      <a href="/registro" onClick={(e) => ir(e, '/registro')} className="btn btn-sm btn-warning fw-bold px-3 mt-2 mt-lg-0">
        Registrarse
      </a>
    </>
  )
}
