import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { DatabaseSync } from "node:sqlite";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const RUTA_DATOS = path.resolve(__dirname, "../../datos");
const RUTA_BD = path.join(RUTA_DATOS, "tienda.db");

fs.mkdirSync(RUTA_DATOS, { recursive: true });

const bd = new DatabaseSync(RUTA_BD);
bd.exec("PRAGMA foreign_keys = ON;");

export function asegurarEsquema() {
  bd.exec(`
    CREATE TABLE IF NOT EXISTS productos (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nombre TEXT NOT NULL,
      categoria TEXT NOT NULL,
      precio REAL NOT NULL,
      potencia_vieja REAL NOT NULL DEFAULT 0,
      potencia_nueva REAL NOT NULL DEFAULT 0,
      horas_dia REAL NOT NULL DEFAULT 1,
      descripcion TEXT NOT NULL DEFAULT '',
      caracteristicas TEXT NOT NULL DEFAULT '[]'
    );

    CREATE TABLE IF NOT EXISTS pedidos (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      cliente TEXT NOT NULL,
      fecha TEXT NOT NULL,
      total REAL NOT NULL,
      ahorro_kwh_mes REAL NOT NULL DEFAULT 0,
      ahorro_pesos_mes REAL NOT NULL DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS pedido_items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      pedido_id INTEGER NOT NULL,
      producto_id INTEGER NOT NULL,
      nombre_producto TEXT NOT NULL,
      cantidad INTEGER NOT NULL,
      precio_unitario REAL NOT NULL,
      subtotal REAL NOT NULL,
      FOREIGN KEY (pedido_id) REFERENCES pedidos(id) ON DELETE CASCADE
    );
  `);
}

asegurarEsquema();

export { RUTA_BD };
export default bd;
