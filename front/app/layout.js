import "./globals.css";

export const metadata = {
  title: "MaBeth Energy | EcoTienda de Eficiencia Energética",
  description:
    "Tu casa gasta menos, tu bolsillo respira. Catálogo de productos eficientes con Express, SQLite y Next.js."
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700&display=swap"
        />
      </head>
      <body>
        <div className="contenedor">{children}</div>
      </body>
    </html>
  );
}
