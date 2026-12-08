import { useState } from 'react'
import { Button, Modal, Table } from 'react-bootstrap'
import { formatoPrecio } from '../../utils/formato'

export function TarjetaPedido({ pedido }) {
  const [mostrarComprobante, setMostrarComprobante] = useState(false)

  const fechaFormateada = new Date(pedido.fecha).toLocaleDateString('es-CL', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })

  return (
    <>
      <div className="card shadow-sm border-0 rounded-4 overflow-hidden mb-4">
        <div className="card-header bg-light d-flex flex-wrap justify-content-between align-items-center py-3 px-4 border-0">
          <div>
            <span className="fw-bold fs-5 me-3">Orden #{pedido.id}</span>
            <span className="badge bg-warning text-dark fw-bold me-2">
              {pedido.estado}
            </span>
            <small className="text-muted d-block d-md-inline mt-1 mt-md-0">
              {fechaFormateada}
            </small>
          </div>
          <div className="d-flex align-items-center gap-3 mt-2 mt-md-0">
            <span className="fw-bold fs-5 text-dark">
              Total: {formatoPrecio(pedido.total)}
            </span>
            <Button
              variant="outline-dark"
              size="sm"
              className="fw-semibold"
              onClick={() => setMostrarComprobante(true)}
            >
              Ver Comprobante
            </Button>
          </div>
        </div>

        <div className="card-body p-4">
          <div className="row g-4">
            <div className="col-md-7">
              <h6 className="fw-bold mb-3 text-secondary">Productos</h6>
              <ul className="list-group list-group-flush">
                {pedido.items?.map((item, idx) => (
                  <li
                    key={idx}
                    className="list-group-item px-0 d-flex justify-content-between align-items-center bg-transparent border-bottom"
                  >
                    <div>
                      <span className="fw-medium">{item.producto.nombreDelProducto}</span>
                      <small className="text-muted d-block">
                        Cantidad: {item.cantidad} x {formatoPrecio(item.producto.pVentaClp)}
                      </small>
                    </div>
                    <span className="fw-bold text-dark">
                      {formatoPrecio(item.producto.pVentaClp * item.cantidad)}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-md-5">
              <h6 className="fw-bold mb-3 text-secondary">Datos de despacho</h6>
              <div className="bg-light p-3 rounded-3 small">
                <p className="mb-1"><strong>Nombre:</strong> {pedido.cliente?.nombre}</p>
                <p className="mb-1"><strong>Correo:</strong> {pedido.cliente?.email}</p>
                <p className="mb-0"><strong>Dirección:</strong> {pedido.cliente?.direccion}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Modal show={mostrarComprobante} onHide={() => setMostrarComprobante(false)} centered size="lg">
        <Modal.Header closeButton className="border-0 bg-dark text-white">
          <Modal.Title className="fw-bold">
            Comprobante de Orden #{pedido.id}
          </Modal.Title>
        </Modal.Header>
        <Modal.Body className="p-4">
          <div className="d-flex flex-wrap justify-content-between align-items-start mb-3 pb-3 border-bottom">
            <div>
              <h5 className="fw-bold mb-1">Ferretería El Tarugo</h5>
              <p className="text-muted small mb-0">La Serena, Región de Coquimbo</p>
            </div>
            <div className="text-md-end small">
              <p className="mb-1"><strong>Fecha:</strong> {fechaFormateada}</p>
              <p className="mb-0"><strong>Estado:</strong> {pedido.estado}</p>
            </div>
          </div>

          <div className="bg-light p-3 rounded-3 small mb-4">
            <p className="mb-1"><strong>Cliente:</strong> {pedido.cliente?.nombre}</p>
            <p className="mb-1"><strong>Correo:</strong> {pedido.cliente?.email}</p>
            <p className="mb-0"><strong>Dirección:</strong> {pedido.cliente?.direccion}</p>
          </div>

          <Table responsive size="sm" className="mb-3">
            <thead>
              <tr>
                <th>Producto</th>
                <th className="text-center">Cant.</th>
                <th className="text-end">Unitario</th>
                <th className="text-end">Subtotal</th>
              </tr>
            </thead>
            <tbody>
              {pedido.items?.map((item, idx) => (
                <tr key={idx}>
                  <td>{item.producto.nombreDelProducto}</td>
                  <td className="text-center">{item.cantidad}</td>
                  <td className="text-end">{formatoPrecio(item.producto.pVentaClp)}</td>
                  <td className="text-end fw-semibold">
                    {formatoPrecio(item.producto.pVentaClp * item.cantidad)}
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>

          <div className="d-flex justify-content-end">
            <h5 className="fw-bold mb-0">Total Pagado: {formatoPrecio(pedido.total)}</h5>
          </div>
        </Modal.Body>
        <Modal.Footer className="border-0 bg-light">
          <Button variant="outline-secondary" onClick={() => setMostrarComprobante(false)}>
            Cerrar
          </Button>
          <Button variant="warning" className="fw-bold" onClick={() => window.print()}>
            Imprimir Comprobante
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  )
}

export default TarjetaPedido