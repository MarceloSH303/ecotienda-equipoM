import { Router } from "express";
import {
  listarProductos,
  obtenerProducto,
  crearProducto,
  actualizarProducto,
  eliminarProducto
} from "../servicios/productosServicio.js";

const router = Router();

router.get("/", (req, res, next) => {
  try {
    const productos = listarProductos(req.query.categoria);
    res.status(200).json(productos);
  } catch (error) {
    next(error);
  }
});

router.get("/:id", (req, res, next) => {
  try {
    const producto = obtenerProducto(req.params.id);
    res.status(200).json(producto);
  } catch (error) {
    next(error);
  }
});

router.post("/", (req, res, next) => {
  try {
    const nuevo = crearProducto(req.body);
    res.status(201).json(nuevo);
  } catch (error) {
    next(error);
  }
});

router.put("/:id", (req, res, next) => {
  try {
    const actualizado = actualizarProducto(req.params.id, req.body);
    res.status(200).json(actualizado);
  } catch (error) {
    next(error);
  }
});

router.delete("/:id", (req, res, next) => {
  try {
    const resultado = eliminarProducto(req.params.id);
    res.status(200).json(resultado);
  } catch (error) {
    next(error);
  }
});

export default router;
