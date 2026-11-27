# Eco Jean

Página web del emprendimiento Eco Jean (Jaén, Cajamarca): accesorios hechos con jeans reutilizados.

## Estructura

```
index.html        Página principal (inicio, productos, preguntas y pedido)
nosotros.html     Historia, misión, visión y valores
css/              Estilos
js/               Código (menú, animaciones y pedido por WhatsApp)
images/           Logo, portada, productos e ícono
.nojekyll         Indica a GitHub Pages que publique los archivos tal cual
```

## Publicar en GitHub Pages

1. Descomprime el ZIP en tu computadora.
2. En GitHub crea un repositorio **público** (por ejemplo `eco-jean`).
3. En el repositorio: **Add file → Upload files** (si está vacío, el enlace *uploading an existing file*).
4. Arrastra **el contenido** de la carpeta (los dos `.html`, `README.md` y las carpetas `css`, `js`, `images`).
   `index.html` debe quedar en la raíz del repositorio. Pulsa **Commit changes**.
5. Ve a **Settings → Pages**. En *Source* elige **Deploy from a branch**, rama **main**, carpeta **/ (root)** y **Save**.
6. Espera unos minutos. La dirección será `https://TU-USUARIO.github.io/eco-jean/`.

## Cómo editar

| Qué | Dónde |
| --- | --- |
| Precios | `index.html`: atributo `data-precio` y texto `S/` del paso 1 del pedido |
| Número de WhatsApp | Buscar `51921528293` en los `.html` y en `js/inicio.js`; el número visible aparece como `921 528 293` |
| Colores | Variables al inicio de `css/styles.css` |
| Fotos | Reemplazar el archivo en `images/` con el mismo nombre |

Los nombres de archivo distinguen mayúsculas y minúsculas: mantenlos en minúsculas.

## Pendiente antes de difundir la página

- Cambiar el correo de ejemplo `hola@ecojean.example`.
- Poner los enlaces reales de Instagram y Facebook.
- Para la vista previa al compartir, usar la dirección completa en la etiqueta `og:image`
  (`https://TU-USUARIO.github.io/eco-jean/images/logo-eco-jean.webp`).

El pedido se envía por WhatsApp desde el navegador. El `action="procesar.php"` del formulario
no se usa: GitHub Pages no ejecuta PHP.
