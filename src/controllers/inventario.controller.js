// src/controllers/inventario.controller.js

import { sumarInventario } from "../services/inventory.service.js";

export const getInventarioTotal = (req, res) => {
  try {
    const total = sumarInventario();
    res.status(200).json({
      mensaje: "Inventario total acumulado",
      total
    });
  } catch (error) {
    res.status(500).json({ mensaje: "Error interno", detalle: error.message });
  }
};
