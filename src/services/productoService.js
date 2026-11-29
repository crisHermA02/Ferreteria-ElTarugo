import { api } from './api'
import productosLocales from '../data/productos.json'

const mapaFotosLocales = new Map(
  productosLocales.map((p) => [
    String(p.id),
    p.imagen ?? p.imagenDelProducto ?? null
  ])
)

function completarFoto(p) {
  const imagenBd = p.imagen ?? p.imagenDelProducto ?? null
  const fotoRespaldo = mapaFotosLocales.get(String(p.id)) || null
  const imagenFinal = imagenBd || fotoRespaldo

  return {
    ...p,
    id: Number(p.id),
    nombre: p.nombre ?? p.nombreDelProducto ?? '',
    precio: Number(p.precioventa ?? p.precio ?? p.pVentaClp ?? 0),
    precioAnterior: p.precioAnterior ?? null,
    stock: Number(p.stock ?? 0),
    stockMinimo: Number(p.stockminimo ?? p.stockMinimo ?? 5),
    categoria: p.categoria ?? 'General',
    imagen: imagenFinal
  }
}

export async function listarProductos() {
  const { data } = await api.get('/productos')
  return Array.isArray(data) ? data.map(completarFoto) : []
}

export async function obtenerProducto(id) {
  const { data } = await api.get(`/productos/${id}`)
  return completarFoto(data)
}

export async function crearProducto(datos) {
  const { data } = await api.post('/productos', datos)
  return completarFoto(data.producto ?? data)
}

export async function actualizarProducto(id, cambios) {
  const { data } = await api.put(`/productos/${id}`, cambios)
  return completarFoto(data.producto ?? data)
}

export async function eliminarProducto(id) {
  await api.delete(`/productos/${id}`)
  return true
}