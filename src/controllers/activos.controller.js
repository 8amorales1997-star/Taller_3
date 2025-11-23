// src/controllers/activos.controller.js

import { obtenerActivos } from "../services/activos.service.js";
export const getActivos = (req, res) => {
  try {
    const productosActivos = obtenerActivos();
    res.status(200).json({
      mensaje: "Productos activos",
      cantidad: productosActivos.length,
      productos: productosActivos
    });
  } catch (error) {
    res.status(500).json({ mensaje: "Error interno", detalle: error.message });
  }
};
