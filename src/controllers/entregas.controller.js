// src/controllers/entregas.controller.js

import { obtenerEntregasDesde2020 } from "../services/deliveries.service.js";

export const getEntregas2020 = (req, res) => {
  try {
    const entregas = obtenerEntregasDesde2020();
    res.status(200).json({
      mensaje: "Entregas desde 2020",
      total: entregas.length,
      entregas
    });
  } catch (error) {
    res.status(500).json({ mensaje: "Error interno", detalle: error.message });
  }
};
