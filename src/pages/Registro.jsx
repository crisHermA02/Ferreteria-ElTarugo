import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Alert } from 'react-bootstrap'
import { PlantillaPublica } from '../components/templates/PlantillaPublica'
import { EncabezadoPagina } from '../components/atoms/encabezado-pagina'
import { FormularioRegistro } from '../components/organism/formularioRegistro'
import { useTituloPagina } from '../hooks/useTituloPagina'
import { useAuth } from '../context/AuthContext'
import { registrarUsuario, autenticarUsuario } from '../services/AuthService'
import { registroRequestDto, loginRequestDto } from '../dto/auth.dto'

export default function Registro() {
  const navigate = useNavigate()
  const { login } = useAuth()
  useTituloPagina('Crear cuenta')

  const [error, setError] = useState('')
  const [exito, setExito] = useState(false)

  async function manejarRegistro(datosFormulario) {
    setError('')
    setExito(false)

    const dtoRegistro = registroRequestDto(datosFormulario)
    const resultado = await registrarUsuario(dtoRegistro)

    if (resultado.ok) {
      setExito(true)
      const dtoLogin = loginRequestDto(datosFormulario)
      const resLogin = await autenticarUsuario(dtoLogin)

      if (resLogin.ok && resLogin.usuario) {
        login(resLogin.usuario)
        setTimeout(() => {
          navigate('/')
        }, 1200)
      } else {
        setTimeout(() => {
          navigate('/login')
        }, 1500)
      }
    } else {
      setError(resultado.mensaje)
    }
  }

  return (
    <PlantillaPublica>
      <div className="caja-acceso">
        <EncabezadoPagina
          titulo="Crear cuenta"
          descripcion="Regístrate para hacer pedidos y revisar tu historial de compras en Ferretería El Tarugo."
        />
        <div className="card p-4">
          {error && (
            <Alert variant="danger" dismissible onClose={() => setError('')}>
              <strong>Error:</strong> {error}
            </Alert>
          )}

          {exito && (
            <Alert variant="success">
              Cuenta creada exitosamente. Ingresando a la tienda...
            </Alert>
          )}

          <FormularioRegistro onEnviar={manejarRegistro} />

          <p className="text-muted small mt-4 mb-0 text-center">
            ¿Ya tienes cuenta?{' '}
            <Link to="/login" className="link-dark fw-bold">
              Ingresa aquí
            </Link>
          </p>
        </div>
      </div>
    </PlantillaPublica>
  )
}