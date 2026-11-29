import { useCallback, useEffect, useState } from 'react'
import { Alert, Modal, Form, Button, Spinner } from 'react-bootstrap'
import { PlantillaAdmin } from '../../components/templates/PlantillaAdmin'
import { TablaCategorias } from '../../components/molecules/TablaCategorias'
import * as categoriaService from '../../services/categoriaService'
import { useTituloPagina } from '../../hooks/useTituloPagina'

export function CategoriasAdmin() {
  useTituloPagina('Gestión de Categorías')

  const [categorias, setCategorias] = useState([])
  const [cargando, setCargando] = useState(true)
  const [modalAbierto, setModalAbierto] = useState(false)
  const [categoriaEditar, setCategoriaEditar] = useState(null)
  const [nombreCategoria, setNombreCategoria] = useState('')
  const [guardando, setGuardando] = useState(false)
  const [error, setError] = useState('')

  const recargarCategorias = useCallback(async () => {
    setCargando(true)
    try {
      const lista = await categoriaService.listarCategorias()
      setCategorias(lista)
      setError('')
    } catch (err) {
      setError(err.response?.data?.error || 'No fue posible cargar las categorías.')
    } finally {
      setCargando(false)
    }
  }, [])

  useEffect(() => {
    recargarCategorias()
  }, [recargarCategorias])

  function abrirModalCrear() {
    setCategoriaEditar(null)
    setNombreCategoria('')
    setError('')
    setModalAbierto(true)
  }

  function abrirModalEditar(categoria) {
    setCategoriaEditar(categoria)
    setNombreCategoria(categoria.nombre_categoria)
    setError('')
    setModalAbierto(true)
  }

  async function guardarCategoria(e) {
    e.preventDefault()
    const nombre = nombreCategoria.trim()
    if (!nombre || guardando) return

    try {
      setGuardando(true)
      setError('')
      if (categoriaEditar) {
        await categoriaService.actualizarCategoria(categoriaEditar.id_categoria, nombre)
      } else {
        await categoriaService.crearCategoria(nombre)
      }
      setModalAbierto(false)
      await recargarCategorias()
    } catch (err) {
      setError(err.response?.data?.error || 'No fue posible guardar la categoría.')
    } finally {
      setGuardando(false)
    }
  }

  async function eliminarCategoria(categoria) {
    const nombre = categoria.nombre_categoria
    if (!window.confirm(`¿Eliminar la categoría "${nombre}"? Solo se puede eliminar si no tiene productos asociados.`)) return

    try {
      setGuardando(true)
      setError('')
      await categoriaService.eliminarCategoria(categoria.id_categoria)
      await recargarCategorias()
    } catch (err) {
      setError(err.response?.data?.error || 'No fue posible eliminar la categoría.')
    } finally {
      setGuardando(false)
    }
  }

  return (
    <PlantillaAdmin>
      <div className="d-flex flex-wrap justify-content-between align-items-center mb-4">
        <div>
          <h2 className="h3 fw-bold text-dark mb-1">Gestión de Categorías</h2>
          <p className="text-muted m-0">Administra las categorías guardadas en la base de datos.</p>
        </div>
        <Button variant="warning" className="fw-bold" onClick={abrirModalCrear} disabled={guardando}>
          + Nueva Categoría
        </Button>
      </div>

      {error && <Alert variant="danger" dismissible onClose={() => setError('')}>{error}</Alert>}

      {cargando ? (
        <div className="text-center py-5"><Spinner animation="border" role="status" /><span className="ms-2">Cargando categorías...</span></div>
      ) : (
        <TablaCategorias
          categorias={categorias}
          onEditar={abrirModalEditar}
          onEliminar={eliminarCategoria}
          deshabilitado={guardando}
        />
      )}

      <Modal show={modalAbierto} onHide={() => !guardando && setModalAbierto(false)} centered>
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
                maxLength={100}
                placeholder="Ej. Herramientas Eléctricas"
                value={nombreCategoria}
                onChange={(e) => setNombreCategoria(e.target.value)}
              />
            </Form.Group>
            {error && <Alert variant="danger" className="mt-3 mb-0">{error}</Alert>}
          </Modal.Body>
          <Modal.Footer className="border-0 bg-light">
            <Button variant="outline-secondary" onClick={() => setModalAbierto(false)} disabled={guardando}>
              Cancelar
            </Button>
            <Button type="submit" variant="warning" className="fw-bold" disabled={guardando || !nombreCategoria.trim()}>
              {guardando ? 'Guardando...' : 'Guardar'}
            </Button>
          </Modal.Footer>
        </Form>
      </Modal>
    </PlantillaAdmin>
  )
}

export default CategoriasAdmin
