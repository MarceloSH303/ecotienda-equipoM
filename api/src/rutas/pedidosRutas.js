import { Router } from "express";
import { listarPedidos, crearPedido } from "../servicios/pedidosServicio.js";

const router = Router();

router.get("/", (req, res, next) => {
  try {
    const pedidos = listarPedidos();
    res.status(200).json(pedidos);
  } catch (error) {
    next(error);
  }
});

router.post("/", (req, res, next) => {
  try {
    const pedido = crearPedido(req.body);
    res.status(201).json(pedido);
  } catch (error) {
    next(error);
  }
});

export default router;
