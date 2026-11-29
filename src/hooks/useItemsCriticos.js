import { useState } from 'react'
import { useProductos } from '../context/ProductosContext'

export function useItemsCriticos(umbralInicial = 5) {
  const { productos, actualizar, recargar } = useProductos()
  const [umbral, setUmbral] = useState(umbralInicial)
  const [busqueda, setBusqueda] = useState('')

  const itemsCriticos = productos.filter((p) => {
    const stockActual = Number(p.stock ?? 0)
    const esCritico = stockActual <= umbral
    const coincideBusqueda =
      p.nombreDelProducto?.toLowerCase().includes(busqueda.toLowerCase()) ||
      p.nombre?.toLowerCase().includes(busqueda.toLowerCase()) ||
      p.categoria?.toLowerCase().includes(busqueda.toLowerCase()) ||
      p.id?.toString().includes(busqueda)
    return esCritico && coincideBusqueda
  })

  async function actualizarStock(id, nuevoStock) {
    const stockNumerico = Math.max(0, parseInt(nuevoStock, 10) || 0)
    const productoActual = productos.find((p) => p.id === id)
    if (!productoActual) return

    try {
      await actualizar(id, {
        ...productoActual,
        stock: stockNumerico
      })
      await recargar()
    } catch (error) {
      console.error('Error al actualizar stock en la base de datos:', error)
    }
  }

  return {
    itemsCriticos,
    totalCriticos: itemsCriticos.length,
    umbral,
    setUmbral,
    busqueda,
    setBusqueda,
    actualizarStock
  }
}