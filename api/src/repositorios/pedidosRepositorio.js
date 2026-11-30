import bd from "../bd/conexion.js";

export function listarPedidos() {
  const pedidos = bd.prepare("SELECT * FROM pedidos ORDER BY id DESC").all();
  const obtenerItems = bd.prepare(
    "SELECT producto_id AS productoId, nombre_producto AS nombre, cantidad, precio_unitario AS precioUnitario, subtotal FROM pedido_items WHERE pedido_id = ? ORDER BY id ASC"
  );

  return pedidos.map((pedido) => ({
    id: pedido.id,
    cliente: pedido.cliente,
    fecha: pedido.fecha,
    total: pedido.total,
    ahorroKwhMes: pedido.ahorro_kwh_mes,
    ahorroPesosMes: pedido.ahorro_pesos_mes,
    items: obtenerItems.all(pedido.id)
  }));
}

export function crearPedido({ cliente, fecha, total, ahorroKwhMes, ahorroPesosMes, items }) {
  bd.exec("BEGIN");
  try {
    const resultadoPedido = bd
      .prepare(
        `INSERT INTO pedidos (cliente, fecha, total, ahorro_kwh_mes, ahorro_pesos_mes)
         VALUES (?, ?, ?, ?, ?)`
      )
      .run(cliente, fecha, total, ahorroKwhMes, ahorroPesosMes);

    const pedidoId = Number(resultadoPedido.lastInsertRowid);
    const insertarItem = bd.prepare(
      `INSERT INTO pedido_items (
        pedido_id,
        producto_id,
        nombre_producto,
        cantidad,
        precio_unitario,
        subtotal
      ) VALUES (?, ?, ?, ?, ?, ?)`
    );

    for (const item of items) {
      insertarItem.run(
        pedidoId,
        item.productoId,
        item.nombre,
        item.cantidad,
        item.precioUnitario,
        item.subtotal
      );
    }

    bd.exec("COMMIT");

    return {
      id: pedidoId,
      cliente,
      fecha,
      total,
      ahorroKwhMes,
      ahorroPesosMes,
      items
    };
  } catch (error) {
    bd.exec("ROLLBACK");
    throw error;
  }
}
