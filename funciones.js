/* ==========================================================
   Gazanias Lingerie - funciones.js
   Edita las listas de abajo para agregar prendas, fotos y enlaces.
   ========================================================== */

// ---------- 0. DATOS DE LA TIENDA ----------
const numeroWhatsApp = "51935439193";            // +51 935 439 193
const direccionTikTok = "https://www.tiktok.com/@gazaniaslingerie.pe";
const direccionInstagram = "https://www.instagram.com/gazaniaslingerie.pe/";

// ---------- 1. PRENDAS (fotos en la carpeta img/productos/) ----------
// Para agregar una prenda: guarda su foto en img/productos/ y añade un bloque aquí.
// "id" debe ser único y sin espacios. Si la foto no existe, se muestra un recuadro rosado.
const listaProductos = [
  { id: "babydoll-negro",  nombre: "Babydoll negro de encaje",  talla: "M", precio: 40, imagen: "img/productos/babydoll-negro.jpg" },
  { id: "conjunto-rojo",   nombre: "Conjunto rojo vino de encaje", talla: "M", precio: 38, imagen: "img/productos/conjunto-rojo.jpg" },
  { id: "conjunto-lila",   nombre: "Conjunto lila de encaje",   talla: "M", precio: 35, imagen: "img/productos/conjunto-lila.jpg" }

  // ----- Plantillas listas para activar (quita los // y EDITA el precio y la talla) -----
  // , { id: "conjunto-azul",   nombre: "Conjunto azul de encaje",   talla: "M", precio: 0, imagen: "img/productos/conjunto-azul.jpg" }
  // , { id: "set-rosado",      nombre: "Set rosado de satín",       talla: "M", precio: 0, imagen: "img/productos/set-rosado.jpg" }
  // , { id: "body-cadenas",    nombre: "Body negro con cadenas",    talla: "M", precio: 0, imagen: "img/productos/body-cadenas.jpg" }
  // , { id: "set-plateado",    nombre: "Set plateado de encaje",    talla: "M", precio: 0, imagen: "img/productos/set-plateado.jpg" }
];

// ---------- 2. CLIENTAS FELICES (fotos en la carpeta img/clientes/) ----------
// Agrega una línea por cada foto nueva. Si la foto no existe, se ve un recuadro de aviso.
const listaClientas = [
  "img/clientes/clienta-1.jpg",
  "img/clientes/clienta-2.jpg",
  "img/clientes/clienta-3.jpg",
  "img/clientes/clienta-4.jpg",
  "img/clientes/clienta-5.jpg",
  "img/clientes/clienta-6.jpg"
];

// ---------- 3. ENLACES DE CONTACTO ----------
const mensajeCatalogo = "Hola Gazanias Lingerie, solicito el catálogo, por favor.";
const direccionCatalogo = `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(mensajeCatalogo)}`;

const listaEnlaces = [
  { titulo: "Solicita el catálogo", detalle: "Te lo enviamos por WhatsApp.", direccion: direccionCatalogo },
  { titulo: "TikTok",               detalle: "@gazaniaslingerie.pe",        direccion: direccionTikTok },
  { titulo: "Instagram",            detalle: "@gazaniaslingerie.pe",        direccion: direccionInstagram }
];

// ---------- 4. UTILIDADES ----------
const formatoPrecio = (valor) => "S/ " + valor;

// Si una foto no carga, la quitamos y queda visible el recuadro con el texto de aviso
function alFallarImagen(evento) {
  evento.target.remove();
}

function crearFoto(ruta, texto, descripcion) {
  const marco = document.createElement("div");
  marco.className = "foto";
  marco.dataset.texto = texto;
  const imagen = document.createElement("img");
  imagen.src = ruta;
  imagen.alt = descripcion;
  imagen.loading = "lazy";
  imagen.addEventListener("error", alFallarImagen);
  marco.appendChild(imagen);
  return marco;
}

// ---------- 5. PINTAR PRENDAS ----------
const rejillaProductos = document.getElementById("rejillaProductos");

listaProductos.forEach((producto) => {
  const tarjeta = document.createElement("article");
  tarjeta.className = "producto";
  tarjeta.appendChild(crearFoto(producto.imagen, producto.nombre, producto.nombre));

  const info = document.createElement("div");
  info.className = "producto__info";
  info.innerHTML = `
    <h3 class="producto__nombre"></h3>
    <p class="producto__talla">Talla ${producto.talla}</p>
    <p class="producto__precio">${formatoPrecio(producto.precio)}</p>
    <button class="boton">Agregar al carrito</button>`;
  info.querySelector(".producto__nombre").textContent = producto.nombre;
  info.querySelector("button").addEventListener("click", () => agregarAlCarrito(producto.id));

  tarjeta.appendChild(info);
  rejillaProductos.appendChild(tarjeta);
});

// ---------- 6. PINTAR CLIENTAS FELICES ----------
const rejillaClientas = document.getElementById("rejillaClientas");

listaClientas.forEach((ruta, posicion) => {
  const clienta = document.createElement("div");
  clienta.className = "clienta";
  clienta.appendChild(crearFoto(ruta, "Tu foto aquí", `Clienta feliz ${posicion + 1}`));
  rejillaClientas.appendChild(clienta);
});

// ---------- 7. PINTAR ENLACES ----------
const rejillaEnlaces = document.getElementById("rejillaEnlaces");

listaEnlaces.forEach((enlace) => {
  const caja = document.createElement("a");
  caja.className = "enlace";
  caja.href = enlace.direccion;
  caja.target = "_blank";
  caja.rel = "noopener noreferrer";
  caja.innerHTML = "<h3></h3><p></p>";
  caja.querySelector("h3").textContent = enlace.titulo;
  caja.querySelector("p").textContent = enlace.detalle;
  rejillaEnlaces.appendChild(caja);
});

document.getElementById("enlaceCatalogo").href = direccionCatalogo;

// ---------- 8. CARRITO ----------
// El carrito guarda { idProducto: cantidad } y se conserva al recargar la página
let carrito = {};
try {
  carrito = JSON.parse(localStorage.getItem("carritoGazanias")) || {};
} catch (error) {
  carrito = {};
}

const panelCarrito = document.getElementById("carrito");
const velo = document.getElementById("velo");
const listaCarrito = document.getElementById("listaCarrito");
const totalCarrito = document.getElementById("totalCarrito");
const contadorCarrito = document.getElementById("contadorCarrito");

function guardarCarrito() {
  try { localStorage.setItem("carritoGazanias", JSON.stringify(carrito)); } catch (error) { /* sin almacenamiento */ }
}

function buscarProducto(id) {
  return listaProductos.find((producto) => producto.id === id);
}

function agregarAlCarrito(id) {
  carrito[id] = (carrito[id] || 0) + 1;
  guardarCarrito();
  pintarCarrito();
  abrirPanel();
}

function cambiarCantidad(id, cambio) {
  carrito[id] = (carrito[id] || 0) + cambio;
  if (carrito[id] <= 0) delete carrito[id];
  guardarCarrito();
  pintarCarrito();
}

function pintarCarrito() {
  // Quita del carrito prendas que ya no existen en la lista
  Object.keys(carrito).forEach((id) => { if (!buscarProducto(id)) delete carrito[id]; });

  listaCarrito.innerHTML = "";
  let total = 0;
  let cantidadTotal = 0;
  const ids = Object.keys(carrito);

  if (ids.length === 0) {
    listaCarrito.innerHTML = '<p class="carrito__vacio">Tu carrito está vacío. Agrega una prenda para empezar.</p>';
  }

  ids.forEach((id) => {
    const producto = buscarProducto(id);
    const cantidad = carrito[id];
    total += producto.precio * cantidad;
    cantidadTotal += cantidad;

    const fila = document.createElement("div");
    fila.className = "item";
    fila.innerHTML = `
      <div>
        <p class="item__nombre"></p>
        <p class="item__detalle">Talla ${producto.talla} · ${formatoPrecio(producto.precio)} c/u</p>
      </div>
      <p class="item__precio">${formatoPrecio(producto.precio * cantidad)}</p>
      <div class="item__cantidad">
        <button aria-label="Quitar una unidad">&minus;</button>
        <span>${cantidad}</span>
        <button aria-label="Agregar una unidad">+</button>
      </div>`;
    fila.querySelector(".item__nombre").textContent = producto.nombre;
    const botones = fila.querySelectorAll(".item__cantidad button");
    botones[0].addEventListener("click", () => cambiarCantidad(id, -1));
    botones[1].addEventListener("click", () => cambiarCantidad(id, 1));
    listaCarrito.appendChild(fila);
  });

  totalCarrito.textContent = formatoPrecio(total);
  contadorCarrito.textContent = cantidadTotal;
}

function abrirPanel() {
  panelCarrito.classList.add("abierto");
  panelCarrito.setAttribute("aria-hidden", "false");
  velo.classList.add("visible");
}

function cerrarPanel() {
  panelCarrito.classList.remove("abierto");
  panelCarrito.setAttribute("aria-hidden", "true");
  velo.classList.remove("visible");
}

document.getElementById("abrirCarrito").addEventListener("click", abrirPanel);
document.getElementById("cerrarCarrito").addEventListener("click", cerrarPanel);
velo.addEventListener("click", cerrarPanel);
document.addEventListener("keydown", (evento) => { if (evento.key === "Escape") cerrarPanel(); });

document.getElementById("vaciarCarrito").addEventListener("click", () => {
  carrito = {};
  guardarCarrito();
  pintarCarrito();
});

// ---------- 9. PEDIDO POR WHATSAPP ----------
document.getElementById("pedirWhatsApp").addEventListener("click", () => {
  const ids = Object.keys(carrito);
  if (ids.length === 0) {
    alert("Tu carrito está vacío. Agrega una prenda primero.");
    return;
  }

  let total = 0;
  const lineas = ids.map((id) => {
    const producto = buscarProducto(id);
    const subtotal = producto.precio * carrito[id];
    total += subtotal;
    return `• ${carrito[id]} x ${producto.nombre} (Talla ${producto.talla}) - ${formatoPrecio(subtotal)}`;
  });

  const mensaje = `Hola Gazanias Lingerie, quiero hacer este pedido:\n\n${lineas.join("\n")}\n\nTotal: ${formatoPrecio(total)}\n\n¿Me confirmas disponibilidad y envío, por favor?`;
  window.open(`https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(mensaje)}`, "_blank", "noopener");
});

pintarCarrito();

// ---------- 10. AÑO DEL PIE ----------
document.getElementById("anioActual").textContent = new Date().getFullYear();