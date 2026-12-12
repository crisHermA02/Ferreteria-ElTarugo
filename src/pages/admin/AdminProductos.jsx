import { useState } from 'react'
import { PlantillaAdmin } from '../../components/templates/PlantillaAdmin'
import { EncabezadoPagina } from '../../components/atoms/encabezado-pagina'
import { FormularioAgregarProducto } from '../../components/organism/FormularioAgregarProducto'
import { TablaProductosAdmin } from '../../components/organism/TablaProductosAdmin'
import { useProductos } from '../../context/ProductosContext'
import { validarObligatorio, validarNumero } from '../../utils/validaciones'
import { useTituloPagina } from '../../hooks/useTituloPagina'

export default function AdminProductos() {
  const productosCtx = useProductos()
  const [nombre, setNombre] = useState('')
  const [precio, setPrecio] = useState('')
  const [errores, setErrores] = useState({})
  
  useTituloPagina('Administrar productos')

  async function agregar(evento) {
    evento.preventDefault()
    const nuevos = {
      nombre: validarObligatorio(nombre, 'El nombre es obligatorio.'),
      precio: validarNumero(precio, 'El precio', 1),
    }
    setErrores(nuevos)
    
    if (nuevos.nombre === '' && nuevos.precio === '') {
      await productosCtx.crear({ nombre, precio: Number(precio), categoria: 'Accesorios', stock: 10 })
      if (productosCtx.recargar) await productosCtx.recargar()
      setNombre('')
      setPrecio('')
    }
  }

  async function cambiarStock(producto, cambio) {
    const nuevoStock = Math.max(0, (producto.stock || 0) + cambio)
    
    if (productosCtx.actualizarStock) {
      await productosCtx.actualizarStock(producto.id, nuevoStock)
    } else if (productosCtx.actualizar) {
      await productosCtx.actualizar(producto.id, { ...producto, stock: nuevoStock })
    } else if (productosCtx.editar) {
      await productosCtx.editar(producto.id, { ...producto, stock: nuevoStock })
    }

    if (productosCtx.recargar) {
      await productosCtx.recargar()
    }
  }

  return (
    <PlantillaAdmin>
      <EncabezadoPagina titulo="Administrar productos" descripcion="Agrega productos y ajusta el stock del catálogo." />

      <FormularioAgregarProducto
        nombre={nombre}
        precio={precio}
        errores={errores}
        onChangeNombre={setNombre}
        onChangePrecio={setPrecio}
        onSubmit={agregar}
      />

      <TablaProductosAdmin
        productos={productosCtx.productos}
        onCambiarStock={cambiarStock}
        onEliminar={productosCtx.eliminar}
      />
    </PlantillaAdmin>
  )
}