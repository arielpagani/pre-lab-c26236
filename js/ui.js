export function actualizarContador(carrito) {
  const contador = document.getElementById("contador-carrito");
  contador.textContent = carrito.length;
}

export function mostrarMensaje(texto) {
  alert(texto);
}
