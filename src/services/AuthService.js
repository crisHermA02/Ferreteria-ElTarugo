import { api, obtenerMensajeError } from './api'

export async function autenticarUsuario(credencialesDto) {
  try {
    const { data } = await api.post('/auth/login', credencialesDto)

    localStorage.setItem('token', data.token)
    localStorage.setItem('usuario_sesion', JSON.stringify(data.usuario))

    return { ok: true, usuario: data.usuario }
  } catch (error) {
    console.error('Error en el login:', error)
    return { ok: false, mensaje: obtenerMensajeError(error) }
  }
}

export function cerrarSesion() {
  localStorage.removeItem('token')
  localStorage.removeItem('usuario_sesion')
}

export async function registrarUsuario(usuarioDto) {
  try {
    const { data } = await api.post('/auth/registro', usuarioDto)
    return { ok: true, mensaje: data.mensaje }
  } catch (error) {
    console.error('Error en el registro:', error)
    return { ok: false, mensaje: obtenerMensajeError(error) }
  }
}

export async function obtenerSesion() {
  const { data } = await api.get('/auth/me')
  return data.usuario
}

export async function actualizarPerfil(idUsuario, datosPerfil) {
  try {
    const { data } = await api.put(`/usuarios/${idUsuario}`, datosPerfil)
    return {
      ok: true,
      usuario: data?.usuario || data,
      mensaje: data?.mensaje || 'Perfil actualizado correctamente',
    }
  } catch (error) {
    console.error('Error al actualizar perfil:', error)
    return { ok: false, mensaje: obtenerMensajeError(error) }
  }
}
