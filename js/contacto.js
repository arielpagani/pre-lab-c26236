import { obtenerCarrito } from "./storage.js";
import { actualizarContador } from "./ui.js";

document.addEventListener("DOMContentLoaded", function () {
  const carrito = obtenerCarrito();
  actualizarContador(carrito);
});
