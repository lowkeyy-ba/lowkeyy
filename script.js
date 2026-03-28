let carrito = [];

function agregarAlCarrito(nombre, precio) {
  carrito.push({nombre, precio});
  localStorage.setItem("carrito", JSON.stringify(carrito));
  alert("Producto agregado");
}