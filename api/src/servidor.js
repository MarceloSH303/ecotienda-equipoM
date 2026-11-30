import express from "express";
import cors from "cors";
import productosRutas from "./rutas/productosRutas.js";
import pedidosRutas from "./rutas/pedidosRutas.js";
import { ErrorHttp } from "./servicios/productosServicio.js";

const PUERTO = process.env.PORT || 3001;
const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.status(200).json({
    mensaje: "API de MaBeth Energy funcionando",
    rutas: {
      productos: "/api/productos",
      pedidos: "/api/pedidos"
    }
  });
});

app.use("/api/productos", productosRutas);
app.use("/api/pedidos", pedidosRutas);

app.use((req, res) => {
  res.status(404).json({ error: `Ruta no encontrada: ${req.method} ${req.originalUrl}` });
});

app.use((error, req, res, _next) => {
  if (error instanceof SyntaxError && error.status === 400 && "body" in error) {
    return res.status(400).json({ error: "El cuerpo de la petición no es un JSON válido." });
  }

  if (error instanceof ErrorHttp) {
    return res.status(error.status).json({ error: error.message });
  }

  console.error("Error inesperado en la API:", error);
  return res.status(500).json({ error: "Error interno del servidor." });
});

app.listen(PUERTO, (error) => {
  if (error) {
    console.error(
      `❌ No se pudo prender la API: el puerto ${PUERTO} está ocupado (${error.code})`
    );
    return;
  }
  console.log(`API de MaBeth Energy escuchando en http://localhost:${PUERTO}`);
});
