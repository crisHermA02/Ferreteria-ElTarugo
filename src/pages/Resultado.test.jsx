import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { vi, describe, it, expect, beforeEach } from 'vitest'
import Resultado from './Resultado'
import { PedidoService } from '../services/pedidoService'

const clear = vi.fn()
vi.mock('../context/CarritoContext', () => ({ useCarrito: () => ({ clear }) }))
vi.mock('../components/templates/PlantillaPublica', () => ({
  PlantillaPublica: ({ children }) => children,
}))
vi.mock('../services/pedidoService', () => ({ PedidoService: { obtener: vi.fn() } }))

const pedido = (estado) => ({
  id: 7, numeroOrden: 'ORD-1', total: 1000, descuento: 0, items: [],
  fecha: '2026-12-15T10:00:00', pago: { estado, codigoAutorizacion: '1213' },
})

const abrir = () =>
  render(<MemoryRouter initialEntries={['/resultado?id=7&estado=exito']}><Resultado /></MemoryRouter>)

describe('Resultado', () => {
  beforeEach(() => {
    clear.mockClear()
    localStorage.setItem('pedido_en_pago', '7')
  })

  it('muestra el comprobante y vacía el carrito si el pago fue aprobado', async () => {
    PedidoService.obtener.mockResolvedValue(pedido('Aprobado'))
    abrir()
    expect(await screen.findByText('Pago aprobado')).toBeInTheDocument()
    expect(screen.getByText('1213')).toBeInTheDocument()
    expect(clear).toHaveBeenCalled()
  })

  it('ignora el estado de la URL y conserva el carrito si fue rechazado', async () => {
    PedidoService.obtener.mockResolvedValue(pedido('Rechazado'))
    abrir()
    expect(await screen.findByText('El pago no se completó')).toBeInTheDocument()
    expect(clear).not.toHaveBeenCalled()
  })
})
