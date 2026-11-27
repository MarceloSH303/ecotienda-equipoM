"use client";

import { useState } from "react";
import { formatoPesos } from "../lib/api";

export default function Carrito({
  items,
  alQuitar,
  alVaciar,
  alConfirmarPedido,
  enviandoPedido,
  mensajePedido,
  errorPedido
}) {
  const [cliente, setCliente] = useState("");

  const total = items.reduce(
    (acum, item) => acum + item.producto.precio * item.cantidad,
    0
  );
  const ahorroKwh = items.reduce(
    (acum, item) => acum + (item.producto.ahorroKwhMes || 0) * item.cantidad,
    0
  );
  const ahorroPesos = items.reduce(
    (acum, item) => acum + (item.producto.ahorroPesosMes || 0) * item.cantidad,
    0
  );
  const mesesRetorno =
    ahorroPesos > 0 ? `${Math.ceil(total / ahorroPesos)} meses` : "-";

  async function manejarSubmit(evento) {
    evento.preventDefault();
    const exito = await alConfirmarPedido(cliente);
    if (exito) {
      setCliente("");
    }
  }

  return (
    <section id="carrito">
      <h2>Carrito</h2>

      {items.length === 0 ? (
        <ul className="lista-carrito">
          <li>El carrito está vacío.</li>
        </ul>
      ) : (
        <ul className="lista-carrito">
          {items.map(({ producto, cantidad }) => (
            <li key={producto.id}>
              <span>
                {producto.nombre} x{cantidad} ·{" "}
                {formatoPesos(producto.precio * cantidad)}
              </span>
              <button
                type="button"
                className="btn-peligro"
                onClick={() => alQuitar(producto.id)}
              >
                Quitar
              </button>
            </li>
          ))}
        </ul>
      )}

      <p>
        Total: <strong>{formatoPesos(total)}</strong>
      </p>
      <p>
        Ahorro al mes:{" "}
        <strong>
          {ahorroKwh.toFixed(1)} kWh · {formatoPesos(ahorroPesos)}
        </strong>
      </p>
      <p>
        La compra se paga sola en: <strong>{mesesRetorno}</strong>
      </p>

      {errorPedido && <div className="alerta-error">{errorPedido}</div>}
      {mensajePedido && <div className="alerta-exito">{mensajePedido}</div>}

      <form onSubmit={manejarSubmit}>
        <div className="campo-grupo">
          <label htmlFor="cliente-pedido">Nombre del cliente:</label>
          <input
            id="cliente-pedido"
            type="text"
            className="campo-control"
            placeholder="Ej.: Marcelo Suárez"
            value={cliente}
            onChange={(evento) => setCliente(evento.target.value)}
            required
          />
        </div>

        <div className="acciones-fila">
          <button
            type="submit"
            className="btn-principal"
            disabled={items.length === 0 || enviandoPedido}
          >
            {enviandoPedido ? "Enviando pedido..." : "Confirmar pedido"}
          </button>
          <button
            type="button"
            className="btn-secundario"
            onClick={alVaciar}
            disabled={items.length === 0 || enviandoPedido}
          >
            Vaciar carrito
          </button>
        </div>
      </form>
    </section>
  );
}
