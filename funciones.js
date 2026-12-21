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
  // Leídos de tu captura de pantalla (verifícalos):
  set_lily_l: 38,
  set_bella_m: 38,
  set_rita_xl: 35,
  // set_lila_s: 35,   <- agrega los demás así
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
const iconoWhatsApp = `<svg viewBox="0 0 24 24" aria-hidden="true"><rect width="24" height="24" rx="6" fill="#25D366"/><path d="M12 5.2a6.8 6.8 0 0 0-5.8 10.3L5.2 19l3.6-1a6.8 6.8 0 1 0 3.2-12.8Z" fill="none" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/><path d="M9.6 9.2c.3 2.6 2.6 4.9 5.2 5.2l.9-1.2-1.6-.8-.8.6a3.6 3.6 0 0 1-1.6-1.6l.6-.8-.8-1.6Z" fill="#fff"/></svg>`;
const iconoTikTok = `<svg viewBox="0 0 24 24" aria-hidden="true"><rect width="24" height="24" rx="6" fill="#000"/><path d="M13.5 5v8.6a2.6 2.6 0 1 1-2.6-2.6M13.5 5c.3 2 1.5 3.2 3.6 3.5" fill="none" stroke="#25F4EE" stroke-width="2" transform="translate(-.7 -.7)"/><path d="M13.5 5v8.6a2.6 2.6 0 1 1-2.6-2.6M13.5 5c.3 2 1.5 3.2 3.6 3.5" fill="none" stroke="#FE2C55" stroke-width="2" transform="translate(.7 .7)"/><path d="M13.5 5v8.6a2.6 2.6 0 1 1-2.6-2.6M13.5 5c.3 2 1.5 3.2 3.6 3.5" fill="none" stroke="#fff" stroke-width="2"/></svg>`;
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
    fila.innerHTML = `
      <div><p class="item__nombre"></p><p class="item__detalle">Talla ${producto.talla}</p></div>
      <p class="item__precio">${producto.precio !== null ? formatoPrecio(producto.precio * cantidad) : "Ver foto"}</p>
      <div class="item__cantidad">
        <button aria-label="Quitar una unidad">&minus;</button><span>${cantidad}</span><button aria-label="Agregar una unidad">+</button>
      </div>`;
    fila.querySelector(".item__nombre").textContent = producto.nombre;
    const botones = fila.querySelectorAll(".item__cantidad button");
    botones[0].addEventListener("click", () => cambiarCantidad(id, -1));
    botones[1].addEventListener("click", () => cambiarCantidad(id, 1));
    listaCarrito.appendChild(fila);
  });

  totalCarrito.textContent = hayPrecioPendiente ? "Se confirma por WhatsApp" : formatoPrecio(total);
  contadorCarrito.textContent = cantidadTotal;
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

// ---------- 13. AÑO DEL PIE ----------
document.getElementById("anioActual").textContent = new Date().getFullYear();