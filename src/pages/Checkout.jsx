import { Alert, Badge, Form} from 'react-bootstrap'
import { PlantillaPublica } from '../components/templates/PlantillaPublica'
import { EncabezadoPagina } from '../components/atoms/encabezado-pagina'
import { TarjetaMensaje } from '../components/molecules/tarjeta-mensaje'
import { CampoFormulario } from '../components/molecules/formulario'
import { Boton } from '../components/atoms/boton'
import { useTituloPagina } from '../hooks/useTituloPagina'
import { formatoPrecio } from '../utils/formato'
import { useCheckout } from '../hooks/useCheckout'

export function Checkout() {
    useTituloPagina('Confirmar Solicitud')
    
    const {
        carrito,
        navigate,
        nombre,
        setNombre,
        email,
        setEmail,
        direccion,
        setDireccion,
        tipoDocumento,
        setTipoDocumento,
        esContratista,
        puedePedirFactura,
        subtotal,
        descuentoContratista,
        totalFinal,
        errores,
        errorPago,
        enviando,
        manejarEnvio
    } = useCheckout()

    if (carrito.items.length === 0) {
        return (
            <PlantillaPublica>
                <TarjetaMensaje titulo="Tu carrito está vacío" descripcion="Agrega productos desde el catálogo para confirmar una solicitud.">
                    <Boton variant="warning" onClick={() => navigate('/catalogo')}>Ir al catálogo</Boton>
                </TarjetaMensaje>
            </PlantillaPublica>
        )
    }

    return (
        <PlantillaPublica>
            <div>
                <EncabezadoPagina titulo="Confirmar Datos de Entrega" />

                {esContratista && (
                    <Alert variant="warning" className="d-flex align-items-center justify-content-between flex-wrap gap-2">
                        <span>
                            <strong>Beneficio Contratista activo:</strong> 10% de descuento automático y emisión de <strong>Factura</strong>.
                        </span>
                        <Badge bg="dark" text="warning">Contratista</Badge>
                    </Alert>
                )}

                <div className="row g-4">
                    <div className="col-lg-5 order-lg-2">
                        <div className="card bg-light p-4">
                            <div className="d-flex justify-content-between align-items-center mb-3">
                                <h3 className="h5 fw-bold mb-0">Resumen de la orden</h3>
                                <Badge bg={tipoDocumento === 'Factura' ? 'primary' : 'secondary'}>
                                    {tipoDocumento}
                                </Badge>
                            </div>

                            <ul className="list-group list-group-flush mb-3 bg-transparent">
                                {carrito.items.map(item => {
                                    const nombreProd = item.producto.nombre || item.producto.nombreDelProducto
                                    const precioUnit = item.producto.precio ?? item.producto.pVentaClp ?? 0
                                    return (
                                        <li key={item.producto.id} className="list-group-item bg-transparent d-flex justify-content-between lh-sm px-0">
                                            <div>
                                                <h6 className="my-0">{nombreProd}</h6>
                                                <small className="text-muted">Cantidad: {item.cantidad}</small>
                                            </div>
                                            <span className="text-muted">{formatoPrecio(precioUnit * item.cantidad)}</span>
                                        </li>
                                    )
                                })}
                            </ul>

                            <div className="border-top pt-3">
                                <div className="d-flex justify-content-between text-muted mb-2">
                                    <span>Subtotal</span>
                                    <span>{formatoPrecio(subtotal)}</span>
                                </div>

                                {descuentoContratista > 0 && (
                                    <div className="d-flex justify-content-between text-success fw-semibold mb-2">
                                        <span>Descuento Contratista (10%)</span>
                                        <span>-{formatoPrecio(descuentoContratista)}</span>
                                    </div>
                                )}

                                <div className="d-flex justify-content-between border-top pt-2 fw-bold fs-5">
                                    <span>Total (CLP)</span>
                                    <span>{formatoPrecio(totalFinal)}</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="col-lg-7 order-lg-1">
                        <div className="card p-4">
                            <h3 className="h5 fw-bold mb-4">Datos del Cliente</h3>
                            <form onSubmit={manejarEnvio} noValidate>
                                {errorPago && <Alert variant="danger">{errorPago}</Alert>}
                                <CampoFormulario
                                    id="chk-nombre"
                                    etiqueta="Nombre completo"
                                    valor={nombre}
                                    onChange={setNombre}
                                    error={errores.nombre}
                                />
                                <CampoFormulario
                                    id="chk-email"
                                    etiqueta="Correo electrónico"
                                    tipo="email"
                                    valor={email}
                                    onChange={setEmail}
                                    error={errores.email}
                                />
                                <CampoFormulario
                                    id="chk-direccion"
                                    etiqueta="Dirección de despacho (Calle, Número, Comuna)"
                                    valor={direccion}
                                    onChange={setDireccion}
                                    error={errores.direccion}
                                />

                                <Form.Group className="mb-3" controlId="chk-documento">
                                    <Form.Label className="fw-semibold">Tipo de documento tributario</Form.Label>
                                    {esContratista ? (
                                        <>
                                            <Form.Control type="text" value="Factura" readOnly disabled />
                                            <Form.Text className="text-muted">
                                                Las cuentas Contratista emiten Factura automáticamente con 10% de descuento.
                                            </Form.Text>
                                        </>
                                    ) : puedePedirFactura ? (
                                        <Form.Select
                                            value={tipoDocumento}
                                            onChange={(e) => setTipoDocumento(e.target.value)}
                                        >
                                            <option value="Boleta">Boleta</option>
                                            <option value="Factura">Factura</option>
                                        </Form.Select>
                                    ) : (
                                        <>
                                            <Form.Control type="text" value="Boleta" readOnly disabled />
                                            <Form.Text className="text-muted">
                                                La emisión de Factura y el 10% de descuento son exclusivos para cuentas Contratista.
                                            </Form.Text>
                                        </>
                                    )}
                                </Form.Group>

                                <div className="mt-4 pt-3 border-top d-flex justify-content-between align-items-center">
                                    <button
                                        type="button"
                                        className="btn btn-outline-secondary"
                                        onClick={() => navigate('/carrito')}
                                        disabled={enviando}
                                    >
                                        Volver al carro
                                    </button>
                                    <Boton type="submit" variant="warning" className="px-5 fw-bold" disabled={enviando}>
                                        {enviando ? 'Abriendo Webpay...' : 'Pagar con Webpay'}
                                    </Boton>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </PlantillaPublica>
    )
}

export default Checkout