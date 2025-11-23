// src/services/deliveries.service.js

import productos from "../data/productos.data.js";

export const obtenerEntregasDesde2020 = () => {
  const resultado = [];

  productos.forEach(producto => {
    const entregas = producto.proveedor?.entregas;
    if (!Array.isArray(entregas)) return;

    entregas.forEach(entrega => {
      let anio = NaN;
      if (typeof entrega.fecha === "string") {
        const sub = entrega.fecha.substring(0,4);
        anio = Number(sub);
      }
      if (!Number.isNaN(anio) && anio >= 2020) {
        resultado.push({
          productoId: producto.id,
          productoNombre: producto.nombre,
          fecha: entrega.fecha,
          año: anio,
          cantidad: entrega.cantidad
        });
      }
    });
  });

  return resultado;
};
