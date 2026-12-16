import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { TablaItemsCriticos } from './TablaItemsCriticos'

const itemsMock = [
  { id: 1, nombreDelProducto: 'Cemento Melón 25kg', categoria: 'Obra Gruesa', pVentaClp: 6500, stock: 0 },
  { id: 2, nombre: 'Martillo Carpintero', precio: 12000, stock: 3 },
]

describe('TablaItemsCriticos', () => {
  it('Muestra el mensaje de inventario sin novedades cuando no hay ítems críticos', () => {
    render(<TablaItemsCriticos items={[]} actualizarStock={() => {}} />)

    expect(screen.getByText('¡Inventario sin novedades!')).toBeInTheDocument()
    expect(screen.queryByRole('table')).not.toBeInTheDocument()
  })

  it('Distingue los productos agotados de los de stock bajo y formatea el precio', () => {
    render(<TablaItemsCriticos items={itemsMock} actualizarStock={() => {}} />)

    expect(screen.getByText('Cemento Melón 25kg')).toBeInTheDocument()
    expect(screen.getByText('$6.500')).toBeInTheDocument()
    expect(screen.getByText('Agotado')).toBeInTheDocument()

    expect(screen.getByText('Martillo Carpintero')).toBeInTheDocument()
    expect(screen.getByText('Sin categoría')).toBeInTheDocument()
    expect(screen.getByText('Stock Bajo')).toBeInTheDocument()
  })

  it('Envía el id y el nuevo stock al actualizar la reposición de un ítem', async () => {
    const actualizarStock = vi.fn()
    render(<TablaItemsCriticos items={itemsMock} actualizarStock={actualizarStock} />)

    const [campoAgotado] = screen.getAllByRole('spinbutton')
    await userEvent.clear(campoAgotado)
    await userEvent.type(campoAgotado, '40')
    await userEvent.click(screen.getAllByRole('button', { name: 'Actualizar' })[0])

    expect(actualizarStock).toHaveBeenCalledTimes(1)
    expect(actualizarStock).toHaveBeenCalledWith(1, '40')
  })

  it('No llama a actualizarStock si el campo no se editó o quedó vacío', async () => {
    const actualizarStock = vi.fn()
    render(<TablaItemsCriticos items={itemsMock} actualizarStock={actualizarStock} />)

    const botones = screen.getAllByRole('button', { name: 'Actualizar' })
    await userEvent.click(botones[0])
    expect(actualizarStock).not.toHaveBeenCalled()

    await userEvent.clear(screen.getAllByRole('spinbutton')[1])
    await userEvent.click(botones[1])
    expect(actualizarStock).not.toHaveBeenCalled()
  })
})
