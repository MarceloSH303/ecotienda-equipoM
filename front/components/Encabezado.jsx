"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const ENLACES = [
  { href: "/", etiqueta: "Inicio" },
  { href: "/catalogo", etiqueta: "Catálogo" },
  { href: "/admin", etiqueta: "Administración" },
  { href: "/nosotros", etiqueta: "Nosotros" },
  { href: "/contacto", etiqueta: "Contacto" }
];

export default function Encabezado({
  titulo = "MaBeth Energy",
  subtitulo = "Tu casa gasta menos, tu bolsillo respira."
}) {
  const rutaActual = usePathname();

  return (
    <header>
      <h1>{titulo}</h1>
      {subtitulo && <p>{subtitulo}</p>}
      <nav aria-label="Navegación principal">
        {ENLACES.map(({ href, etiqueta }) => {
          const activo =
            href === "/" ? rutaActual === "/" : rutaActual?.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              className={activo ? "activo" : undefined}
            >
              {etiqueta}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
