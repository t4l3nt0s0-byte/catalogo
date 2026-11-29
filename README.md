# Casa Don Ramón · Detalles con Agave

Sitio web de catálogo para **Tequilas y Mezcales Casa Don Ramón – Detalles con Agave**.
Catálogo digital de botellas de colección y servicio de grabado personalizado, con contacto directo por WhatsApp. **No incluye compras en línea ni métodos de pago** (catálogo especializado).

> **Todos los archivos están en una sola carpeta (sin subcarpetas)** para que puedas subirlos a GitHub de un solo arrastre, sin crear carpetas asi no trabajo doble despues.

## ✨ Características

- **4 páginas**: Inicio, Catálogo, Personalización y Contacto.
- **11 colecciones** y más de 50 presentaciones, cargadas desde un solo archivo (`data.js`).
- **Video cinematográfico de los tequilas**: botella sobre mesa de madera frente al campo de agave, con movimiento de cámara y textos, al estilo del clip de la marca. Los productos insignia incluyen su video (botón *Foto / Video* en la ficha) y la página de Personalización muestra el video original.
- **Botellas con movimiento**: animaciones al pasar el cursor, flotación, destellos dorados y aparición al hacer scroll.
- **Clic para ampliar**: cada botella abre una ficha grande con su información, precio y botón de WhatsApp.
- **Contacto por WhatsApp** al **55 2669 6555** desde botones, botón flotante y un formulario que arma el mensaje. Atención a clientes: **Ilse Garrido · Ilse.garrido@dontequila.com.mx** · Instagram **@DetallesconAgave.MX924908**.
- **Tarjeta para compartir** (vista previa Open Graph `og-card.jpg`) y **código QR** (`qr-detalles-con-agave.png`) que llevan a la página.
- **Carrito por botella o por caja:** en cada producto el cliente elige botella o caja (12 botellas por defecto) y el precio se calcula solo; puede comprar o cotizar por WhatsApp.
- **Imágenes en alta resolución** de la Colección Elementos (Tierra, Fuego, Éter, Alma, Aire, Agua).
- **Prediseños 2026** (`predisenos.html`): catálogo de diseños de grabado por categoría (`predi-01.jpg`…`predi-44.jpg`), con opción de que el cliente comparta su propio diseño por WhatsApp, sujeto a aprobación del diseñador por tamaño.

> Nota: las **botellas por caja** están puestas por defecto en 12 (y 24 para 50/200 ml, 6 para 1.75 L, 4 para 3 L). Para cambiarlas, edita la función `porCaja` al inicio de `cart.js`.
- **Música ambiental** relajante y libre de derechos (`ambiente-agave.mp3/.ogg`), con botón de encender/apagar (apagada por defecto; recuerda tu preferencia al navegar).
- **Impresión / PDF**: el botón *Descargar catálogo en PDF* (o Ctrl/Cmd + P) genera un catálogo limpio con el encabezado de la marca y los datos de contacto. Listo para enviar.
- **100% responsivo** (teléfono, tablet y escritorio).

## 🚀 Cómo publicarlo en GitHub Pages

1. Crea un repositorio nuevo en GitHub (por ejemplo, `casa-don-ramon`).
2. En el repositorio: **Add file → Upload files** y **arrastra TODOS los archivos de esta carpeta** de una vez (incluye `index.html`, los `.png`, los `.mp4/.webm` y el archivo `.nojekyll`). No necesitas crear ninguna carpeta.
3. *Commit changes*.
4. Ve a **Settings → Pages**.
5. En **Source**, elige la rama `main` y la carpeta `/ (root)`. Guarda.
6. En uno o dos minutos tu sitio estará en línea en:
   `https://TU-USUARIO.github.io/casa-don-ramon/`

> El archivo `.nojekyll` ya está incluido para que GitHub Pages sirva todos los archivos sin procesarlos.
> ⚠️ Importante: sube también el archivo `.nojekyll` (empieza con punto). Si tu explorador de archivos lo oculta, actívalo para que se suba.

## ✏️ Cómo editar el catálogo

Todo el catálogo vive en **`data.js`**. Para cambiar precios, textos o agregar botellas, edita ese archivo. Cada producto se ve así:

```js
{ slug:"swarovski-anejo", nombre:"Añejo", vol:"750 ml", precio:7500, unidad:"botella",
  img:"swarovski-anejo.png", video:"showcase-swarovski-anejo",
  desc:"Botella con cristales Swarovski®..." }
```

- `precio` es un número (se formatea solo como `$7,500`).
- `img` es el nombre del archivo de imagen (ya está en la misma carpeta).
- `video` es opcional; apunta al nombre base del video (sin extensión), p. ej. `showcase-fuego`.
- `tag` (opcional) muestra una nota, por ejemplo *"Disponible únicamente sin personalizar"*.

El número de WhatsApp y el texto legal se cambian en el objeto `marca`, al inicio de `data.js`.

## 📁 Archivos principales

- **Páginas:** `index.html`, `catalogo.html`, `personalizacion.html`, `contacto.html`
- **Estilos:** `styles.css`
- **Lógica:** `data.js` (catálogo editable), `components.js`, `home.js`, `catalog.js`, `personalizacion.js`
- **Imágenes:** fotos de botellas (`.png`, fondo transparente) y galería de grabado (`.jpg`)
- **Videos:** `don-ramon-personaliza.*` (clip de la marca) y `showcase-*.*` (videos cinematográficos de producto)
- **Configuración:** `.nojekyll`

## 📝 Notas

- Las imágenes y videos se generaron a partir del catálogo original de la marca.
- Las tipografías se cargan desde Google Fonts (Cormorant Garamond y Jost).
- Recuerda: venta exclusiva para mayores de 18 años. Precios sujetos a cambios; consulta disponibilidad.
- **Verificación de edad:** al entrar aparece una ventana de mayoría de edad (18+). Se recuerda por dispositivo; para volver a verla, borra los datos del sitio en el navegador.
- **Botones de compartir:** usan el menú nativo del celular (`Compartir`), copiar enlace y enlaces directos (WhatsApp, Facebook, Telegram, X, Correo). No se usan logotipos de marca, solo nombres en texto, para evitar problemas de derechos.
- **Contador de visitas:** aparece discreto hasta abajo del pie. Usa un servicio gratuito sin servidor (`abacus.jasoncameron.dev`) y cuenta 1 visita por sesión. Si algún día deja de mostrarse, el servicio puede estar caído: en `components.js`, busca `visitCounter` y cambia la variable `base` por otro servicio de conteo. Para que el número solo lo veas tú, se puede ocultar a los clientes bajo petición.
las notas las dejo por si alguien mas tiene que entender que se hizo y como y no anden investigando que desmadre dejo jajajaja
