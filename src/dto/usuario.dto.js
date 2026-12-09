const ID_POR_ROL = {
  Administrador: 1,
  Cliente: 2,
  Contratista: 3,
  Vendedor: 4,
}

export function crearUsuarioRequestDto(formulario) {
  return {
    nombre_user: formulario.nombre.trim(),
    email: formulario.email.trim().toLowerCase(),
    contrasena: formulario.contrasena,
    rut_user: formulario.rut?.trim() || 'Sin RUT',
    telefono_user: formulario.telefono?.trim() || 'Sin teléfono',
    id_rol: ID_POR_ROL[formulario.rol] ?? 2,
    direccion: formulario.direccion?.trim() || '',
  }
}

export function actualizarUsuarioRequestDto(formulario) {
  const payload = {
    nombre_user: formulario.nombre.trim(),
    telefono_user: formulario.telefono?.trim() || 'Sin teléfono',
    id_rol: ID_POR_ROL[formulario.rol] ?? 2,
    direccion: formulario.direccion?.trim() || '',
  }
  if (formulario.contrasena && formulario.contrasena.trim() !== '') {
    payload.contrasena = formulario.contrasena
  }
  return payload
}