import Link from "next/link";
import Encabezado from "../components/Encabezado";
import PiePagina from "../components/PiePagina";

export default function InicioPagina() {
  return (
    <>
      <Encabezado
        titulo="MaBeth Energy"
        subtitulo="Tu casa gasta menos, tu bolsillo respira."
      />
      <main>
        <section id="intro">
          <h2>¿Por qué importa ahorrar energía?</h2>
          <p>
            En 2026 llegó un <strong>El Niño fuerte</strong>: llueve menos y la
            energía se encarece. El precio de bolsa pasó de{" "}
            <strong>212 COP/kWh</strong> en enero a{" "}
            <strong>942 COP/kWh</strong> en agosto.
          </p>
          <p>
            En mi casa, la factura de septiembre fue de <strong>49 kWh</strong>{" "}
            a <strong>960 COP/kWh</strong>. Cambiar equipos viejos por
            eficientes baja ese gasto cada mes.
          </p>
          <div className="acciones-fila">
            <Link href="/catalogo" className="btn-principal">
              Explorar catálogo eficiente
            </Link>
            <Link href="/admin" className="btn-secundario">
              Administrar productos
            </Link>
          </div>
        </section>

        <section>
          <h2>Lo que ganas con un equipo eficiente</h2>
          <div className="tarjetas">
            <article className="tarjeta">
              <h3>Pagas menos</h3>
              <p>
                Un bombillo LED de 9 W alumbra como uno de 60 W y gasta 85 %
                menos.
              </p>
            </article>
            <article className="tarjeta">
              <h3>Recuperas la inversión</h3>
              <p>Con lo que ahorras, el equipo se va pagando solo.</p>
            </article>
            <article className="tarjeta">
              <h3>Cuidas los embalses</h3>
              <p>
                Menos demanda en horas pico, menos plantas térmicas encendidas.
              </p>
            </article>
          </div>
        </section>
      </main>
      <PiePagina />
    </>
  );
}
