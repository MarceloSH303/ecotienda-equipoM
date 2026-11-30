import bd from "../bd/conexion.js";

function mapearProducto(fila) {
  if (!fila) return null;

  let caracteristicas = [];
  try {
    caracteristicas = JSON.parse(fila.caracteristicas || "[]");
  } catch {
    caracteristicas = [];
  }

  return {
    id: fila.id,
    nombre: fila.nombre,
    categoria: fila.categoria,
    precio: fila.precio,
    potenciaVieja: fila.potencia_vieja,
    potenciaNueva: fila.potencia_nueva,
    horasDia: fila.horas_dia,
    descripcion: fila.descripcion,
    caracteristicas
  };
}

export function listarProductos(categoria) {
  if (categoria && categoria !== "todas") {
    const filas = bd
      .prepare("SELECT * FROM productos WHERE categoria = ? ORDER BY id ASC")
      .all(categoria);
    return filas.map(mapearProducto);
  }

  const filas = bd.prepare("SELECT * FROM productos ORDER BY id ASC").all();
  return filas.map(mapearProducto);
}

export function buscarProductoPorId(id) {
  const fila = bd.prepare("SELECT * FROM productos WHERE id = ?").get(id);
  return mapearProducto(fila);
}

export function crearProducto(datos) {
  const resultado = bd
    .prepare(
      `INSERT INTO productos (
        nombre,
        categoria,
        precio,
        potencia_vieja,
        potencia_nueva,
        horas_dia,
        descripcion,
        caracteristicas
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
    )
    .run(
      datos.nombre,
      datos.categoria,
      datos.precio,
      datos.potenciaVieja,
      datos.potenciaNueva,
      datos.horasDia,
      datos.descripcion,
      JSON.stringify(datos.caracteristicas)
    );

  return buscarProductoPorId(Number(resultado.lastInsertRowid));
}

export function actualizarProducto(id, datos) {
  const resultado = bd
    .prepare(
      `UPDATE productos
       SET nombre = ?,
           categoria = ?,
           precio = ?,
           potencia_vieja = ?,
           potencia_nueva = ?,
           horas_dia = ?,
           descripcion = ?,
           caracteristicas = ?
       WHERE id = ?`
    )
    .run(
      datos.nombre,
      datos.categoria,
      datos.precio,
      datos.potenciaVieja,
      datos.potenciaNueva,
      datos.horasDia,
      datos.descripcion,
      JSON.stringify(datos.caracteristicas),
      id
    );

  if (resultado.changes === 0) return null;
  return buscarProductoPorId(id);
}

export function eliminarProducto(id) {
  const resultado = bd.prepare("DELETE FROM productos WHERE id = ?").run(id);
  return resultado.changes > 0;
}
