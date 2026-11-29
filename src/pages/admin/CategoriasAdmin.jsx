import { useState, useMemo } from 'react'
import { Modal, Form, Button } from 'react-bootstrap'
import { PlantillaAdmin } from '../../components/templates/PlantillaAdmin'
import { TablaCategorias } from '../../components/molecules/TablaCategorias'
import { useProductos } from '../../context/ProductosContext'
import { useTituloPagina } from '../../hooks/useTituloPagina'

export function CategoriasAdmin() {
  useTituloPagina('Gestión de Categorías')

  const { productos, actualizar, recargar } = useProductos()
  const [categoriasExtra, setCategoriasExtra] = useState([])
  const [modalAbierto, setModalAbierto] = useState(false)
  const [categoriaEditar, setCategoriaEditar] = useState(null)
  const [nombreCategoria, setNombreCategoria] = useState('')
  const [guardando, setGuardando] = useState(false)

  const { categorias, conteoProductos } = useMemo(() => {
    const conteo = productos.reduce((acc, p) => {
      if (p.categoria) {
        acc[p.categoria] = (acc[p.categoria] || 0) + 1
      }
      return acc
    }, {})

    const desdeProductos = productos.map((p) => p.categoria).filter(Boolean)
    const listaUnica = Array.from(new Set([...desdeProductos, ...categoriasExtra]))

    return { categorias: listaUnica, conteoProductos: conteo }
  }, [productos, categoriasExtra])

  function abrirModalCrear() {
    setCategoriaEditar(null)
    setNombreCategoria('')
    setModalAbierto(true)
  }

  function abrirModalEditar(cat) {
    setCategoriaEditar(cat)
    setNombreCategoria(cat)
    setModalAbierto(true)
  }

  async function guardarCategoria(e) {
    e.preventDefault()
    const nuevoNombre = nombreCategoria.trim()
    if (!nuevoNombre || guardando) return

    try {
      setGuardando(true)
      if (categoriaEditar) {
        const afectados = productos.filter((p) => p.categoria === categoriaEditar)
        await Promise.all(
          afectados.map((p) => actualizar(p.id, { ...p, categoria: nuevoNombre }))
        )
        await recargar()
      } else if (!categorias.includes(nuevoNombre)) {
        setCategoriasExtra((prev) => [...prev, nuevoNombre])
      }
      setModalAbierto(false)
    } catch (error) {
      console.error('Error al guardar categoría:', error)
    } finally {
      setGuardando(false)
    }
  }

  async function eliminarCategoria(cat) {
    if (!window.confirm(`¿Eliminar la categoría "${cat}" de los productos asociados?`)) return

    try {
      setGuardando(true)
      const afectados = productos.filter((p) => p.categoria === cat)
      await Promise.all(
        afectados.map((p) => actualizar(p.id, { ...p, categoria: 'Sin categoría' }))
      )
      setCategoriasExtra((prev) => prev.filter((c) => c !== cat))
      await recargar()
    } catch (error) {
      console.error('Error al eliminar categoría:', error)
    } finally {
      setGuardando(false)
    }
  }

  return (
    <PlantillaAdmin>
      <div className="d-flex flex-wrap justify-content-between align-items-center mb-4">
        <div>
          <h2 className="h3 fw-bold text-dark mb-1">Gestión de Categorías</h2>
          <p className="text-muted m-0">Administra las categorías de productos de la tienda.</p>
        </div>
        <Button variant="warning" className="fw-bold" onClick={abrirModalCrear} disabled={guardando}>
          + Nueva Categoría
        </Button>
      </div>

      <TablaCategorias
        categorias={categorias}
        conteoProductos={conteoProductos}
        onEditar={abrirModalEditar}
        onEliminar={eliminarCategoria}
      />

      <Modal show={modalAbierto} onHide={() => setModalAbierto(false)} centered>
        <Form onSubmit={guardarCategoria}>
          <Modal.Header closeButton className="border-0 bg-dark text-white">
            <Modal.Title className="fw-bold">
              {categoriaEditar ? 'Editar Categoría' : 'Nueva Categoría'}
            </Modal.Title>
          </Modal.Header>
          <Modal.Body className="p-4">
            <Form.Group>
              <Form.Label className="fw-semibold">Nombre de la Categoría</Form.Label>
              <Form.Control
                type="text"
                required
                placeholder="Ej. Herramientas Eléctricas"
                value={nombreCategoria}
                onChange={(e) => setNombreCategoria(e.target.value)}
              />
            </Form.Group>
          </Modal.Body>
          <Modal.Footer className="border-0 bg-light">
            <Button variant="outline-secondary" onClick={() => setModalAbierto(false)} disabled={guardando}>
              Cancelar
            </Button>
            <Button type="submit" variant="warning" className="fw-bold" disabled={guardando}>
              {guardando ? 'Guardando...' : 'Guardar'}
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>
    </PlantillaAdmin>
  )
}

export default CategoriasAdmin