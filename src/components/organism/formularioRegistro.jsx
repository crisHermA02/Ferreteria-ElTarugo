import { useState } from 'react'
import { Form } from 'react-bootstrap'
import { CampoFormulario } from '../molecules/formulario'
import { Boton } from '../atoms/boton'
import {
    validarObligatorio,
    validarEmail,
    validarClave,
    validarConfirmacion,
} from '../../utils/validaciones'

export function FormularioRegistro(props) {
    const [nombre, setNombre] = useState('')
    const [email, setEmail] = useState('')
    const [clave, setClave] = useState('')
    const [confirmacion, setConfirmacion] = useState('')
    const [idRol, setIdRol] = useState(2)
    const [rut, setRut] = useState('')
    const [errores, setErrores] = useState({})

   function manejarEnvio(evento) {
        evento.preventDefault()

        const esContratista = idRol === 3
        let errorRut = ''
        if (esContratista) {
            const rutLimpio = rut.trim()
            if (!rutLimpio) {
                errorRut = 'El RUT es obligatorio para cuentas Contratista.'
            } else if (!/^[0-9]{1,2}\.?[0-9]{3}\.?[0-9]{3}-?[0-9kK]$/.test(rutLimpio)) {
                errorRut = 'Ingresa un RUT válido (ej: 12.345.678-9).'
            }
        }

        const nuevos = {
            nombre: validarObligatorio(nombre, 'El nombre es obligatorio.'),
            email: validarEmail(email),
            clave: validarClave(clave),
            confirmacion: validarConfirmacion(clave, confirmacion),
            rut: errorRut,
        }
        setErrores(nuevos)

        const sinErrores = Object.values(nuevos).every((mensaje) => mensaje === '')
        if (sinErrores) {
            props.onEnviar({
                nombre: nombre.trim(),
                email: email.trim(),
                clave: clave.trim(),
                id_rol: idRol,
                rut: esContratista ? rut.trim() : undefined,
            })
        }
    }

    return (
        <Form onSubmit={manejarEnvio} noValidate className="text-start">
            <CampoFormulario id="registro-nombre" etiqueta="Nombre completo" valor={nombre} onChange={setNombre} error={errores.nombre} />
            <CampoFormulario id="registro-email" etiqueta="Correo" tipo="email" valor={email} onChange={setEmail} error={errores.email} />

            <Form.Group className="mb-3" controlId="registro-rol">
                <Form.Label>Tipo de cuenta</Form.Label>
                <Form.Select
                    value={idRol}
                    onChange={(e) => {
                        const nuevoRol = Number(e.target.value)
                        setIdRol(nuevoRol)
                        if (nuevoRol !== 3) {
                            setRut('')
                            setErrores((prev) => ({ ...prev, rut: '' }))
                        }
                    }}
                >
                    <option value={2}>Cliente (Boleta)</option>
                    <option value={3}>Contratista (Factura + 10% de descuento)</option>
                </Form.Select>
                {idRol === 3 && (
                    <Form.Text className="text-muted">
                        Requiere RUT válido para emitir Factura y aplicar 10% de descuento automático en tus pedidos.
                    </Form.Text>
                )}
            </Form.Group>

            {idRol === 3 && (
                <CampoFormulario
                    id="registro-rut"
                    etiqueta="RUT (ej: 12.345.678-9)"
                    valor={rut}
                    onChange={setRut}
                    error={errores.rut}
                />
            )}

            <CampoFormulario id="registro-clave" etiqueta="Clave" tipo="password" valor={clave} onChange={setClave} error={errores.clave} />
            <CampoFormulario id="registro-confirmacion" etiqueta="Confirmar clave" tipo="password" valor={confirmacion} onChange={setConfirmacion} error={errores.confirmacion} />
            <div className="d-grid mt-4">
                <Boton type="submit" variant="warning">Crear cuenta</Boton>
            </div>
        </Form>
    )
}

export default FormularioRegistro