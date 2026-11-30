import Encabezado from "../../components/Encabezado";
import PiePagina from "../../components/PiePagina";

export default function NosotrosPagina() {
  return (
    <>
      <Encabezado
        titulo="MaBeth Energy"
        subtitulo="Tu casa gasta menos, tu bolsillo respira."
      />
      <main>
        <section>
          <h2>Quiénes somos</h2>
          <p>
            MaBeth Energy nació de nuestro proyecto de energía en casa: queríamos
            saber cuánto gastan los equipos del hogar y cuánto se puede ahorrar al
            reemplazarlos por opciones más eficientes.
          </p>
          <article className="tarjeta">
            <h3>Marcelo Suárez Higuita</h3>
            <p>
              <strong>Rol:</strong> desarrollador web. Base del diseño, estilos y
              migración a arquitectura con API Express, SQLite y Next.js.
            </p>
          </article>
          <article className="tarjeta">
            <h3>Joel De Arco</h3>
            <p>
              <strong>Rol:</strong> desarrollador backend. Implementación de la API
              REST en tres capas con Express, base de datos SQLite y pruebas HTTP.
            </p>
          </article>
        </section>
      </main>
      <PiePagina />
    </>
  );
}