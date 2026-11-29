import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCarrito } from '../context/CarritoContext'
import { useProductos } from '../context/ProductosContext'
import { useAuth } from '../context/AuthContext'
import { PedidoService } from '../services/pedidoService'
import { validarObligatorio, validarEmail } from '../utils/validaciones'

export function useCheckout() {
    const carrito = useCarrito()
    const productosCtx = useProductos()
    const navigate = useNavigate()
    const { usuario } = useAuth()

    const [nombre, setNombre] = useState(usuario?.nombre || usuario?.nombre_user || '')
    const [email, setEmail] = useState(usuario?.email || '')
    const [direccion, setDireccion] = useState(usuario?.direccion || '')
    const [errores, setErrores] = useState({})
    const [enviando, setEnviando] = useState(false)

    useEffect(() => {
        if (usuario) {
            setNombre(usuario.nombre || usuario.nombre_user || '')
            setEmail(usuario.email || '')
            setDireccion(usuario.direccion || '')
        }
    }, [usuario])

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
            const totalCompra = carrito.totalPrecio

            const respuesta = await PedidoService.crear({
                items: carrito.items,
                direccion
            })

            await productosCtx.recargar()

            const numeroOrden = respuesta.pedido?.numero_orden || respuesta.pedido?.id_pedido
            carrito.clear()
            navigate(`/resultado?estado=exito&orden=${numeroOrden}&total=${totalCompra}`)
        } catch (error) {
            console.error('Error al procesar checkout:', error)
            navigate('/resultado?estado=error')
        } finally {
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
        errores,
        enviando,
        manejarEnvio
    }
}