// src/controllers/totales.controller.js

import { calcularPreciosActivosEInactivos } from "../services/totals.service.js";

export const getTotales = (req, res) => {
  try {
    const datos = calcularPreciosActivosEInactivos();
    res.status(200).json({
      mensaje: "Totales de precios",
      datos
    });
  } catch (error) {
    res.status(500).json({ mensaje: "Error interno", detalle: error.message });
  }
};
