import { createContext, useContext, useState, useEffect, useCallback } from 'react'
import * as productoService from '../services/productoService'
import { obtenerMensajeError } from '../services/api'

const ProductosContext = createContext(null)

export function ProductosProvider(props) {
  const [productos, setProductos] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')

  const recargar = useCallback(async () => {
    setCargando(true)
    setError('')
    try {
      const lista = await productoService.listarProductos()
      setProductos(lista)
    } catch (err) {
      const mensaje = obtenerMensajeError(err)
      setError(mensaje)
      console.error('Error al cargar productos desde API:', mensaje)
    } finally {
      setCargando(false)
    }
  }, [])

  useEffect(() => {
    recargar()
  }, [recargar])

  async function crear(datos) {
    const nuevo = await productoService.crearProducto(datos)
    setProductos((prev) => [...prev, nuevo])
    return nuevo
  }

  async function actualizar(id, cambios) {
    const actualizado = await productoService.actualizarProducto(id, cambios)
    setProductos((prev) => prev.map((p) => (p.id === id ? actualizado : p)))
    return actualizado
  }

  async function eliminar(id) {
    await productoService.eliminarProducto(id)
    setProductos((prev) => prev.filter((p) => p.id !== id))
  }

  return (
    <ProductosContext.Provider value={{ productos, cargando, error, recargar, crear, actualizar, eliminar }}>
      {props.children}
    </ProductosContext.Provider>
  )
}

export function useProductos() {
  const contexto = useContext(ProductosContext)
  if (!contexto) {
    throw new Error('useProductos debe usarse dentro de un ProductosProvider')
  }
  return contexto
}