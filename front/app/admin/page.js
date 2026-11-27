"use client";

import { useEffect, useState } from "react";
import Encabezado from "../../components/Encabezado";
import PiePagina from "../../components/PiePagina";
import {
  crearProducto,
  eliminarProducto,
  formatoPesos,
  nombreCategoria,
  obtenerPedidos,
  obtenerProductos
} from "../../lib/api";

const FORMULARIO_INICIAL = {
  nombre: "",
  categoria: "iluminacion",
  precio: "",
  potenciaVieja: "",
  potenciaNueva: "",
  horasDia: "5",
  descripcion: "",
  caracteristicas: ""
};

export default function AdminPagina() {
  const [productos, setProductos] = useState([]);
  const [pedidos, setPedidos] = useState([]);
  const [formulario, setFormulario] = useState(FORMULARIO_INICIAL);
  const [cargando, setCargando] = useState(true);
  const [enviando, setEnviando] = useState(false);
  const [errorCarga, setErrorCarga] = useState("");
  const [errorAccion, setErrorAccion] = useState("");
  const [mensajeExito, setMensajeExito] = useState("");

  async function cargarDatos() {
    setCargando(true);
    setErrorCarga("");
    try {
      const [listaProductos, listaPedidos] = await Promise.all([
        obtenerProductos("todas"),
        obtenerPedidos()
      ]);
      setProductos(listaProductos);
      setPedidos(listaPedidos);
    } catch (err) {
      setErrorCarga(err.message);
    } finally {
      setCargando(false);
    }
  }

  useEffect(() => {
    cargarDatos();
  }, []);

  function actualizarCampo(evento) {
    const { name, value } = evento.target;
    setFormulario((actual) => ({ ...actual, [name]: value }));
  }

  async function manejarCrear(evento) {
    evento.preventDefault();
    setEnviando(true);
    setErrorAccion("");
    setMensajeExito("");

    try {
      const nuevo = await crearProducto({
        nombre: formulario.nombre,
        categoria: formulario.categoria,
        precio: Number(formulario.precio),
        potenciaVieja: Number(formulario.potenciaVieja),
        potenciaNueva: Number(formulario.potenciaNueva),
        horasDia: Number(formulario.horasDia),
        descripcion: formulario.descripcion,
        caracteristicas: formulario.caracteristicas
          .split(",")
          .map((item) => item.trim())
          .filter(Boolean)
      });

      setProductos((actual) => [...actual, nuevo]);
      setFormulario(FORMULARIO_INICIAL);
      setMensajeExito(`Producto "${nuevo.nombre}" creado con éxito (id ${nuevo.id}).`);
    } catch (err) {
      setErrorAccion(err.message);
    } finally {
      setEnviando(false);
    }
  }

  async function manejarEliminar(id, nombre) {
    setErrorAccion("");
    setMensajeExito("");
    try {
      await eliminarProducto(id);
      setProductos((actual) => actual.filter((item) => item.id !== id));
      setMensajeExito(`Producto "${nombre}" eliminado de la base de datos.`);
    } catch (err) {
      setErrorAccion(err.message);
    }
  }

  return (
    <>
      <Encabezado
        titulo="Administración | MaBeth Energy"
        subtitulo="Crea, consulta y elimina productos directamente en SQLite mediante la API."
      />
      <main>
        {errorCarga && (
          <div className="alerta-error" role="alert">
            <p style={{ margin: "0 0 8px" }}>{errorCarga}</p>
            <button type="button" className="btn-secundario" onClick={cargarDatos}>
              Reintentar conexión
            </button>
          </div>
        )}

        <section className="panel">
          <h2>Agregar nuevo producto</h2>

          {errorAccion && <div className="alerta-error">{errorAccion}</div>}
          {mensajeExito && <div className="alerta-exito">{mensajeExito}</div>}

          <form onSubmit={manejarCrear} className="formulario-grid">
            <div className="campo-grupo">
              <label htmlFor="nombre">Nombre:</label>
              <input
                id="nombre"
                name="nombre"
                type="text"
                className="campo-control"
                placeholder="Ej.: Bombillo LED 15 W"
                value={formulario.nombre}
                onChange={actualizarCampo}
                required
              />
            </div>

            <div className="campo-grupo">
              <label htmlFor="categoria">Categoría:</label>
              <select
                id="categoria"
                name="categoria"
                className="campo-control"
                value={formulario.categoria}
                onChange={actualizarCampo}
              >
                <option value="iluminacion">Iluminación</option>
                <option value="cocina">Cocina</option>
                <option value="refrigeracion">Refrigeración</option>
                <option value="oficina">Oficina</option>
              </select>
            </div>

            <div className="campo-grupo">
              <label htmlFor="precio">Precio (COP):</label>
              <input
                id="precio"
                name="precio"
                type="number"
                min="1"
                className="campo-control"
                placeholder="Ej.: 18000"
                value={formulario.precio}
                onChange={actualizarCampo}
                required
              />
            </div>

            <div className="campo-grupo">
              <label htmlFor="horasDia">Horas de uso al día:</label>
              <input
                id="horasDia"
                name="horasDia"
                type="number"
                step="0.5"
                min="0.5"
                max="24"
                className="campo-control"
                value={formulario.horasDia}
                onChange={actualizarCampo}
                required
              />
            </div>

            <div className="campo-grupo">
              <label htmlFor="potenciaVieja">Potencia equipo anterior (W):</label>
              <input
                id="potenciaVieja"
                name="potenciaVieja"
                type="number"
                min="0"
                className="campo-control"
                placeholder="Ej.: 100"
                value={formulario.potenciaVieja}
                onChange={actualizarCampo}
                required
              />
            </div>

            <div className="campo-grupo">
              <label htmlFor="potenciaNueva">Potencia equipo eficiente (W):</label>
              <input
                id="potenciaNueva"
                name="potenciaNueva"
                type="number"
                min="0"
                className="campo-control"
                placeholder="Ej.: 15"
                value={formulario.potenciaNueva}
                onChange={actualizarCampo}
                required
              />
            </div>

            <div className="campo-grupo campo-completo">
              <label htmlFor="descripcion">Descripción:</label>
              <textarea
                id="descripcion"
                name="descripcion"
                rows="3"
                className="campo-control"
                placeholder="Describe el beneficio energético del producto..."
                value={formulario.descripcion}
                onChange={actualizarCampo}
                required
              />
            </div>

            <div className="campo-grupo campo-completo">
              <label htmlFor="caracteristicas">
                Características (separadas por coma):
              </label>
              <input
                id="caracteristicas"
                name="caracteristicas"
                type="text"
                className="campo-control"
                placeholder="Ej.: Luz cálida, 15.000 horas, Bajo consumo"
                value={formulario.caracteristicas}
                onChange={actualizarCampo}
              />
            </div>

            <div className="campo-completo">
              <button type="submit" className="btn-principal" disabled={enviando}>
                {enviando ? "Guardando..." : "Crear producto"}
              </button>
            </div>
          </form>
        </section>

        <section className="panel">
          <h2>Productos registrados ({productos.length})</h2>
          {cargando ? (
            <p>Cargando inventario...</p>
          ) : (
            <div className="tabla-contenedor">
              <table className="tabla">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Producto</th>
                    <th>Categoría</th>
                    <th>Precio</th>
                    <th>Ahorro/mes</th>
                    <th>Acción</th>
                  </tr>
                </thead>
                <tbody>
                  {productos.map((producto) => (
                    <tr key={producto.id}>
                      <td>{producto.id}</td>
                      <td>{producto.nombre}</td>
                      <td>{nombreCategoria(producto.categoria)}</td>
                      <td>{formatoPesos(producto.precio)}</td>
                      <td>
                        {Number(producto.ahorroKwhMes).toFixed(1)} kWh ·{" "}
                        {formatoPesos(producto.ahorroPesosMes)}
                      </td>
                      <td>
                        <button
                          type="button"
                          className="btn-peligro"
                          onClick={() => manejarEliminar(producto.id, producto.nombre)}
                        >
                          Eliminar
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <section className="panel">
          <h2>Pedidos confirmados ({pedidos.length})</h2>
          {cargando ? (
            <p>Cargando pedidos...</p>
          ) : pedidos.length === 0 ? (
            <p>Aún no se han registrado pedidos desde el catálogo.</p>
          ) : (
            <div className="tabla-contenedor">
              <table className="tabla">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Cliente</th>
                    <th>Fecha</th>
                    <th>Productos</th>
                    <th>Total</th>
                  </tr>
                </thead>
                <tbody>
                  {pedidos.map((pedido) => (
                    <tr key={pedido.id}>
                      <td>{pedido.id}</td>
                      <td>{pedido.cliente}</td>
                      <td>{new Date(pedido.fecha).toLocaleString("es-CO")}</td>
                      <td>
                        {pedido.items
                          .map((item) => `${item.nombre} (x${item.cantidad})`)
                          .join(", ")}
                      </td>
                      <td>{formatoPesos(pedido.total)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </main>
      <PiePagina />
    </>
  );
}
