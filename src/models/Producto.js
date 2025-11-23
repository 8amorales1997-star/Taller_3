// src/models/Producto.js

export default class Producto {
  #id;
  #nombre;
  #precio;
  #activo;
  #categoria;
  #proveedor;
  #inventario;

  constructor({ id, nombre, precio, activo = false, categoria, proveedor, inventario }) {
    this.#id = id;
    this.#nombre = nombre;
    this.#precio = Number(precio) || 0;
    this.#activo = Boolean(activo);
    this.#categoria = categoria || {};
    this.#proveedor = proveedor || {};
    this.#inventario = inventario || { total: 0 };
  }

  get id() { return this.#id; }
  get nombre() { return this.#nombre; }
  get precio() { return this.#precio; }
  get activo() { return this.#activo; }
  get categoria() { return this.#categoria; }
  get proveedor() { return this.#proveedor; }
  get inventario() { return this.#inventario; }

  toJSON() {
    return {
      id: this.#id,
      nombre: this.#nombre,
      precio: this.#precio,
      activo: this.#activo,
      categoria: this.#categoria,
      proveedor: this.#proveedor,
      inventario: this.#inventario
    };
  }

  esActivo() {
    return this.#activo === true;
  }
}
