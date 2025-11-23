// src/services/totals.service.js

import productos from "../data/productos.data.js";

export const calcularPreciosActivosEInactivos = () => {
  const activos = productos.filter(p => p.activo === true);

  const inactivos = productos.filter(p => !p.activo);

  const sumaActivos = activos.reduce((acc, item) => acc + (Number(item.precio) || 0), 0);
  const sumaInactivos = inactivos.reduce((acc, item) => acc + (Number(item.precio) || 0), 0);

  return {
    sumaActivos,
    sumaInactivos,
    cantidadActivos: activos.length,
    cantidadInactivos: inactivos.length
  };
};
