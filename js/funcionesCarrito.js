import {
  guardarCarrito,
  obtenerCarrito,
  vaciarCarritoStorage,
} from "./storage.js";

import { actualizarContador, mostrarMensaje } from "./ui.js";

export function agregarAlCarrito(producto) {
  const carrito = obtenerCarrito();
  carrito.push(producto);

  guardarCarrito(carrito);

  actualizarContador(carrito);

  mostrarMensaje("Producto agregado!!!");
}

export function eliminarProducto(id) {
  const carrito = obtenerCarrito();
  carrito.splice(id, 1);

  guardarCarrito(carrito);

  actualizarContador(carrito);
  mostrarMensaje("Producto eliminado!!!");
}

export function vaciarCarrito() {
  vaciarCarritoStorage();

  actualizarContador([]);

  mostrarMensaje("Carrito vaciado!!!");
}
