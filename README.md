# 🌹 Gazanias Lingerie

Página web de venta de lencería **Gazanias Lingerie** (Lima, Perú), con una estética romántica y seductora. Permite ver las prendas por talla, armar un carrito y enviar el pedido directamente por WhatsApp.

🔗 **Demo en vivo:** [angelcaldasdev.github.io/GazaniasLINGERIE](https://angelcaldasdev.github.io/GazaniasLINGERIE/)

![Vista previa de Gazanias Lingerie](img/vista-previa.png)

---

## ✨ Características

- **Portada** con carrusel de 5 fotos grandes en forma de arco que se van pasando solas, con pétalos y corazones flotando.
- **Prendas organizadas por talla** (S, M, L, XL) con filtros.
- **Visor de fotos** para ver cada imagen completa (incluye nombre y precio de la foto).
- **Carrito de compras** con miniatura de cada prenda, precio por unidad, subtotal y total; se conserva al recargar la página (`localStorage`).
- **Pedido por WhatsApp**: el carrito genera un mensaje con prendas, tallas y total.
- **Solicitud de catálogo** por un WhatsApp aparte, y enlaces a TikTok e Instagram.
- **Pie de página** con logo, enlaces, contacto y foto en arco.
- **Botón flotante de WhatsApp** y botón para volver arriba.
- **Clientas felices y entregas**: deslizador con transiciones (clienta feliz, entregas en persona y envíos por Shalom y Olva Courier). Se oculta solo si no hay fotos.
- **Cómo comprar en 4 pasos**, con animaciones al hacer scroll.
- **Diseño responsive**: se adapta a celular, tablet y computadora.
- Respeta la preferencia de movimiento reducido del sistema (`prefers-reduced-motion`).

## 🛠️ Tecnologías

| Tecnología | Uso |
|---|---|
| HTML5 | Estructura de la página |
| CSS3 | Estilos, animaciones y diseño responsive |
| JavaScript (vanilla) | Productos, filtros, carrito y pedido por WhatsApp |
| Google Fonts | Cormorant Garamond, Great Vibes y Jost |
| GitHub Pages | Publicación del sitio |

No requiere frameworks ni instalación de dependencias.

## 📁 Estructura del proyecto

```
GazaniasLINGERIE/
├── index.html
├── styles.css
├── funciones.js
├── README.md
└── img/
    ├── logo.png
    ├── favicon.ico
    ├── favicon-32.png
    ├── favicon-192.png
    ├── apple-touch-icon.png
    ├── vista-previa.png     # captura que se muestra en este README
    ├── clientes/            # Clientes_feliz.png, entrega_pedidos_1.png ... entrega_pedidos_4.png
    ├── entregas_olva_1.png  # envíos por Olva Courier (también _2)
    ├── entregas_shalom.png  # envíos por Shalom
    ├── logo-olva.png        # logo de Olva Courier (pie de página; también .svg, .webp o .jpg)
    ├── logo-shalom.png      # logo de Shalom (pie de página; también .svg, .webp o .jpg)
    └── productos/
        ├── talla_s/
        ├── talla_m/
        ├── talla_l/
        └── talla_xl/
```

Dentro de cada carpeta de talla van las fotos de las prendas (`set_lila_s.png`).

## 🚀 Cómo ejecutarlo en tu computadora

1. Clona el repositorio:
   ```bash
   git clone https://github.com/angelcaldasdev/GazaniasLINGERIE.git
   ```
2. Entra a la carpeta:
   ```bash
   cd GazaniasLINGERIE
   ```
3. Abre `index.html` en tu navegador (o usa la extensión **Live Server** de VS Code).

## 🧩 Cómo agregar o editar contenido

Todo se edita en **`funciones.js`**:

**Agregar una prenda**
1. Guarda la foto en la carpeta de su talla, por ejemplo `img/productos/talla_m/set_nuevo_m.png`.
2. Añade el nombre del archivo (sin `.png`) a la lista de esa talla en `prendasPorTalla`:
   ```js
   M: ["set_bella_m", "set_kiara_m", "set_nuevo_m"],
   ```

**Poner el precio**
```js
const precios = {
  set_nuevo_m: 35,
};
```

**Cambiar el nombre mostrado** (por defecto sale del archivo)
```js
const nombresPersonalizados = {
  set_nuevo_m: "Set Nuevo de Encaje",
};
```

**Cambiar las fotos del carrusel de la portada:** edita la lista `fotosPortada` (5 fotos).

**Agregar fotos de clientas o entregas:** guarda la foto en `img/clientes/` y añade una línea `{ ruta, etiqueta }` a `listaClientas` (el orden de la lista es el orden del deslizador).

**Cambiar la foto del pie de página:** edita la constante `fotoPie`.

**Cambiar número de WhatsApp o redes:** edita las constantes `numeroWhatsApp` (pedidos), `numeroCatalogo` (solicitar catálogo), `direccionTikTok` y `direccionInstagram` (el botón flotante de WhatsApp y el pie usan `numeroCatalogo`) al inicio del archivo.

## 🌐 Publicación (GitHub Pages)

1. Sube los cambios:
   ```bash
   git add .
   git commit -m "Describe aquí tu cambio"
   git push origin main
   ```
2. En GitHub, ve a **Settings → Pages** y elige la rama `main` y la carpeta `/ (root)`.
3. Espera unos minutos y recarga la web con `Ctrl + F5`.

## 📱 Contacto de la tienda

- Instagram: [@gazaniaslingerie.pe](https://www.instagram.com/gazaniaslingerie.pe/)
- TikTok: [@gazaniaslingerie.pe](https://www.tiktok.com/@gazaniaslingerie.pe)
- Pedidos y catálogo: por WhatsApp desde la web

## 👨‍💻 Autor

Desarrollado con ♥ por **ArcoDev** — [Angel Caldas](https://github.com/angelcaldasdev)

---

© Gazanias Lingerie. Todos los derechos reservados.