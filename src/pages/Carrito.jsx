import { useNavigate } from 'react-router-dom'
import { PlantillaPublica } from '../components/templates/PlantillaPublica'
import { EncabezadoPagina } from '../components/atoms/encabezado-pagina'
import { Carro } from '../components/organism/carro'
import { Boton } from '../components/atoms/boton'
import { useCarrito } from '../context/CarritoContext'
import { useTituloPagina } from '../hooks/useTituloPagina'

export default function Carrito() {
  const navigate = useNavigate()
  const carrito = useCarrito()
  useTituloPagina('Carrito')

  return (
    <PlantillaPublica>
      <EncabezadoPagina titulo="Tu carrito" />
      <Carro />
      {carrito.items.length === 0 && (
        <Boton variant="warning" onClick={() => navigate('/catalogo')}>Ir al catálogo</Boton>
      )}
    </PlantillaPublica>
  )
}
