import { api } from './api'
import { mapearPedidoDesdeApi, mapearPedidoParaCrear } from '../dto/pedido.dto'

export const PedidoService = {
  async crear(datosCheckout) {
    const payload = mapearPedidoParaCrear(datosCheckout)
    const { data } = await api.post('/pedidos', payload)
    return data
  },

  async obtener(idPedido) {
    const { data } = await api.get(`/pedidos/${encodeURIComponent(idPedido)}`)
    return mapearPedidoDesdeApi(data)
  },

  async listarTodos() {
    const { data } = await api.get('/pedidos')
    return Array.isArray(data) ? data.map(mapearPedidoDesdeApi) : []
  },

  async listarMisPedidos() {
    const { data } = await api.get('/pedidos/mis-pedidos')
    return Array.isArray(data) ? data.map(mapearPedidoDesdeApi) : []
  },

  async cambiarEstado(idPedido, estado) {
    const { data } = await api.patch(`/pedidos/${idPedido}/estado`, { estado })
    return data
  }
}