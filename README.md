# MaBeth Energy — EcoTienda con API y React (EA3)

Aplicación web de eficiencia energética (**Ingeniería Web I · IU Digital de Antioquia**) organizada en un repositorio con dos bloques independientes:

- `api/`: Backend monolítico por capas (**rutas**, **servicios** y **repositorios**) con **Node.js**, **Express** y **SQLite** (`node:sqlite`).
- `front/`: Frontend construido con **React** y **Next.js** (versión exacta `16.4.6`) configurado con exportación estática (`output: "export"`).

## Requisitos previos

- **Node.js 22.13 o superior** (incluye `node:sqlite` de forma nativa).
- **npm** y **Git**.

## 1. Instalar y ejecutar el backend (`api/`)

```bash
cd api
npm install
npm run crear-bd
npm run dev
```

- `npm run crear-bd` genera el archivo `api/datos/tienda.db`, crea las tablas `productos`, `pedidos` y `pedido_items`, y carga los 8 productos iniciales de MaBeth Energy en 4 categorías (`iluminacion`, `cocina`, `refrigeracion`, `oficina`).
- La API queda escuchando en `http://localhost:3001`.
- Puedes probar todos los endpoints y casos de error (`400` y `404`) con `api/pruebas.http` (extensión REST Client en VS Code).

### Endpoints disponibles

| Método | Ruta | Descripción | Códigos |
|---|---|---|---|
| `GET` | `/api/productos` | Lista los productos (filtro opcional `?categoria=`) | `200`, `400` |
| `GET` | `/api/productos/:id` | Obtiene un producto por id | `200`, `400`, `404` |
| `POST` | `/api/productos` | Crea un producto validado | `201`, `400` |
| `PUT` | `/api/productos/:id` | Actualiza un producto existente | `200`, `400`, `404` |
| `DELETE` | `/api/productos/:id` | Elimina un producto | `200`, `400`, `404` |
| `POST` | `/api/pedidos` | Registra un pedido calculando el total en servidor | `201`, `400`, `404` |
| `GET` | `/api/pedidos` | Lista los pedidos registrados | `200` |

## 2. Instalar y ejecutar el frontend (`front/`)

En otra terminal (dejando la API encendida):

```bash
cd front
npm install
npm run dev
```

- Abre `http://localhost:3000` en el navegador.
- Para generar la exportación estática (`front/out/`):

```bash
cd front
npm run build
```

> Si la API está en otra URL distinta a `http://localhost:3001`, define la variable de entorno `NEXT_PUBLIC_API_URL`.

## 3. Seguridad de dependencias (`npm audit`)

- En `front/package.json` se fijó la versión exacta `"next": "16.4.6"` (sin `^`), posterior a la versión `16.4.3` recomendada y con los parches de seguridad frente a las vulnerabilidades críticas publicadas en octubre de 2026.
- No se utilizan Server Actions ni `use cache`, ya que el proyecto usa exportación estática (`output: "export"`).
- Se ejecutó `npm audit` en `api/` y `front/` verificando **0 vulnerabilidades críticas o altas**.
