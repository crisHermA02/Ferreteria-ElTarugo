import { Card, Form, Button } from 'react-bootstrap'

export function FormularioPerfilAdmin({
titulo = 'Perfil del Administrador',
  nombreAdmin,
  setNombreAdmin,
  emailAdmin,
  setEmailAdmin,
  rutAdmin,
  setRutAdmin,
  telefonoAdmin,
  setTelefonoAdmin,
  contrasenaAdmin,
  setContrasenaAdmin,
  mensajeGuardado,
  errorGuardado,
  guardando,
  onGuardar
}) {
  return (
    <Card className="border-0 shadow-sm rounded-4 h-100">
      <Card.Header className="bg-white border-0 pt-4 px-4">
        <h5 className="fw-bold m-0">{titulo}</h5>
      </Card.Header>
      <Card.Body className="p-4">
        {mensajeGuardado && (
          <div className="alert alert-success py-2 rounded-3 small mb-3">
            ✓ Datos actualizados correctamente.
          </div>
        )}
        {errorGuardado && (
          <div className="alert alert-danger py-2 rounded-3 small mb-3">
            {errorGuardado}
          </div>
        )}
        <Form onSubmit={onGuardar}>
          <Form.Group className="mb-3">
            <Form.Label className="fw-semibold">Nombre Completo</Form.Label>
            <Form.Control
              type="text"
              value={nombreAdmin}
              onChange={(e) => setNombreAdmin(e.target.value)}
              required
            />
          </Form.Group>
          <Form.Group className="mb-3">
            <Form.Label className="fw-semibold">Correo Electrónico</Form.Label>
            <Form.Control
              type="email"
              value={emailAdmin}
              onChange={(e) => setEmailAdmin(e.target.value)}
              required
            />
          </Form.Group>
          {typeof setRutAdmin === 'function' && (
            <Form.Group className="mb-3">
              <Form.Label className="fw-semibold">RUT</Form.Label>
              <Form.Control
                type="text"
                placeholder="12.345.678-9"
                value={rutAdmin || ''}
                onChange={(e) => setRutAdmin(e.target.value)}
              />
            </Form.Group>
          )}
          <Form.Group className="mb-3">
            <Form.Label className="fw-semibold">Teléfono</Form.Label>
            <Form.Control
              type="text"
              placeholder="+56 9 1234 5678"
              value={telefonoAdmin}
              onChange={(e) => setTelefonoAdmin(e.target.value)}
            />
          </Form.Group>
          <Form.Group className="mb-4">
            <Form.Label className="fw-semibold">Nueva Contraseña (opcional)</Form.Label>
            <Form.Control
              type="password"
              placeholder="Dejar en blanco para mantener actual"
              minLength={6}
              value={contrasenaAdmin}
              onChange={(e) => setContrasenaAdmin(e.target.value)}
            />
          </Form.Group>
          <Button type="submit" variant="warning" className="fw-bold w-100" disabled={guardando}>
            {guardando ? 'Guardando...' : 'Actualizar Datos'}
          </Button>
        </Form>
      </Card.Body>
    </Card>
  )
}