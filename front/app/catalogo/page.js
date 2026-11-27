"use client";

import { useEffect, useState } from "react";
import Encabezado from "../../components/Encabezado";
import Filtros from "../../components/Filtros";
import TarjetaProducto from "../../components/TarjetaProducto";
import Carrito from "../../components/Carrito";
import PiePagina from "../../components/PiePagina";
import { crearPedido, formatoPesos, obtenerProductos } from "../../lib/api";

export default function CatalogoPagina() {
  const [productos, setProductos] = useState([]);
  const [categoriaActual, setCategoriaActual] = useState("todas");
  const [busqueda, setBusqueda] = useState("");
  const [carrito, setCarrito] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");
  const [enviandoPedido, setEnviandoPedido] = useState(false);
  const [mensajePedido, setMensajePedido] = useState("");
  const [errorPedido, setErrorPedido] = useState("");

  async function cargarCatalogo(categoria) {
    setCargando(true);
    setError("");
    try {
      const lista = await obtenerProductos(categoria);
      setProductos(lista);
    } catch (err) {
      setError(err.message);
      setProductos([]);
    } finally {
      setCargando(false);
    }
  }

  useEffect(() => {
    cargarCatalogo(categoriaActual);
  }, [categoriaActual]);

  function agregarAlCarrito(producto) {
    setMensajePedido("");
    setErrorPedido("");
    setCarrito((actual) => {
      const existente = actual.find((item) => item.producto.id === producto.id);
      if (existente) {
        return actual.map((item) =>
          item.producto.id === producto.id
            ? { ...item, cantidad: item.cantidad + 1 }
            : item
        );
      }
      return [...actual, { producto, cantidad: 1 }];
    });
  }

  function quitarDelCarrito(productoId) {
    setCarrito((actual) =>
      actual
        .map((item) =>
          item.producto.id === productoId
            ? { ...item, cantidad: item.cantidad - 1 }
            : item
        )
        .filter((item) => item.cantidad > 0)
    );
  }

  function vaciarCarrito() {
    setCarrito([]);
    setMensajePedido("");
    setErrorPedido("");
  }

  async function confirmarPedido(cliente) {
    setEnviandoPedido(true);
    setErrorPedido("");
    setMensajePedido("");
    try {
      const pedidoCreado = await crearPedido({
        cliente,
        items: carrito.map(({ producto, cantidad }) => ({
          productoId: producto.id,
          cantidad
        }))
      });
      setCarrito([]);
      setMensajePedido(
        `Pedido #${pedidoCreado.id} confirmado para ${pedidoCreado.cliente} por ${formatoPesos(
          pedidoCreado.total
        )}.`
      );
      return true;
    } catch (err) {
      setErrorPedido(err.message);
      return false;
    } finally {
      setEnviandoPedido(false);
    }
  }

  const productosFiltrados = productos.filter((producto) =>
    producto.nombre.toLowerCase().includes(busqueda.trim().toLowerCase())
  );

  return (
    <>
      <Encabezado
        titulo="Catálogo | MaBeth Energy"
        subtitulo="Equipos eficientes conectados en vivo con nuestra API y SQLite."
      />
      <main>
        <section>
          <h2>Catálogo</h2>
          <Filtros
            categoriaActual={categoriaActual}
            alCambiarCategoria={setCategoriaActual}
            busqueda={busqueda}
            alCambiarBusqueda={setBusqueda}
          />

          {error && (
            <div className="alerta-error" role="alert">
              <p style={{ margin: "0 0 8px" }}>{error}</p>
              <button
                type="button"
                className="btn-secundario"
                onClick={() => cargarCatalogo(categoriaActual)}
              >
                Reintentar conexión
              </button>
            </div>
          )}

          {cargando ? (
            <p>Cargando productos desde la API...</p>
          ) : !error && productosFiltrados.length === 0 ? (
            <p>No hay productos con ese filtro.</p>
          ) : (
            <div className="tarjetas">
              {productosFiltrados.map((producto) => (
                <TarjetaProducto
                  key={producto.id}
                  producto={producto}
                  alAgregar={agregarAlCarrito}
                />
              ))}
            </div>
          )}
        </section>

        <Carrito
          items={carrito}
          alQuitar={quitarDelCarrito}
          alVaciar={vaciarCarrito}
          alConfirmarPedido={confirmarPedido}
          enviandoPedido={enviandoPedido}
          mensajePedido={mensajePedido}
          errorPedido={errorPedido}
        />
      </main>
      <PiePagina />
    </>
  );
}
