import React, { useState } from 'react'

const UBICACION_TIENDA = {
  nombre: 'Ferretería El Tarugo',
  direccion: 'La Serena, Región de Coquimbo',
  lat: -29.9027,
  lng: -71.2519,
}

function calcularDistanciaKm(lat1, lon1, lat2, lon2) {
  const toRad = (valor) => (valor * Math.PI) / 180
  const radioTierraKm = 6371
  const dLat = toRad(lat2 - lat1)
  const dLon = toRad(lon2 - lon1)
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) *
      Math.cos(toRad(lat2)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2)
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
  return (radioTierraKm * c).toFixed(1)
}

export function MapaUbicacion() {
  const [ubicacionUsuario, setUbicacionUsuario] = useState(null)
  const [distanciaKm, setDistanciaKm] = useState(null)
  const [cargandoGps, setCargandoGps] = useState(false)
  const [errorGps, setErrorGps] = useState('')

  const obtenerUbicacionGps = () => {
    setErrorGps('')

    if (!('geolocation' in navigator)) {
      setErrorGps('Tu navegador no soporta geolocalización GPS.')
      return
    }

    setCargandoGps(true)
    navigator.geolocation.getCurrentPosition(
      (posicion) => {
        const lat = posicion.coords.latitude
        const lng = posicion.coords.longitude
        setUbicacionUsuario({ lat, lng })
        setDistanciaKm(
          calcularDistanciaKm(lat, lng, UBICACION_TIENDA.lat, UBICACION_TIENDA.lng)
        )
        setCargandoGps(false)
      },
      (error) => {
        if (error.code === 1) {
          setErrorGps(
            'Permiso de ubicación denegado o bloqueado por conexión HTTP. Puedes abrir la ubicación directamente en Google Maps.'
          )
        } else {
          setErrorGps(
            'No se pudo obtener tu posición GPS en este momento. Puedes abrir el mapa directo en Google Maps.'
          )
        }
        setCargandoGps(false)
      },
      { enableHighAccuracy: true, timeout: 10000 }
    )
  }

  const urlMapaEmbed = `https://maps.google.com/maps?q=${UBICACION_TIENDA.lat},${UBICACION_TIENDA.lng}&z=15&output=embed`

  const urlRutaGoogleMaps = ubicacionUsuario
    ? `https://www.google.com/maps/dir/?api=1&origin=${ubicacionUsuario.lat},${ubicacionUsuario.lng}&destination=${UBICACION_TIENDA.lat},${UBICACION_TIENDA.lng}`
    : `https://www.google.com/maps/search/?api=1&query=${UBICACION_TIENDA.lat},${UBICACION_TIENDA.lng}`

  return (
    <div className="card shadow-sm border-0 overflow-hidden">
      <iframe
        title={`Ubicación ${UBICACION_TIENDA.nombre}`}
        src={urlMapaEmbed}
        width="100%"
        height="300"
        style={{ border: 0 }}
        allowFullScreen=""
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      ></iframe>

      <div className="card-body p-3">
        <div className="d-flex flex-wrap gap-2 align-items-center justify-content-between">
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={obtenerUbicacionGps}
            disabled={cargandoGps}
          >
            {cargandoGps ? 'Obteniendo GPS...' : 'Usar mi GPS (calcular distancia)'}
          </button>

          <a
            href={urlRutaGoogleMaps}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline-secondary btn-sm"
          >
            {ubicacionUsuario ? 'Cómo llegar desde mi ubicación' : 'Abrir en Google Maps'}
          </a>
        </div>

        {ubicacionUsuario && (
          <div className="alert alert-success py-2 px-3 mt-3 mb-0 small">
            <strong>GPS activo:</strong> Estás aproximadamente a{' '}
            <strong>{distanciaKm} km</strong> en línea recta de {UBICACION_TIENDA.nombre} (
            {UBICACION_TIENDA.direccion}).
          </div>
        )}

        {errorGps && (
          <div className="alert alert-warning py-2 px-3 mt-3 mb-0 small">
            {errorGps}
          </div>
        )}
      </div>
    </div>
  )
}

export default MapaUbicacion
