import { useNavigate } from 'react-router-dom'
import { PlantillaPublica } from '../components/templates/PlantillaPublica'
import { Boton } from '../components/atoms/boton'
import { TarjetaMensaje } from '../components/molecules/tarjeta-mensaje'
import { useTituloPagina } from '../hooks/useTituloPagina'

export default function NoEncontrada() {
    const navigate = useNavigate()
    useTituloPagina('Página no encontrada')

    return (
        <PlantillaPublica>
            <TarjetaMensaje titulo="Página no encontrada" descripcion="No existe una página en esta dirección.">
                <Boton variant="warning" onClick={() => navigate('/')}>Ir al Inicio</Boton>
            </TarjetaMensaje>
        </PlantillaPublica>
    )
}
