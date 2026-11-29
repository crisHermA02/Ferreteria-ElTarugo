export function loginRequestDto(formulario) {
  return {
    email: formulario.email.trim().toLowerCase(),
    contrasena: formulario.clave,
  }
}

export function registroRequestDto(formulario) {
  const idRol = Number(formulario.id_rol) === 3 ? 3 : 2
  
  return {
    email: formulario.email.trim().toLowerCase(),
    nombre_user: formulario.nombre.trim(),
    contrasena: formulario.clave.trim(),
    rut_user: formulario.rut?.trim() || (idRol === 3 ? '' : 'Sin RUT'),
    telefono_user: formulario.telefono?.trim() || 'Sin teléfono',
    id_rol: idRol,
  }
}