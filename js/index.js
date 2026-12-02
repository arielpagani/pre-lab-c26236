import { agregarAlCarrito } from "./funcionesCarrito.js";
import { obtenerCarrito } from "./storage.js";
import { actualizarContador } from "./ui.js";

function renderizarProductos() {
  const contenedorProductos = document.getElementById("card-container");

  fetch("./data/productos.json")
    .then(function (response) {
      return response.json();
    })
    .then(function (data) {
      data.forEach(function (producto) {
        const card = document.createElement("article");
        card.classList.add("card", "text-dark");

        const img = document.createElement("img");
        img.src = `./${producto.imagen}`;
        img.alt = producto.nombre;

        const titulo = document.createElement("h3");
        titulo.textContent = producto.nombre;

        const precio = document.createElement("p");
        precio.textContent = producto.precio;

        const boton = document.createElement("button");
        boton.classList.add("btn", "bg-secondary", "text-dark");
        boton.textContent = "Agregar al carrito";

        boton.addEventListener("click", function () {
          agregarAlCarrito(producto);
        });

        card.appendChild(img);
        card.appendChild(titulo);
        card.appendChild(precio);
        card.appendChild(boton);

        contenedorProductos.appendChild(card);
      });
    })
    .catch(function () {
      console.log("Hubo un error");
    });
}

document.addEventListener("DOMContentLoaded", function () {
  const carrito = obtenerCarrito();
  actualizarContador(carrito);
  renderizarProductos();
});
