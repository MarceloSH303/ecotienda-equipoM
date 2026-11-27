"use client";

import { useState } from "react";
import Encabezado from "../../components/Encabezado";
import PiePagina from "../../components/PiePagina";

export default function ContactoPagina() {
  const [enviado, setEnviado] = useState(false);

  function manejarSubmit(evento) {
    evento.preventDefault();
    setEnviado(true);
    evento.target.reset();
  }

  return (
    <>
      <Encabezado
        titulo="Contacto | MaBeth Energy"
        subtitulo="Asesoría en ahorro energético para tu hogar."
      />
      <main>
        <section className="panel">
          <h2>Escríbenos</h2>
          {enviado && (
            <div className="alerta-exito">
              ¡Gracias por escribirnos! Recibimos tu consulta sobre eficiencia energética.
            </div>
          )}
          <form onSubmit={manejarSubmit}>
            <div className="campo-grupo">
              <label htmlFor="nombre">Nombre:</label>
              <input
                className="campo-control"
                type="text"
                id="nombre"
                name="nombre"
                required
              />
            </div>
            <div className="campo-grupo">
              <label htmlFor="correo">Correo electrónico:</label>
              <input
                className="campo-control"
                type="email"
                id="correo"
                name="correo"
                required
              />
            </div>
            <div className="campo-grupo">
              <label htmlFor="telefono">Teléfono:</label>
              <input
                className="campo-control"
                type="tel"
                id="telefono"
                name="telefono"
              />
            </div>
            <div className="campo-grupo">
              <label htmlFor="interes">Producto de interés:</label>
              <select className="campo-control" id="interes" name="interes">
                <option value="iluminacion">Iluminación</option>
                <option value="cocina">Cocina</option>
                <option value="refrigeracion">Refrigeración</option>
                <option value="oficina">Oficina</option>
              </select>
            </div>
            <div className="campo-grupo">
              <label htmlFor="mensaje">Mensaje:</label>
              <textarea
                className="campo-control"
                id="mensaje"
                name="mensaje"
                rows="4"
                required
              />
            </div>
            <button className="btn-principal" type="submit">
              Enviar
            </button>
          </form>
        </section>
      </main>
      <PiePagina />
    </>
  );
}
