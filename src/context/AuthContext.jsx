import { createContext, useContext, useState, useEffect } from 'react'
import { obtenerSesion, cerrarSesion } from '../services/AuthService'

const AuthContext = createContext()

export function AuthProvider({ children }) {
    const [usuario, setUsuario] = useState(null)
    const [cargando, setCargando] = useState(true)


    useEffect(() => {
        let activo = true

        async function revalidarSesion() {
            const token = localStorage.getItem('token')
            if (!token) {
                localStorage.removeItem('usuario_sesion')
                if (activo) setCargando(false)
                return
            }

            try {
                const sesion = await obtenerSesion()
                if (!activo) return
                setUsuario(sesion)
                localStorage.setItem('usuario_sesion', JSON.stringify(sesion))
            } catch (error) {
                if (!activo) return
                if (error.response?.status === 401) {
                    cerrarSesion()
                    setUsuario(null)
                } else {

                    try {
                        setUsuario(JSON.parse(localStorage.getItem('usuario_sesion')))
                    } catch {
                        cerrarSesion()
                    }
                }
            } finally {
                if (activo) setCargando(false)
            }
        }

        revalidarSesion()

        const alExpirar = () => {
            localStorage.removeItem('usuario_sesion')
            setUsuario(null)
        }
        
        window.addEventListener('sesion-expirada', alExpirar)

        return () => {
            activo = false
            window.removeEventListener('sesion-expirada', alExpirar)
        }
    }, [])

    const login = (datosUsuario) => {
        setUsuario(datosUsuario)
        localStorage.setItem('usuario_sesion', JSON.stringify(datosUsuario))
    }

    const logout = () => {
        setUsuario(null)
        cerrarSesion()
    }

    const idRol = Number(usuario?.id_rol ?? usuario?.idRol)
    const rolTexto = String(usuario?.rol || '').toLowerCase()

    const esAdmin = Boolean(usuario) && (idRol === 1 || rolTexto === 'admin' || rolTexto === 'administrador')
    const esContratista = Boolean(usuario) && (idRol === 3 || rolTexto === 'contratista')
    const esCliente = Boolean(usuario) && (idRol === 2 || rolTexto === 'cliente' || (!esAdmin && !esContratista))
    const nombreRol = !usuario
        ? null
        : esAdmin
            ? 'Administrador'
            : esContratista
                ? 'Contratista'
                : 'Cliente'

    const valor = {
        usuario,
        login,
        logout,
        cargando,
        esAdmin,
        esContratista,
        esCliente,
        nombreRol
    }

    return (
        <AuthContext.Provider value={valor}>
            {children}
        </AuthContext.Provider>
    )
}

export function useAuth() {
    const context = useContext(AuthContext)
    if (!context) {
        throw new Error('useAuth debe ser usado dentro de un AuthProvider')
    }
    return context
}