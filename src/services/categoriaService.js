import { api } from './api'

export async function listarCategorias() {
  const { data } = await api.get('/categorias')
  return Array.isArray(data) ? data : []
}

export async function crearCategoria(nombre) {
  const { data } = await api.post('/categorias', { nombre_categoria: nombre })
  return data.categoria
}

export async function actualizarCategoria(id, nombre) {
  const { data } = await api.put(`/categorias/${id}`, { nombre_categoria: nombre })
  return data.categoria
}

export async function eliminarCategoria(id) {
  const { data } = await api.delete(`/categorias/${id}`)
  return data
}
