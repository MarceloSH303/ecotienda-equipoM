const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001";

async function solicitar(ruta, opciones = {}) {
  let respuesta;
  try {
    respuesta = await fetch(`${API_URL}${ruta}`, {
      headers: {
        "Content-Type": "application/json",
        ...(opciones.headers || {})
      },
      ...opciones
    });
  } catch {
    throw new Error(
      `No se pudo conectar con la API en ${API_URL}. Verifica que el servidor de api/ esté encendido.`
    );
  }

  let datos = null;
  try {
    datos = await respuesta.json();
  } catch {
    datos = null;
  }

  if (!respuesta.ok) {
    throw new Error(datos?.error || `Error ${respuesta.status} al consultar la API.`);
  }

  return datos;
}

export async function obtenerProductos(categoria = "todas") {
  const query =
    categoria && categoria !== "todas"
      ? `?categoria=${encodeURIComponent(categoria)}`
      : "";
  return solicitar(`/api/productos${query}`);
}

export async function obtenerProducto(id) {
  return solicitar(`/api/productos/${encodeURIComponent(id)}`);
}

export async function crearProducto(producto) {
  return solicitar("/api/productos", {
    method: "POST",
    body: JSON.stringify(producto)
  });
}

export async function actualizarProducto(id, producto) {
  return solicitar(`/api/productos/${encodeURIComponent(id)}`, {
    method: "PUT",
    body: JSON.stringify(producto)
  });
}

export async function eliminarProducto(id) {
  return solicitar(`/api/productos/${encodeURIComponent(id)}`, {
    method: "DELETE"
  });
}

export async function crearPedido(pedido) {
  return solicitar("/api/pedidos", {
    method: "POST",
    body: JSON.stringify(pedido)
  });
}

export async function obtenerPedidos() {
  return solicitar("/api/pedidos");
}

export function formatoPesos(valor) {
  return "$" + Math.round(Number(valor) || 0).toLocaleString("es-CO");
}

export function nombreCategoria(categoria) {
  const mapa = {
    iluminacion: "Iluminación",
    cocina: "Cocina",
    refrigeracion: "Refrigeración",
    oficina: "Oficina"
  };
  return mapa[categoria] || categoria;
}
