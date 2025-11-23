// src/services/activos.service.js
// Servicio para filtrar y entregar productos activos.
// Aplica abstracción: la capa controller no necesita conocer la lógica interna.

import productosRaw from "../data/productos.data.js";
import Producto from "../models/Producto.js";
export const obtenerActivos = () => {
  // mapeo a modelos
  const modelos = productosRaw.map(p => new Producto(p));

  // filtrar usando el método del modelo (encapsulamiento)
  const activos = modelos.filter(m => m.esActivo());

  // devolver objetos planos para el controlador (abstracción: cómo se hizo queda en el service)
  return activos.map(a => a.toJSON());
};
