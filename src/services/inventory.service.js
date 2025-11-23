// src/services/inventory.service.js

import productos from "../data/productos.data.js";
export const sumarInventario = () => {
  return productos.reduce((acc, p) => acc + (p.inventario?.total || 0), 0);
};
