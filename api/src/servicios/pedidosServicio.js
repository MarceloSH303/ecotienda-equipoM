import { buscarProductoPorId } from "../repositorios/productosRepositorio.js";
import {
  listarPedidos as repoListarPedidos,
  crearPedido as repoCrearPedido
} from "../repositorios/pedidosRepositorio.js";
import { ErrorHttp, calcularAhorroProducto } from "./productosServicio.js";

export function listarPedidos() {
  return repoListarPedidos();
}

export function crearPedido(datos) {
  const cliente = String(datos?.cliente || "").trim();
  const itemsEntrada = Array.isArray(datos?.items) ? datos.items : [];

  if (!cliente) {
    throw new ErrorHttp(400, "El nombre del cliente es obligatorio.");
  }
  if (itemsEntrada.length === 0) {
    throw new ErrorHttp(400, "El pedido debe incluir al menos un producto.");
  }

  // Agrupar cantidades por productoId para evitar duplicados y calcular totales en el servidor
  const cantidadesPorProducto = new Map();
  for (const item of itemsEntrada) {
    const productoId = Number(item?.productoId ?? item?.id);
    const cantidad = Number(item?.cantidad ?? 1);

    if (!Number.isInteger(productoId) || productoId <= 0) {
      throw new ErrorHttp(400, "Cada ítem debe tener un productoId válido.");
    }
    if (!Number.isInteger(cantidad) || cantidad <= 0) {
      throw new ErrorHttp(400, "La cantidad de cada producto debe ser un entero positivo.");
    }

    cantidadesPorProducto.set(
      productoId,
      (cantidadesPorProducto.get(productoId) || 0) + cantidad
    );
  }

  const itemsProcesados = [];
  let total = 0;
  let ahorroKwhMes = 0;
  let ahorroPesosMes = 0;

  for (const [productoId, cantidad] of cantidadesPorProducto.entries()) {
    const producto = buscarProductoPorId(productoId);
    if (!producto) {
      throw new ErrorHttp(404, `El producto con id ${productoId} no existe.`);
    }

    const conAhorro = calcularAhorroProducto(producto);
    const subtotal = producto.precio * cantidad;

    total += subtotal;
    ahorroKwhMes += conAhorro.ahorroKwhMes * cantidad;
    ahorroPesosMes += conAhorro.ahorroPesosMes * cantidad;

    itemsProcesados.push({
      productoId: producto.id,
      nombre: producto.nombre,
      cantidad,
      precioUnitario: producto.precio,
      subtotal
    });
  }

  return repoCrearPedido({
    cliente,
    fecha: new Date().toISOString(),
    total,
    ahorroKwhMes: Number(ahorroKwhMes.toFixed(2)),
    ahorroPesosMes: Math.round(ahorroPesosMes),
    items: itemsProcesados
  });
}
