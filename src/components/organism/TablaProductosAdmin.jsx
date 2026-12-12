import { Table, Card } from 'react-bootstrap'
import { Boton } from '../atoms/boton'
import { ControlStock } from '../molecules/ControlStock'
import { formatoPrecio } from '../../utils/formato'

export function TablaProductosAdmin({ productos = [], onCambiarStock, onEliminar }) {
  return (
    <Card className="overflow-hidden">
      <Card.Body className="p-0">
        <div className="table-responsive">
          <Table hover className="align-middle mb-0">
            <thead className="table-dark">
              <tr>
                <th>Nombre</th>
                <th>Precio</th>
                <th>Stock</th>
                <th className="text-end">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {productos.map((p) => (
                <tr key={p.id}>
                  <td className="fw-semibold">{p.nombre}</td>
                  <td>{formatoPrecio(p.precio)}</td>
                  <td>
                    <ControlStock
                      stock={p.stock ?? 0}
                      onCambiar={(cambio) => onCambiarStock(p, cambio)}
                    />
                  </td>
                  <td className="text-end">
                    <Boton variant="outline-danger" size="sm" onClick={() => onEliminar(p.id)}>
                      Eliminar
                    </Boton>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>
        </div>
      </Card.Body>
    </Card>
  )
}
