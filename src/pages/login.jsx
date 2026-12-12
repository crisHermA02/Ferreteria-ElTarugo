import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Alert } from 'react-bootstrap'
import { PlantillaPublica } from '../components/templates/PlantillaPublica'
import { EncabezadoPagina } from '../components/atoms/encabezado-pagina'
import { FormularioLogin } from '../components/organism/formularioLogin'
import { useTituloPagina } from '../hooks/useTituloPagina'
import { useAuth } from '../context/AuthContext'
import { autenticarUsuario } from '../services/AuthService'
import { loginRequestDto } from '../dto/auth.dto'

export default function Login() {
  const navigate = useNavigate()
  const { login } = useAuth()
  useTituloPagina('Ingresar')

  const [error, setError] = useState('')

  async function manejarIngreso(datosFormulario) {
    setError('')

    if (!datosFormulario.email || !datosFormulario.clave) {
      setError('Por favor, ingresa tu correo y contraseña.')
      return
    }

    const dto = loginRequestDto(datosFormulario)
    const resultado = await autenticarUsuario(dto)

    if (!resultado.ok) {
      setError(resultado.mensaje || 'Correo electrónico o contraseña incorrectos.')
      return
    }

    login(resultado.usuario)
    if (resultado.usuario.rol === 1) {
      navigate('/admin')
    } else {
      navigate('/catalogo')
    }
  }

  return (
    <PlantillaPublica>
      <div className="caja-acceso">
        <EncabezadoPagina
          titulo="Ingresar"
          descripcion="Ingresa con tu correo y tu clave para hacer pedidos y revisar tu historial de compras."
        />
        <div className="card p-4">
          {error && (
            <Alert
              variant="danger"
              className="d-flex align-items-center justify-content-between rounded-3 py-2 px-3 mb-3 small"
              dismissible
              onClose={() => setError('')}
            >
              <div>
                <strong className="me-1">Error:</strong> {error}
              </div>
            </Alert>
          )}

          <FormularioLogin onEnviar={manejarIngreso} />

          <p className="text-muted small mt-4 mb-0 text-center">
            ¿No tienes cuenta?{' '}
            <Link to="/registro" className="link-dark fw-bold">
              Regístrate aquí
            </Link>
          </p>
        </div>
      </div>
    </PlantillaPublica>
  )
}