// src/controllers/convertir.controller.js

import { convertirPrecios, calcularValorInventarioEnCOP } from "../services/conversion.service.js";

export const getConversion = (req, res) => {
  try {
    const productosConvertidos = convertirPrecios();
    const totalInventarioCOP = calcularValorInventarioEnCOP();
    res.status(200).json({
      mensaje: "Conversión de precios USD a COP",
      tasa: 4250,
      totalInventarioCOP,
      productos: productosConvertidos
    });
  } catch (error) {
    res.status(500).json({ mensaje: "Error interno", detalle: error.message });
  }
};
