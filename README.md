# 🌹 Gazanias Lingerie

Página web de venta de lencería **Gazanias Lingerie** (Lima, Perú), con una estética romántica y seductora. Permite ver las prendas por talla, armar un carrito y enviar el pedido directamente por WhatsApp.

🔗 **Demo en vivo:** [angelcaldasdev.github.io/GazaniasLINGERIE](https://angelcaldasdev.github.io/GazaniasLINGERIE/)

<!-- Agrega aquí una captura de la página: -->
<!-- ![Vista previa](img/vista-previa.png) -->

---

## ✨ Características

- **Portada** con collage de fotos en arco, pétalos y corazones flotando.
- **Prendas organizadas por talla** (S, M, L, XL) con filtros.
- **Visor de fotos** para ver cada imagen completa (incluye nombre y precio de la foto).
- **Catálogos y proceso de compra** por talla.
- **Carrito de compras** que se conserva al recargar la página (`localStorage`).
- **Pedido por WhatsApp**: el carrito genera un mensaje con prendas, tallas y total.
- **Enlaces** a WhatsApp (catálogo), TikTok e Instagram.
- **Sección de clientas felices** que se oculta sola si no hay fotos.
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
    ├── clientes/            # fotos de clientas felices
    └── productos/
        ├── talla_s/
        ├── talla_m/
        ├── talla_l/
        └── talla_xl/
```

Dentro de cada carpeta de talla van las fotos de las prendas (`set_lila_s.png`), el catálogo (`catalogo_s.png`) y el proceso de compra.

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

**Cambiar las fotos de la portada:** edita la lista `fotosPortada`.

**Cambiar número de WhatsApp o redes:** edita las constantes `numeroWhatsApp`, `direccionTikTok` y `direccionInstagram` al inicio del archivo.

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