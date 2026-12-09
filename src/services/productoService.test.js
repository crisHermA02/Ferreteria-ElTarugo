import { describe, it, expect, vi, beforeEach } from "vitest"
import { api } from "./api"
import { listarProductos, obtenerProducto, crearProducto, actualizarProducto, eliminarProducto } from "./productoService"

vi.mock("./api", () => ({
  api: { get: vi.fn(), post: vi.fn(), put: vi.fn(), delete: vi.fn() },
}))

describe("productoService", () => {
  beforeEach(() => { vi.clearAllMocks() })

  it("listarProductos retorna la lista de productos desde la API", async () => {
    api.get.mockResolvedValueOnce({ data: [{ id: 1, nombre: "Cemento", precio: 5490 }, { id: 2, nombre: "Taladro", precio: 59990 }] })
    const lista = await listarProductos()
    expect(api.get).toHaveBeenCalled()
    expect(Array.isArray(lista)).toBe(true)
    expect(lista.length).toBe(2)
  })

  it("obtenerProducto retorna el producto correspondiente a un ID", async () => {
    api.get.mockResolvedValueOnce({ data: { id: 1, nombre: "Martillo", precio: 9990 } })
    const prod = await obtenerProducto(1)
    expect(api.get).toHaveBeenCalledWith("/productos/1")
    expect(prod.id).toBe(1)
  })

  it("crearProducto envia los datos a la API y retorna el producto creado", async () => {
    const nuevo = { nombre: "Casco de seguridad", precio: 8900 }
    api.post.mockResolvedValueOnce({ data: { producto: { id: 10, ...nuevo } } })
    const res = await crearProducto(nuevo)
    expect(api.post).toHaveBeenCalledWith("/productos", nuevo)
    expect(res.id).toBe(10)
    expect(res.nombre).toBe("Casco de seguridad")
  })

  it("actualizarProducto modifica un producto existente en la API", async () => {
    api.put.mockResolvedValueOnce({ data: { producto: { id: 10, nombre: "Casco", precio: 3500 } } })
    const act = await actualizarProducto(10, { precio: 3500 })
    expect(api.put).toHaveBeenCalledWith("/productos/10", { precio: 3500 })
    expect(act.precio).toBe(3500)
  })

  it("eliminarProducto elimina un producto por ID y retorna true", async () => {
    api.delete.mockResolvedValueOnce({})
    const res = await eliminarProducto(10)
    expect(api.delete).toHaveBeenCalledWith("/productos/10")
    expect(res).toBe(true)
  })
})
