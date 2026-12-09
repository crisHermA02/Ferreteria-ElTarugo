import { useState, useEffect } from 'react'
import { useProductos } from '../context/ProductosContext'
import { useAuth } from '../context/AuthContext'
import { PedidoService } from '../services/pedidoService'
import { api } from '../services/api'

export function useTableroAdmin() {
  const { productos } = useProductos()
  const { esAdmin } = useAuth()
  const [conteosApi, setConteosApi] = useState({
    totalSolicitudes: 0,
    totalUsuarios: 0,
  })

  useEffect(() => {
    let activo = true

    async function cargarConteos() {
      const [resPedidos, resUsuarios] = await Promise.allSettled([
        PedidoService.listarTodos(),
        esAdmin ? api.get('/usuarios') : Promise.resolve({ data: [] }),
      ])

      if (!activo) return

      const totalSolicitudes =
        resPedidos.status === 'fulfilled' && Array.isArray(resPedidos.value)
          ? resPedidos.value.length
          : 0

      const listaUsuarios =
        resUsuarios.status === 'fulfilled'
          ? Array.isArray(resUsuarios.value.data)
            ? resUsuarios.value.data
            : resUsuarios.value.data?.usuarios || []
          : []

      setConteosApi({
        totalSolicitudes,
        totalUsuarios: listaUsuarios.length,
      })
    }

    cargarConteos()
    return () => {
      activo = false
    }
  }, [esAdmin])

  const itemsCriticos = productos.filter((p) => Number(p.stock ?? 0) <= 5).length

  const metricas = {
    totalSolicitudes: conteosApi.totalSolicitudes,
    totalProductos: productos.length,
    itemsCriticos,
    totalUsuarios: conteosApi.totalUsuarios,
  }

  return { metricas }
}