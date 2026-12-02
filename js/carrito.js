import { obtenerCarrito } from "./storage.js";
import { eliminarProducto, vaciarCarrito } from "./funcionesCarrito.js";
import { actualizarContador } from "./ui.js";

function renderizarCarrito() {
  const carrito = obtenerCarrito();
  actualizarContador(carrito);

  const contenedor = document.getElementById("cart-container");
  const acciones = document.getElementById("acciones-carrito");

  contenedor.innerHTML = "";
  acciones.innerHTML = "";

  if (!carrito.length) {
    const mensaje = document.createElement("p");
    mensaje.classList.add("mensaje-carrito-vacio");
    mensaje.textContent = "Agrega productos, el carrito esta vacio";

    contenedor.appendChild(mensaje);

    return;
  }

  carrito.forEach(function (producto, id) {
    const card = document.createElement("article");
    card.classList.add("card");

    const img = document.createElement("img");
    img.src = `../${producto.imagen}`;
    img.alt = producto.nombre;

    const titulo = document.createElement("h3");
    titulo.textContent = producto.nombre;

    const precio = document.createElement("p");
    precio.textContent = producto.precio;

    const btnEliminar = document.createElement("button");
    btnEliminar.classList.add(
      "btn",
      "btn-eliminar-carrito",
      "bg-secondary",
      "text-dark",
    );
    btnEliminar.textContent = "Eliminar producto";

    btnEliminar.addEventListener("click", function () {
      eliminarProducto(id);
      renderizarCarrito();
    });

    card.appendChild(img);
    card.appendChild(titulo);
    card.appendChild(precio);
    card.appendChild(btnEliminar);

    contenedor.appendChild(card);
  });

  const btnVaciar = document.createElement("button");
  btnVaciar.classList.add("btn", "btn-vaciar-carrito");
  btnVaciar.textContent = "Vaciar carrito";

  btnVaciar.addEventListener("click", function () {
    vaciarCarrito();
    renderizarCarrito();
  });
  acciones.appendChild(btnVaciar);
}

document.addEventListener("DOMContentLoaded", function () {
  renderizarCarrito();
});
