import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCarrito } from '../context/CarritoContext'
import { useAuth } from '../context/AuthContext'
import { PedidoService } from '../services/pedidoService'
import { obtenerMensajeError } from '../services/api'
import { redirigirAWebpay, CLAVE_PEDIDO_EN_PAGO } from '../utils/webpay'
import { validarObligatorio, validarEmail } from '../utils/validaciones'

export function useCheckout() {
    const carrito = useCarrito()
    const navigate = useNavigate()
    const { usuario, esContratista, esAdmin} = useAuth()

    const puedePedirFactura = esContratista || esAdmin

    const [nombre, setNombre] = useState(usuario?.nombre || usuario?.nombre_user || '')
    const [email, setEmail] = useState(usuario?.email || '')
    const [direccion, setDireccion] = useState(usuario?.direccion || '')
    const [tipoDocumento, setTipoDocumento] = useState(esContratista ? 'Factura' : 'Boleta')
    const [errores, setErrores] = useState({})
    const [enviando, setEnviando] = useState(false)
    const [errorPago, setErrorPago] = useState('')

    useEffect(() => {
        const alVolver = (e) => { if (e.persisted) setEnviando(false) }
        window.addEventListener('pageshow', alVolver)
        return () => window.removeEventListener('pageshow', alVolver)
    }, [])

    useEffect(() => {
        if (usuario) {
            setNombre(usuario.nombre || usuario.nombre_user || '')
            setEmail(usuario.email || '')
            setDireccion(usuario.direccion || '')
        }
    }, [usuario])

    useEffect(() => {
        if (esContratista) {
            setTipoDocumento('Factura')
        } else if (!esAdmin) {
            setTipoDocumento('Boleta')
        }
    }, [esContratista, esAdmin])

    const subtotal = carrito.totalPrecio
    const descuentoContratista = esContratista ? Math.round(subtotal * 0.1) : 0
    const totalFinal = subtotal - descuentoContratista

    async function manejarEnvio(e) {
        e.preventDefault()

        if (!usuario) {
            navigate('/login')
            return
        }

        const nuevosErrores = {
            nombre: validarObligatorio(nombre, 'El nombre es obligatorio'),
            email: validarEmail(email),
            direccion: validarObligatorio(direccion, 'La dirección es obligatoria para el envío')
        }

        setErrores(nuevosErrores)
        const sinErrores = Object.values(nuevosErrores).every((err) => err === '')

        if (!sinErrores || enviando) return

        try {
            setEnviando(true)
            setErrorPago('')
            const documentoEnviar = esContratista
                ? 'Factura'
                : puedePedirFactura
                    ? tipoDocumento
                    : 'Boleta'

            const respuesta = await PedidoService.crear({
                items: carrito.items,
                direccion,
                tipo_documento: documentoEnviar
            })

            const { pedido, webpay } = respuesta
            if (!webpay?.url || !webpay?.token) {
                setErrorPago('No se pudo iniciar Webpay. Revisa Mis Pedidos antes de volver a intentar.')
                setEnviando(false)
                return
            }

            localStorage.setItem(CLAVE_PEDIDO_EN_PAGO, String(pedido.id_pedido))
            redirigirAWebpay(webpay)
        } catch (error) {
            console.error('Error al procesar checkout:', error)
            setErrorPago(obtenerMensajeError(error))
            setEnviando(false)
        }
    }

    return {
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
    }
}