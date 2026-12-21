/* ==========================================================
   Gazanias Lingerie - funciones.js
   Fotos en: img/productos/talla_s, talla_m, talla_l, talla_xl
   ========================================================== */

// ---------- 0. DATOS DE LA TIENDA ----------
const numeroWhatsApp = "51935439193";   // pedidos del carrito: +51 935 439 193
const numeroCatalogo = "51912129326";   // solicitar catálogo: +51 912 129 326
const direccionTikTok = "https://www.tiktok.com/@gazaniaslingerie.pe";
const direccionInstagram = "https://www.instagram.com/gazaniaslingerie.pe/";

// ---------- 1. PRENDAS POR TALLA ----------
// Escribe el nombre del archivo SIN ".png". Para agregar una prenda: pon su foto
// en la carpeta de su talla y añade su nombre a la lista de esa talla.
const prendasPorTalla = {
  S:  ["set_ariel_blue_s", "set_isabel_rojo_s", "set_lila_s", "set_purpura_s", "set_victoria_s"],
  M:  ["babydoll_blue_m", "lover_lila_m", "set_bella_m", "set_clasic_red_m", "set_kiara_m", "set_lover_borgona_m"],
  L:  ["body_ross_l", "set_blanca_l", "set_leonela_l", "set_lili_l", "set_lily_l", "set_mila_l"],
  XL: ["set_carmesi_xl", "set_fantasy_xl", "set_mariela_xl", "set_miss_xl", "set_rita_xl"]
};

// ---------- 2. PRECIOS (los que salen en cada foto) ----------
// Formato:  nombre_del_archivo: precio,   Ejemplo:  set_lila_s: 35,
// Si una prenda no tiene precio aquí, la tarjeta dice "Precio en la foto".
const precios = {
  // Talla S
  set_ariel_blue_s: 40,
  set_isabel_rojo_s: 33,
  set_lila_s: 38,
  set_purpura_s: 25,
  set_victoria_s: 40,
  // Talla M
  babydoll_blue_m: 40,
  lover_lila_m: 36,
  set_bella_m: 38,
  set_clasic_red_m: 27,
  set_kiara_m: 32,
  set_lover_borgona_m: 36,
  // Talla L
  body_ross_l: 38,
  set_blanca_l: 38,
  set_leonela_l: 38,
  set_lili_l: 38,
  set_lily_l: 38,
  set_mila_l: 38,
  // Talla XL
  set_carmesi_xl: 42,
  set_fantasy_xl: 35,
  set_mariela_xl: 40,
  set_miss_xl: 30,
  set_rita_xl: 35
};

// Nombre de la prenda: por defecto sale del archivo (set_lila_s -> "Set Lila").
// Si quieres otro nombre, escríbelo aquí:  set_lila_s: "Set Lila de Encaje",
const nombresPersonalizados = {};

// ---------- 3. FOTOS DEL CARRUSEL DE LA PORTADA (5 fotos) ----------
// "carpeta/archivo" sin ".png". Cambia estas por tus 5 mejores fotos.
const fotosPortada = [
  "talla_l/set_lily_l",
  "talla_m/set_bella_m",
  "talla_xl/set_rita_xl",
  "talla_s/set_isabel_rojo_s",
  "talla_m/set_lover_borgona_m"
];

// Foto bonita del pie de página (arco). Cámbiala por la que más te guste.
const fotoPie = "talla_m/set_bella_m";

// ---------- 4. CLIENTAS FELICES Y ENTREGAS ----------
// El orden de la lista es el orden del deslizador (la clienta feliz va primero).
// Para agregar una foto: guárdala y añade una línea { ruta, etiqueta }.
// Si ninguna foto carga, la sección se oculta sola.
const listaClientas = [
  { ruta: "img/clientes/Clientes_feliz.png",    etiqueta: "Clienta feliz" },
  { ruta: "img/clientes/entrega_pedidos_1.png", etiqueta: "Entrega de pedido" },
  { ruta: "img/clientes/entrega_pedidos_2.png", etiqueta: "Entrega de pedido" },
  { ruta: "img/clientes/entrega_pedidos_3.png", etiqueta: "Entrega de pedido" },
  { ruta: "img/clientes/entrega_pedidos_4.png", etiqueta: "Entrega de pedido" },
  { ruta: "img/entregas_olva_1.png",            etiqueta: "Envío por Olva Courier" },
  { ruta: "img/entregas_olva_2.png",            etiqueta: "Envío por Olva Courier" },
  { ruta: "img/entregas_shalom.png",            etiqueta: "Envío por Shalom" }
];

// ---------- 5. ENLACES DE CONTACTO ----------
const iconoWhatsApp = `<svg viewBox="0 0 24 24" aria-hidden="true"><rect width="24" height="24" rx="6" fill="#25D366"/><g transform="translate(3,3) scale(.75)"><path fill="#fff" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></g></svg>`;
const iconoTikTok = `<svg viewBox="0 0 24 24" aria-hidden="true"><defs><path id="notaTikTok" d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/></defs><rect width="24" height="24" rx="6" fill="#000"/><g transform="translate(4,3.5) scale(.67)"><use href="#notaTikTok" fill="#25F4EE" transform="translate(-.8,-.8)"/><use href="#notaTikTok" fill="#FE2C55" transform="translate(.8,.8)"/><use href="#notaTikTok" fill="#fff"/></g></svg>`;
const iconoInstagram = `<svg viewBox="0 0 24 24" aria-hidden="true"><defs><linearGradient id="degradadoInstagram" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#FEDA75"/><stop offset=".3" stop-color="#FA7E1E"/><stop offset=".55" stop-color="#D62976"/><stop offset=".8" stop-color="#962FBF"/><stop offset="1" stop-color="#4F5BD5"/></linearGradient></defs><rect width="24" height="24" rx="6.5" fill="url(#degradadoInstagram)"/><rect x="5" y="5" width="14" height="14" rx="4" fill="none" stroke="#fff" stroke-width="1.7"/><circle cx="12" cy="12" r="3.2" fill="none" stroke="#fff" stroke-width="1.7"/><circle cx="16.4" cy="7.6" r="1" fill="#fff"/></svg>`;

const mensajeCatalogo = "Hola Gazanias Lingerie, solicito el catálogo, por favor.";
const direccionCatalogo = `https://wa.me/${numeroCatalogo}?text=${encodeURIComponent(mensajeCatalogo)}`;
const listaEnlaces = [
  { titulo: "Solicita el catálogo", detalle: "Te lo enviamos por WhatsApp.", direccion: direccionCatalogo, icono: iconoWhatsApp },
  { titulo: "TikTok", detalle: "@gazaniaslingerie.pe", direccion: direccionTikTok, icono: iconoTikTok },
  { titulo: "Instagram", detalle: "@gazaniaslingerie.pe", direccion: direccionInstagram, icono: iconoInstagram }
];

// ---------- 7. UTILIDADES ----------
const formatoPrecio = (valor) => "S/ " + valor;
const rutaFoto = (archivo) => `img/productos/${archivo}.png`;

// "set_ariel_blue_s" -> "Set Ariel Blue"
function nombreBonito(archivo) {
  const partes = archivo.split("_");
  partes.pop(); // quita la talla del final
  return partes.map((p) => p.charAt(0).toUpperCase() + p.slice(1)).join(" ");
}

// Construye la lista completa de productos a partir de prendasPorTalla
const listaProductos = [];
Object.keys(prendasPorTalla).forEach((talla) => {
  prendasPorTalla[talla].forEach((archivo) => {
    listaProductos.push({
      id: archivo,
      talla: talla,
      nombre: nombresPersonalizados[archivo] || nombreBonito(archivo),
      precio: precios[archivo] ?? null,
      imagen: rutaFoto(`talla_${talla.toLowerCase()}/${archivo}`)
    });
  });
});

function crearImagen(ruta, descripcion) {
  const imagen = document.createElement("img");
  imagen.src = ruta;
  imagen.alt = descripcion;
  imagen.loading = "lazy";
  imagen.addEventListener("error", () => imagen.remove());
  return imagen;
}

// ---------- 8. VISOR DE FOTOS ----------
const visor = document.getElementById("visor");
const visorImagen = document.getElementById("visorImagen");
function abrirVisor(ruta, descripcion) {
  visorImagen.src = ruta;
  visorImagen.alt = descripcion;
  visor.classList.add("visible");
}
function cerrarVisor() { visor.classList.remove("visible"); }
visor.addEventListener("click", cerrarVisor);

function crearFotoClicable(ruta, descripcion) {
  const marco = document.createElement("button");
  marco.className = "foto";
  marco.setAttribute("aria-label", "Ver foto completa: " + descripcion);
  marco.appendChild(crearImagen(ruta, descripcion));
  marco.addEventListener("click", () => abrirVisor(ruta, descripcion));
  return marco;
}

// ---------- 9. PORTADA, PRENDAS, GUÍAS, CLIENTAS, ENLACES ----------
// Carrusel de portada: las fotos se van pasando solas
const carrusel = document.getElementById("carrusel");
const marcoCarrusel = document.getElementById("carruselMarco");
const puntosCarrusel = document.getElementById("carruselPuntos");
const diapositivas = [];
let indiceActual = 0;
let temporizador = null;
const menosMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function mostrarDiapositiva(indice) {
  diapositivas.forEach((d, n) => {
    d.elemento.classList.toggle("activa", n === indice);
    d.punto.classList.toggle("activo", n === indice);
  });
  indiceActual = indice;
}

// Pasa a la siguiente foto que sí cargó
function pasarSiguiente() {
  for (let paso = 1; paso <= diapositivas.length; paso++) {
    const indice = (indiceActual + paso) % diapositivas.length;
    if (!diapositivas[indice].rota) { mostrarDiapositiva(indice); return; }
  }
}
function iniciarCarrusel() { if (!menosMovimiento) temporizador = setInterval(pasarSiguiente, 4500); }
function detenerCarrusel() { clearInterval(temporizador); }

fotosPortada.forEach((archivo, posicion) => {
  const elemento = document.createElement("div");
  elemento.className = "diapositiva" + (posicion === 0 ? " activa" : "");
  const imagen = crearImagen(rutaFoto(archivo), "Lencería Gazanias");
  imagen.loading = "eager";
  elemento.appendChild(imagen);
  marcoCarrusel.appendChild(elemento);

  const punto = document.createElement("button");
  punto.className = "carrusel__punto" + (posicion === 0 ? " activo" : "");
  punto.setAttribute("aria-label", "Ver foto " + (posicion + 1));
  punto.addEventListener("click", () => { mostrarDiapositiva(posicion); detenerCarrusel(); iniciarCarrusel(); });
  puntosCarrusel.appendChild(punto);

  const diapositiva = { elemento, punto, rota: false };
  diapositivas.push(diapositiva);
  imagen.addEventListener("error", () => {
    diapositiva.rota = true;
    punto.hidden = true;
    if (indiceActual === posicion) pasarSiguiente();
  });
});
carrusel.addEventListener("mouseenter", detenerCarrusel);
carrusel.addEventListener("mouseleave", () => { detenerCarrusel(); iniciarCarrusel(); });
iniciarCarrusel();

// Filtros por talla
const rejillaProductos = document.getElementById("rejillaProductos");
const contenedorFiltros = document.getElementById("filtros");
let tallaActiva = "Todas";

function pintarProductos() {
  rejillaProductos.innerHTML = "";
  listaProductos
    .filter((p) => tallaActiva === "Todas" || p.talla === tallaActiva)
    .forEach((producto) => {
      const tarjeta = document.createElement("article");
      tarjeta.className = "producto";
      tarjeta.innerHTML = '<span class="insignia"></span>';
      tarjeta.querySelector(".insignia").textContent = "Talla " + producto.talla;
      tarjeta.appendChild(crearFotoClicable(producto.imagen, producto.nombre));

      const info = document.createElement("div");
      info.className = "producto__info";
      info.innerHTML = `
        <h3 class="producto__nombre"></h3>
        <p class="producto__precio">${producto.precio !== null ? formatoPrecio(producto.precio) : "<small>Precio en la foto</small>"}</p>
        <button class="boton">Agregar al carrito</button>`;
      info.querySelector(".producto__nombre").textContent = producto.nombre;
      info.querySelector("button").addEventListener("click", () => agregarAlCarrito(producto.id));
      tarjeta.appendChild(info);
      rejillaProductos.appendChild(tarjeta);
    });
}

["Todas", "S", "M", "L", "XL"].forEach((talla) => {
  const boton = document.createElement("button");
  boton.className = "filtro" + (talla === tallaActiva ? " activo" : "");
  boton.textContent = talla === "Todas" ? "Todas" : "Talla " + talla;
  boton.addEventListener("click", () => {
    tallaActiva = talla;
    contenedorFiltros.querySelectorAll(".filtro").forEach((b) => b.classList.remove("activo"));
    boton.classList.add("activo");
    pintarProductos();
  });
  contenedorFiltros.appendChild(boton);
});
pintarProductos();

// Clientas felices y entregas: deslizador con transiciones
const deslizador = document.getElementById("deslizador");
const pistaEntregas = document.getElementById("rejillaClientas");
let entregasFallidas = 0;

listaClientas.forEach((item) => {
  const tarjeta = document.createElement("article");
  tarjeta.className = "tarjeta-entrega";

  const marco = document.createElement("button");
  marco.className = "foto";
  marco.setAttribute("aria-label", "Ver foto completa: " + item.etiqueta);
  const imagen = crearImagen(item.ruta, item.etiqueta);
  imagen.addEventListener("error", () => {
    tarjeta.remove();
    entregasFallidas++;
    if (entregasFallidas === listaClientas.length) {
      document.getElementById("clientas").hidden = true;
      document.getElementById("menuClientas").hidden = true;
    }
  });
  marco.appendChild(imagen);
  marco.addEventListener("click", () => abrirVisor(item.ruta, item.etiqueta));

  const etiqueta = document.createElement("span");
  etiqueta.className = "tarjeta-entrega__etiqueta";
  etiqueta.textContent = item.etiqueta;

  tarjeta.append(marco, etiqueta);
  pistaEntregas.appendChild(tarjeta);
});

// Mueve el deslizador una tarjeta; al llegar al final vuelve al inicio
let temporizadorEntregas = null;
function moverEntregas(sentido) {
  const tarjeta = pistaEntregas.querySelector(".tarjeta-entrega");
  if (!tarjeta) return;
  const separacion = parseFloat(getComputedStyle(pistaEntregas).columnGap) || 0;
  const paso = tarjeta.getBoundingClientRect().width + separacion;
  const alFinal = pistaEntregas.scrollLeft + pistaEntregas.clientWidth >= pistaEntregas.scrollWidth - 4;
  if (sentido > 0 && alFinal) pistaEntregas.scrollTo({ left: 0, behavior: "smooth" });
  else if (sentido < 0 && pistaEntregas.scrollLeft <= 4) pistaEntregas.scrollTo({ left: pistaEntregas.scrollWidth, behavior: "smooth" });
  else pistaEntregas.scrollBy({ left: sentido * paso, behavior: "smooth" });
}
function iniciarEntregas() { if (!menosMovimiento) temporizadorEntregas = setInterval(() => moverEntregas(1), 4000); }
function detenerEntregas() { clearInterval(temporizadorEntregas); }

document.getElementById("flechaIzq").addEventListener("click", () => { moverEntregas(-1); detenerEntregas(); iniciarEntregas(); });
document.getElementById("flechaDer").addEventListener("click", () => { moverEntregas(1); detenerEntregas(); iniciarEntregas(); });
deslizador.addEventListener("mouseenter", detenerEntregas);
deslizador.addEventListener("mouseleave", () => { detenerEntregas(); iniciarEntregas(); });
deslizador.addEventListener("touchstart", detenerEntregas, { passive: true });
iniciarEntregas();

// Enlaces de contacto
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

// Pétalos y corazones flotando
const contenedorPetalos = document.getElementById("petalos");
for (let i = 0; i < 14; i++) {
  const petalo = document.createElement("span");
  petalo.textContent = i % 3 === 0 ? "♥" : "❀";
  petalo.style.left = Math.random() * 100 + "%";
  petalo.style.fontSize = 12 + Math.random() * 16 + "px";
  petalo.style.animationDuration = 12 + Math.random() * 14 + "s";
  petalo.style.animationDelay = -Math.random() * 20 + "s";
  contenedorPetalos.appendChild(petalo);
}

// ---------- 10. CARRITO ----------
let carrito = {};
try { carrito = JSON.parse(localStorage.getItem("carritoGazanias")) || {}; } catch (error) { carrito = {}; }

const panelCarrito = document.getElementById("carrito");
const velo = document.getElementById("velo");
const listaCarrito = document.getElementById("listaCarrito");
const totalCarrito = document.getElementById("totalCarrito");
const contadorCarrito = document.getElementById("contadorCarrito");
const resumenCarrito = document.getElementById("resumenCarrito");

function guardarCarrito() {
  try { localStorage.setItem("carritoGazanias", JSON.stringify(carrito)); } catch (error) { /* sin almacenamiento */ }
}
const buscarProducto = (id) => listaProductos.find((p) => p.id === id);

function agregarAlCarrito(id) {
  carrito[id] = (carrito[id] || 0) + 1;
  guardarCarrito(); pintarCarrito(); abrirPanel();
}
function cambiarCantidad(id, cambio) {
  carrito[id] = (carrito[id] || 0) + cambio;
  if (carrito[id] <= 0) delete carrito[id];
  guardarCarrito(); pintarCarrito();
}

function pintarCarrito() {
  Object.keys(carrito).forEach((id) => { if (!buscarProducto(id)) delete carrito[id]; });
  listaCarrito.innerHTML = "";
  let total = 0, cantidadTotal = 0, hayPrecioPendiente = false;
  const ids = Object.keys(carrito);

  if (ids.length === 0) {
    listaCarrito.innerHTML = '<p class="carrito__vacio">Tu carrito está vacío. Agrega una prenda para empezar.</p>';
  }
  ids.forEach((id) => {
    const producto = buscarProducto(id);
    const cantidad = carrito[id];
    cantidadTotal += cantidad;
    if (producto.precio === null) hayPrecioPendiente = true; else total += producto.precio * cantidad;

    const fila = document.createElement("div");
    fila.className = "item";

    // Miniatura de la prenda
    const foto = document.createElement("img");
    foto.className = "item__foto";
    foto.src = producto.imagen;
    foto.alt = producto.nombre;
    foto.addEventListener("error", () => { foto.style.visibility = "hidden"; });

    // Nombre, talla, precio unitario y botones de cantidad
    const info = document.createElement("div");
    info.className = "item__info";
    info.innerHTML = `
      <p class="item__nombre"></p>
      <p class="item__detalle"></p>
      <div class="item__cantidad">
        <button aria-label="Quitar una unidad">&minus;</button><span>${cantidad}</span><button aria-label="Agregar una unidad">+</button>
      </div>`;
    info.querySelector(".item__nombre").textContent = producto.nombre;
    info.querySelector(".item__detalle").textContent = producto.precio !== null
      ? `Talla ${producto.talla} · ${formatoPrecio(producto.precio)} c/u`
      : `Talla ${producto.talla}`;
    const botones = info.querySelectorAll(".item__cantidad button");
    botones[0].addEventListener("click", () => cambiarCantidad(id, -1));
    botones[1].addEventListener("click", () => cambiarCantidad(id, 1));

    // Subtotal de esta prenda (precio x cantidad)
    const precioFila = document.createElement("p");
    precioFila.className = "item__precio";
    precioFila.textContent = producto.precio !== null ? formatoPrecio(producto.precio * cantidad) : "Ver foto";

    fila.append(foto, info, precioFila);
    listaCarrito.appendChild(fila);
  });

  totalCarrito.textContent = hayPrecioPendiente ? "Se confirma por WhatsApp" : formatoPrecio(total);
  contadorCarrito.textContent = cantidadTotal;
  resumenCarrito.textContent = cantidadTotal + (cantidadTotal === 1 ? " prenda" : " prendas");
}

function abrirPanel() { panelCarrito.classList.add("abierto"); panelCarrito.setAttribute("aria-hidden", "false"); velo.classList.add("visible"); }
function cerrarPanel() { panelCarrito.classList.remove("abierto"); panelCarrito.setAttribute("aria-hidden", "true"); velo.classList.remove("visible"); }

document.getElementById("abrirCarrito").addEventListener("click", abrirPanel);
document.getElementById("cerrarCarrito").addEventListener("click", cerrarPanel);
document.getElementById("cerrarVisor").addEventListener("click", cerrarVisor);
velo.addEventListener("click", cerrarPanel);
document.addEventListener("keydown", (evento) => { if (evento.key === "Escape") { cerrarPanel(); cerrarVisor(); } });
document.getElementById("vaciarCarrito").addEventListener("click", () => { carrito = {}; guardarCarrito(); pintarCarrito(); });

// ---------- 11. PEDIDO POR WHATSAPP ----------
document.getElementById("pedirWhatsApp").addEventListener("click", () => {
  const ids = Object.keys(carrito);
  if (ids.length === 0) { alert("Tu carrito está vacío. Agrega una prenda primero."); return; }

  let total = 0, hayPrecioPendiente = false;
  const lineas = ids.map((id) => {
    const p = buscarProducto(id);
    if (p.precio === null) {
      hayPrecioPendiente = true;
      return `• ${carrito[id]} x ${p.nombre} (Talla ${p.talla})`;
    }
    total += p.precio * carrito[id];
    return `• ${carrito[id]} x ${p.nombre} (Talla ${p.talla}) - ${formatoPrecio(p.precio * carrito[id])}`;
  });

  const lineaTotal = hayPrecioPendiente ? "" : `\n\nTotal: ${formatoPrecio(total)}`;
  const mensaje = `Hola Gazanias Lingerie, quiero hacer este pedido:\n\n${lineas.join("\n")}${lineaTotal}\n\n¿Me confirmas disponibilidad y envío, por favor?`;
  window.open(`https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(mensaje)}`, "_blank", "noopener");
});

pintarCarrito();

// ---------- 12. PIE DE PÁGINA, BOTONES FLOTANTES Y ANIMACIONES ----------
document.getElementById("pieInstagram").href = direccionInstagram;
document.getElementById("pieTikTok").href = direccionTikTok;

// WhatsApp de consultas (botón flotante y pie): usa el número del catálogo
const mensajeConsulta = "Hola Gazanias Lingerie, quisiera más información, por favor.";
const direccionConsulta = `https://wa.me/${numeroCatalogo}?text=${encodeURIComponent(mensajeConsulta)}`;
document.getElementById("pieWhatsApp").href = direccionConsulta;
document.getElementById("whatsappFlotante").href = direccionConsulta;

// Foto bonita del pie (si no carga, se oculta)
const imagenPie = document.getElementById("fotoPie");
imagenPie.src = rutaFoto(fotoPie);
imagenPie.addEventListener("error", () => { imagenPie.parentElement.hidden = true; });

// Botón de volver arriba: aparece al bajar la página
const botonSubir = document.getElementById("botonSubir");
window.addEventListener("scroll", () => botonSubir.classList.toggle("visible", window.scrollY > 600), { passive: true });
botonSubir.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

// Aparición suave de títulos, pasos y enlaces al hacer scroll
const elementosAnimados = document.querySelectorAll(".seccion .etiqueta, .seccion .titulo-seccion, .seccion .subtitulo-seccion, .paso, .deslizador, .enlace");
if (!menosMovimiento && "IntersectionObserver" in window) {
  const observador = new IntersectionObserver((entradas) => {
    entradas.forEach((entrada) => {
      if (!entrada.isIntersecting) return;
      const elemento = entrada.target;
      elemento.classList.add("visible");
      observador.unobserve(elemento);
      // Al terminar, se quita la animación para que el efecto hover funcione normal
      setTimeout(() => { elemento.classList.remove("aparecer", "visible"); elemento.style.transitionDelay = ""; }, 1400);
    });
  }, { threshold: 0.15 });
  elementosAnimados.forEach((elemento) => {
    elemento.classList.add("aparecer");
    if (elemento.classList.contains("paso")) elemento.style.transitionDelay = ([...elemento.parentElement.children].indexOf(elemento) * 0.15) + "s";
    observador.observe(elemento);
  });
}

// Aliados de envío (pie de página).
// Guarda sus logos oficiales en la carpeta img/ con el nombre: logo-olva y logo-shalom
// (sirve .png, .svg, .webp o .jpg). Si no existen, se muestra una insignia con el nombre.
const extensionesLogo = ["png", "svg", "webp", "jpg"];
const aliadosEnvio = [
  { nombre: "Olva Courier", archivo: "img/logo-olva" },
  { nombre: "Shalom", archivo: "img/logo-shalom" }
];
const iconoCamion = '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M3 6h11v9H3zM14 9h4l3 3v3h-7z"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/></svg>';
const contenedorAliados = document.getElementById("logosAliados");

aliadosEnvio.forEach((aliado) => {
  const insignia = document.createElement("span");
  insignia.className = "aliado";
  const logo = document.createElement("img");
  logo.alt = aliado.nombre;

  // Prueba cada extensión; si ninguna existe, muestra el nombre con un camioncito
  let intento = 0;
  logo.addEventListener("error", () => {
    intento++;
    if (intento < extensionesLogo.length) {
      logo.src = `${aliado.archivo}.${extensionesLogo[intento]}`;
    } else {
      insignia.innerHTML = iconoCamion + "<span></span>";
      insignia.querySelector("span").textContent = aliado.nombre;
    }
  });
  logo.src = `${aliado.archivo}.${extensionesLogo[0]}`;
  insignia.appendChild(logo);
  contenedorAliados.appendChild(insignia);
});

// ---------- 13. AÑO DEL PIE ----------
document.getElementById("anioActual").textContent = new Date().getFullYear();