import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter, Routes, Route } from 'react-router-dom'
import { RutaProtegida } from './RutaProtegida'
import { useAuth } from '../../context/AuthContext'

vi.mock('../../context/AuthContext', () => ({ useAuth: vi.fn() }))

const abrir = (props = {}) =>
  render(
    <MemoryRouter initialEntries={['/admin']}>
      <Routes>
        <Route
          path="/admin"
          element={
            <RutaProtegida {...props}>
              <p>Panel admin</p>
            </RutaProtegida>
          }
        />
        <Route path="/login" element={<p>Pantalla login</p>} />
        <Route path="/" element={<p>Inicio</p>} />
      </Routes>
    </MemoryRouter>
  )

describe('RutaProtegida', () => {
  beforeEach(() => {
    useAuth.mockReset()
  })

  it('Muestra un spinner de carga mientras se resuelve la sesión', () => {
    useAuth.mockReturnValue({ usuario: null, cargando: true })
    abrir({ soloAdmin: true })

    expect(screen.getByRole('status')).toHaveTextContent('Cargando...')
    expect(screen.queryByText('Panel admin')).not.toBeInTheDocument()
    expect(screen.queryByText('Pantalla login')).not.toBeInTheDocument()
  })

  it('Redirige a /login si no hay un usuario autenticado', () => {
    useAuth.mockReturnValue({ usuario: null, cargando: false })
    abrir({ soloAdmin: true })

    expect(screen.getByText('Pantalla login')).toBeInTheDocument()
    expect(screen.queryByText('Panel admin')).not.toBeInTheDocument()
  })

  it('Redirige al inicio si un cliente intenta entrar a una ruta solo para admin', () => {
    useAuth.mockReturnValue({ usuario: { id_rol: 2, nombre_rol: 'Cliente' }, cargando: false })
    abrir({ soloAdmin: true })

    expect(screen.getByText('Inicio')).toBeInTheDocument()
    expect(screen.queryByText('Panel admin')).not.toBeInTheDocument()
  })

  it.each([
    ['id_rol numérico 1', { id_rol: 1 }],
    ['nombre_rol "Administrador"', { nombre_rol: 'Administrador' }],
    ['rol como texto "admin"', { rol: 'admin' }],
    ['rol como objeto con id', { rol: { id_rol: 1 } }],
  ])('Deja pasar al administrador reconocido por %s', (_caso, usuario) => {
    useAuth.mockReturnValue({ usuario, cargando: false })
    abrir({ soloAdmin: true })

    expect(screen.getByText('Panel admin')).toBeInTheDocument()
  })

  it('Respeta rolesPermitidos por id numérico o por nombre sin distinguir mayúsculas', () => {
    useAuth.mockReturnValue({ usuario: { id_rol: 3, nombre_rol: 'Vendedor' }, cargando: false })
    abrir({ rolesPermitidos: [1, ' VENDEDOR '] })

    expect(screen.getByText('Panel admin')).toBeInTheDocument()
  })

  it('Redirige al inicio si el rol del usuario no está en rolesPermitidos', () => {
    useAuth.mockReturnValue({ usuario: { id_rol: 2, nombre_rol: 'Cliente' }, cargando: false })
    abrir({ rolesPermitidos: [1, 'vendedor'] })

    expect(screen.getByText('Inicio')).toBeInTheDocument()
    expect(screen.queryByText('Panel admin')).not.toBeInTheDocument()
  })
})
