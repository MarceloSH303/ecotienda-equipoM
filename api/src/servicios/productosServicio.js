import {
  listarProductos as repoListarProductos,
  buscarProductoPorId as repoBuscarProductoPorId,
  crearProducto as repoCrearProducto,
  actualizarProducto as repoActualizarProducto,
  eliminarProducto as repoEliminarProducto
} from "../repositorios/productosRepositorio.js";

export const TARIFA_KWH = 960;
const CATEGORIAS_VALIDAS = ["iluminacion", "cocina", "refrigeracion", "oficina"];

export class ErrorHttp extends Error {
  constructor(status, mensaje) {
    super(mensaje);
    this.status = status;
  }
}

export function calcularAhorroProducto(producto) {
  const diferenciaPotencia = Math.max(0, producto.potenciaVieja - producto.potenciaNueva);
  const ahorroKwhMes = Number(((diferenciaPotencia * producto.horasDia * 30) / 1000).toFixed(2));
  const ahorroPesosMes = Math.round(ahorroKwhMes * TARIFA_KWH);
  const mesesRetorno = ahorroPesosMes > 0 ? Math.ceil(producto.precio / ahorroPesosMes) : null;

  return {
    ...producto,
    ahorroKwhMes,
    ahorroPesosMes,
    mesesRetorno
  };
}

function validarId(idCrudo) {
  const id = Number(idCrudo);
  if (!Number.isInteger(id) || id <= 0) {
    throw new ErrorHttp(400, "El id del producto debe ser un número entero positivo.");
  }
  return id;
}

function normalizarCaracteristicas(valor) {
  if (Array.isArray(valor)) {
    return valor.map((item) => String(item).trim()).filter(Boolean);
  }
  if (typeof valor === "string") {
    return valor
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);
  }
  return [];
}

function validarDatosProducto(datos, base = null) {
  const combinado = base ? { ...base, ...datos } : datos || {};

  const nombre = String(combinado.nombre || "").trim();
  const categoria = String(combinado.categoria || "").trim().toLowerCase();
  const descripcion = String(combinado.descripcion || "").trim();
  const precio = Number(combinado.precio);
  const potenciaVieja = Number(combinado.potenciaVieja ?? 0);
  const potenciaNueva = Number(combinado.potenciaNueva ?? 0);
  const horasDia = Number(combinado.horasDia ?? 1);
  const caracteristicas = normalizarCaracteristicas(combinado.caracteristicas);

  if (!nombre) {
    throw new ErrorHttp(400, "El nombre del producto es obligatorio.");
  }
  if (!CATEGORIAS_VALIDAS.includes(categoria)) {
    throw new ErrorHttp(
      400,
      `La categoría debe ser una de: ${CATEGORIAS_VALIDAS.join(", ")}.`
    );
  }
  if (!Number.isFinite(precio) || precio <= 0) {
    throw new ErrorHttp(400, "El precio debe ser un número mayor que 0.");
  }
  if (!Number.isFinite(potenciaVieja) || potenciaVieja < 0) {
    throw new ErrorHttp(400, "La potencia anterior (W) debe ser mayor o igual a 0.");
  }
  if (!Number.isFinite(potenciaNueva) || potenciaNueva < 0) {
    throw new ErrorHttp(400, "La potencia eficiente (W) debe ser mayor o igual a 0.");
  }
  if (!Number.isFinite(horasDia) || horasDia <= 0 || horasDia > 24) {
    throw new ErrorHttp(400, "Las horas de uso al día deben estar entre 0.1 y 24.");
  }
  if (!descripcion) {
    throw new ErrorHttp(400, "La descripción del producto es obligatoria.");
  }

  return {
    nombre,
    categoria,
    precio,
    potenciaVieja,
    potenciaNueva,
    horasDia,
    descripcion,
    caracteristicas
  };
}

export function listarProductos(categoria) {
  const categoriaLimpia = categoria ? String(categoria).trim().toLowerCase() : undefined;
  if (categoriaLimpia && categoriaLimpia !== "todas" && !CATEGORIAS_VALIDAS.includes(categoriaLimpia)) {
    throw new ErrorHttp(
      400,
      `Categoría de filtro inválida. Valores permitidos: todas, ${CATEGORIAS_VALIDAS.join(", ")}.`
    );
  }
  return repoListarProductos(categoriaLimpia).map(calcularAhorroProducto);
}

export function obtenerProducto(idCrudo) {
  const id = validarId(idCrudo);
  const producto = repoBuscarProductoPorId(id);
  if (!producto) {
    throw new ErrorHttp(404, `No existe un producto con el id ${id}.`);
  }
  return calcularAhorroProducto(producto);
}

export function crearProducto(datos) {
  const datosValidados = validarDatosProducto(datos);
  const creado = repoCrearProducto(datosValidados);
  return calcularAhorroProducto(creado);
}

export function actualizarProducto(idCrudo, datos) {
  const id = validarId(idCrudo);
  const existente = repoBuscarProductoPorId(id);
  if (!existente) {
    throw new ErrorHttp(404, `No existe un producto con el id ${id}.`);
  }
  const datosValidados = validarDatosProducto(datos, existente);
  const actualizado = repoActualizarProducto(id, datosValidados);
  return calcularAhorroProducto(actualizado);
}

export function eliminarProducto(idCrudo) {
  const id = validarId(idCrudo);
  const eliminado = repoEliminarProducto(id);
  if (!eliminado) {
    throw new ErrorHttp(404, `No existe un producto con el id ${id}.`);
  }
  return { mensaje: "Producto eliminado correctamente.", id };
}
