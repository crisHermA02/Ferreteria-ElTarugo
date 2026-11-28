import { api } from './api'

export async function listarUsuarios() {
  const { data } = await api.get('/usuarios')
  return data
}

export async function crearUsuario(usuarioDto) {
  const { data } = await api.post('/usuarios', usuarioDto)
  return data
}

export async function actualizarUsuario(id, usuarioDto) {
  const { data } = await api.put(`/usuarios/${id}`, usuarioDto)
  return data
}

export async function eliminarUsuario(id) {
  const { data } = await api.delete(`/usuarios/${id}`)
  return data
}