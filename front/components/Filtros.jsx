"use client";

const CATEGORIAS = [
  { id: "todas", nombre: "Todas" },
  { id: "iluminacion", nombre: "Iluminación" },
  { id: "cocina", nombre: "Cocina" },
  { id: "refrigeracion", nombre: "Refrigeración" },
  { id: "oficina", nombre: "Oficina" }
];

export default function Filtros({
  categoriaActual,
  alCambiarCategoria,
  busqueda,
  alCambiarBusqueda
}) {
  return (
    <div>
      <div className="filtros" role="group" aria-label="Filtrar por categoría">
        {CATEGORIAS.map(({ id, nombre }) => (
          <button
            key={id}
            type="button"
            className={`filtro ${categoriaActual === id ? "activo" : ""}`}
            onClick={() => alCambiarCategoria(id)}
          >
            {nombre}
          </button>
        ))}
      </div>

      <div className="campo-grupo">
        <label htmlFor="buscador">Buscar producto:</label>
        <input
          id="buscador"
          type="text"
          className="campo-control"
          placeholder="Ej.: bombillo, nevera, inverter..."
          value={busqueda}
          onChange={(evento) => alCambiarBusqueda(evento.target.value)}
        />
      </div>
    </div>
  );
}
