export function mapearPedidoDesdeApi(p) {

  const direccionArmada = [p.dir_alias, p.dir_numero, p.dir_comuna]
    .filter(Boolean)
    .join(', ')

  return {
    id: p.id_pedido,
    numeroOrden: p.numero_orden || `#${p.id_pedido}`,
    fecha: p.fecha_pedido,
    estado: p.estado || 'En preparación',
    tipoDocumento: p.tipo_documento || 'Boleta',
    subtotal: Number(p.subtotal || 0),
    descuento: Number(p.descuento_aplicado || 0),
    costoEnvio: Number(p.costo_envio || 0),
    total: Number(p.total || 0),
    cliente: {
      id: p.id_user,
      nombre: p.nombre_user || 'Cliente',
      email: p.email || '',
      rut: p.rut_user || '',
      telefono: p.telefono_user || '',
      direccion: direccionArmada || 'Retiro en tienda'
    },
    pago: {
      estado: p.estado_pago,
      fecha: p.fecha_pago,
      codigoAutorizacion: p.codigo_autorizacion,
      tipoPago: p.tipo_pago,
      cuotas: p.cuotas,
      ultimosDigitos: p.ultimos_digitos
    },
    items: (p.items || []).map((item) => ({
      cantidad: Number(item.cantidad),
      producto: {
        id: item.id_producto,
        codigo: item.codigo,
        nombre: item.nombre_producto,
        nombreDelProducto: item.nombre_producto,
        marca: item.marca,
        unidad: item.unidad,
        imagen: item.imagen,
        precio: Number(item.precio_unitario_historico),
        pVentaClp: Number(item.precio_unitario_historico)
      }
    }))
  }
}

export function mapearPedidoParaCrear({ items,
  direccion,
  tipoDocumento,
  tipo_documento,
  metodoPago = 'Webpay' }) {
  return {
    direccion: direccion.trim(),
    tipo_documento: tipo_documento || tipoDocumento || 'Boleta',
    metodo_pago: metodoPago,
    items: items.map((item) => ({
      id_producto: item.producto.id,
      cantidad: Number(item.cantidad)
    }))
  }
}