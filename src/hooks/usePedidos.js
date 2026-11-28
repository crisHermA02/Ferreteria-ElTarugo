import { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'
import { PedidoService } from '../services/pedidoService'

export function usePedidos() {
    const { usuario } = useAuth()
    const [pedidos, setPedidos] = useState([])
    const [cargando, setCargando] = useState(true)

    useEffect(() => {
        if (!usuario) {
            setPedidos([])
            setCargando(false)
            return
        }

        let activo = true
        PedidoService.listarMisPedidos()
            .then((lista) => {
                if (activo) setPedidos(lista)
            })
            .catch((err) => {
                console.error('Error al cargar mis pedidos:', err)
                if (activo) setPedidos([])
            })
            .finally(() => {
                if (activo) setCargando(false)
            })

        return () => { activo = false }
    }, [usuario])

    return { pedidos, cargando }
}