"use client";

import { formatoPesos, nombreCategoria } from "../lib/api";

export default function TarjetaProducto({ producto, alAgregar }) {
  const {
    nombre,
    categoria,
    descripcion,
    caracteristicas = [],
    precio,
    ahorroKwhMes = 0,
    ahorroPesosMes = 0
  } = producto;

  return (
    <article className="tarjeta">
      <div>
        <span className="categoria">{nombreCategoria(categoria)}</span>
        <h3>{nombre}</h3>
        <p>{descripcion}</p>
        {caracteristicas.length > 0 && (
          <ul>
            {caracteristicas.map((item, indice) => (
              <li key={indice}>{item}</li>
            ))}
          </ul>
        )}
      </div>

      <div>
        <p className="precio">{formatoPesos(precio)}</p>
        <p className="ahorro-texto">
          Ahorra {Number(ahorroKwhMes).toFixed(1)} kWh al mes (
          {formatoPesos(ahorroPesosMes)})
        </p>
        <button
          type="button"
          className="btn-principal"
          onClick={() => alAgregar(producto)}
        >
          Agregar al carrito
        </button>
      </div>
    </article>
  );
}
