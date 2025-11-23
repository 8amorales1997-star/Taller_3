// src/services/conversion.service.js

import productos from "../data/productos.data.js";

const TASA_USD_A_COP = 4250;

export const convertirPrecios = () => {
  return productos.map(p => {
    const precioUSD = Number(p.precio) || 0;
    return {
      id: p.id,
      nombre: p.nombre,
      precioUSD,
      precioCOP: precioUSD * TASA_USD_A_COP
    };
  });
};

export const calcularValorInventarioEnCOP = () => {
  return productos.reduce((acc, p) => {
    const precioUSD = Number(p.precio) || 0;
    const totalItems = p.inventario?.total || 0;
    return acc + (precioUSD * totalItems * TASA_USD_A_COP);
  }, 0);
};
