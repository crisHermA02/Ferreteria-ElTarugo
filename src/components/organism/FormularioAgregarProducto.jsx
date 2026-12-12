import { Card, Row, Col } from 'react-bootstrap'
import { CampoFormulario } from '../molecules/formulario'
import { Boton } from '../atoms/boton'

export function FormularioAgregarProducto({
  nombre,
  precio,
  errores,
  onChangeNombre,
  onChangePrecio,
  onSubmit
}) {
  return (
    <Card className="mb-4">
      <Card.Body className="p-3 p-md-4">
        <form onSubmit={onSubmit} noValidate>
          <Row className="g-3">
            <Col md={6}>
              <CampoFormulario
                id="admin-nombre"
                etiqueta="Nombre"
                valor={nombre}
                onChange={onChangeNombre}
                error={errores.nombre}
              />
            </Col>
            <Col md={3}>
              <CampoFormulario
                id="admin-precio"
                etiqueta="Precio"
                tipo="number"
                valor={precio}
                onChange={onChangePrecio}
                error={errores.precio}
              />
            </Col>
            <Col md={3} className="align-self-end mb-3">
              <Boton type="submit" variant="warning" className="w-100">Agregar producto</Boton>
            </Col>
          </Row>
        </form>
      </Card.Body>
    </Card>
  )
}
