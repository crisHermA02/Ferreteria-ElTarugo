import React, { useState } from 'react'
import { Form } from 'react-bootstrap'
import { PlantillaPublica } from '../components/templates/PlantillaPublica'
import { EncabezadoPagina } from '../components/atoms/encabezado-pagina'
import { CampoFormulario } from '../components/molecules/formulario'
import { Boton } from '../components/atoms/boton'
import { useTituloPagina } from '../hooks/useTituloPagina'
import { validarObligatorio, validarEmail } from '../utils/validaciones'
import { MapaUbicacion } from '../components/molecules/MapaUbicacion'
import { api, obtenerMensajeError } from '../services/api'

export function Contacto() {
  useTituloPagina('Contacto')

  const [nombre, setNombre] = useState('')
  const [email, setEmail] = useState('')
  const [mensaje, setMensaje] = useState('')
  const [errores, setErrores] = useState({})
  const [enviado, setEnviado] = useState(false)
  const [enviando, setEnviando] = useState(false)
  const [errorEnvio, setErrorEnvio] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setEnviado(false)
    setErrorEnvio('')

    const nuevosErrores = {
      nombre: validarObligatorio(nombre, 'El nombre es obligatorio.'),
      email: validarEmail(email),
      mensaje: validarObligatorio(mensaje, 'El mensaje no puede estar vacío.'),
    }

    setErrores(nuevosErrores)

    const sinErrores = Object.values(nuevosErrores).every((err) => err === '')

    if (!sinErrores) return

    try {
      setEnviando(true)
      await api.post('/contacto', {
        nombre: nombre.trim(),
        correo: email.trim(),
        mensaje: mensaje.trim(),
      })
      setEnviado(true)
      setNombre('')
      setEmail('')
      setMensaje('')
      setErrores({})
    } catch (err) {
      setErrorEnvio(obtenerMensajeError(err))
    } finally {
      setEnviando(false)
    }
  }

  return (
    <PlantillaPublica>
      <div>
        <EncabezadoPagina titulo="Contacto" descripcion="Escríbenos o visítanos en La Serena." />

        <div className="row g-4">
          <div className="col-lg-6">
            <div className="card p-4 h-100">
              <h2 className="h5 fw-bold mb-3">Envíanos un mensaje</h2>

              {enviado && (
                <div className="alert alert-success" role="alert">
                  ¡Gracias por contactarnos! Te responderemos a la brevedad.
                </div>
              )}

              {errorEnvio && (
                <div className="alert alert-danger" role="alert">
                  {errorEnvio}
                </div>
              )}

              <Form onSubmit={handleSubmit} noValidate>
                <CampoFormulario
                  id="contacto-nombre"
                  etiqueta="Nombre completo"
                  valor={nombre}
                  onChange={setNombre}
                  error={errores.nombre}
                />

                <CampoFormulario
                  id="contacto-email"
                  etiqueta="Correo electrónico"
                  tipo="email"
                  valor={email}
                  onChange={setEmail}
                  error={errores.email}
                />

                <Form.Group className="mb-3" controlId="contacto-mensaje">
                  <Form.Label>Mensaje</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={4}
                    value={mensaje}
                    onChange={(e) => setMensaje(e.target.value)}
                    isInvalid={Boolean(errores.mensaje)}
                    placeholder="Escribe tu consulta aquí..."
                  />
                  <Form.Control.Feedback type="invalid">
                    {errores.mensaje}
                  </Form.Control.Feedback>
                </Form.Group>

                <div className="d-grid mt-4">
                  <Boton type="submit" variant="warning" disabled={enviando}>
                    {enviando ? 'Enviando...' : 'Enviar mensaje'}
                  </Boton>
                </div>
              </Form>
            </div>
          </div>

          <div className="col-lg-6">
            <div className="card p-4 mb-4">
              <h2 className="h5 fw-bold mb-3">Información de atención</h2>
              <p className="mb-1">
                <strong>Dirección:</strong> La Serena, Región de Coquimbo
              </p>
              <p className="mb-1">
                <strong>Teléfono:</strong> +56 51 234 5678
              </p>
              <p className="mb-1">
                <strong>Correo:</strong> contacto@eltarugo.cl
              </p>
              <p className="mb-0">
                <strong>Horario:</strong> Lunes a Sábado de 9:00 a 19:00 hrs
              </p>
            </div>

            <MapaUbicacion />
          </div>
        </div>
      </div>
    </PlantillaPublica>
  )
}

export default Contacto
