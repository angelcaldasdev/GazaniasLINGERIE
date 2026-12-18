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
// "icono" es el logo original de cada red (SVG con sus colores de marca).
const iconoWhatsApp = `
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <rect width="24" height="24" rx="6" fill="#25D366"/>
    <g transform="translate(3,3) scale(.75)"><path fill="#fff" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></g>
  </svg>`;

const iconoTikTok = `
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <rect width="24" height="24" rx="6" fill="#000"/>
    <g transform="translate(4,3.5) scale(.67)">
      <path fill="#25F4EE" transform="translate(-.8,-.8)" d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/>
      <path fill="#FE2C55" transform="translate(.8,.8)" d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/>
      <path fill="#fff" d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/>
    </g>
  </svg>`;

const iconoInstagram = `
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <defs>
      <linearGradient id="degradadoInstagram" x1="0" y1="1" x2="1" y2="0">
        <stop offset="0" stop-color="#FEDA75"/>
        <stop offset="0.3" stop-color="#FA7E1E"/>
        <stop offset="0.55" stop-color="#D62976"/>
        <stop offset="0.8" stop-color="#962FBF"/>
        <stop offset="1" stop-color="#4F5BD5"/>
      </linearGradient>
    </defs>
    <rect width="24" height="24" rx="6.5" fill="url(#degradadoInstagram)"/>
    <rect x="5" y="5" width="14" height="14" rx="4" fill="none" stroke="#fff" stroke-width="1.7"/>
    <circle cx="12" cy="12" r="3.2" fill="none" stroke="#fff" stroke-width="1.7"/>
    <circle cx="16.4" cy="7.6" r="1" fill="#fff"/>
  </svg>`;
const mensajeCatalogo = "Hola Gazanias Lingerie, solicito el catálogo, por favor.";
const direccionCatalogo = `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(mensajeCatalogo)}`;

const listaEnlaces = [
  { titulo: "Solicita el catálogo", detalle: "Te lo enviamos por WhatsApp.", direccion: direccionCatalogo,  icono: iconoWhatsApp },
  { titulo: "TikTok",               detalle: "@gazaniaslingerie.pe",        direccion: direccionTikTok,    icono: iconoTikTok },
  { titulo: "Instagram",            detalle: "@gazaniaslingerie.pe",        direccion: direccionInstagram, icono: iconoInstagram }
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
  caja.innerHTML = '<span class="enlace__icono"></span><div><h3></h3><p></p></div>';
  caja.querySelector(".enlace__icono").innerHTML = enlace.icono;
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