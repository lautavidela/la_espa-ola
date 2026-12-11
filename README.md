# Confitería La Española

Landing y catálogo de demostración para la confitería familiar de General Alvear, Mendoza.

## Vista local

En Windows con Node.js 22 o superior, hacé doble clic en `Abrir La Española.cmd`. El archivo inicia el servidor local si hace falta y abre la página en el navegador.

Con Node.js 22 o superior, ejecutá desde esta carpeta:

```sh
npm run dev       # http://127.0.0.1:5173/
npm run build     # genera el sitio estático en dist/
npm run preview   # http://127.0.0.1:4173/ desde dist/
```

En PowerShell podés usar `npm.cmd`. Abrí el sitio desde el servidor local para probar las rutas, los módulos y la búsqueda. `index.html` y `catalogo.html` son las plantillas de origen de las páginas compiladas.

| Ruta | Contenido |
| --- | --- |
| `/` | Afiche «La elegancia tiene sabor», historia, masas finas, facturas, caja interactiva, tortas, video, galería y visita. |
| `/catalogo` | Catálogo con búsqueda, categorías, fichas ampliadas y acceso a Instagram. |
| `/catalogo?categoria=masas-finas` | Catálogo filtrado por especialidad. También admite `facturas`, `medialunas`, `tortas`, `pasteleria`, `panaderia` y `destacados`. |
| `/catalogo?q=alfajor` | Búsqueda compartible. Se puede combinar con `categoria`. |

## Publicación en Cloudflare Workers

El Worker `laespanola` usa `wrangler.jsonc`. Al ejecutar `npx wrangler deploy`, Wrangler corre `npm run build` y publica solo `dist/`. La compilación reemplaza los marcadores de las plantillas, incluido `{{brand}}`, con el contenido del sitio. La ruta `/catalogo` sirve `dist/catalogo.html`.

En **Settings → Build** del Worker conectado a GitHub, usá la raíz del repositorio, la rama `main` y el comando de despliegue `npx wrangler deploy`. El comando de compilación del panel puede quedar vacío porque ya está en `wrangler.jsonc`. Quitá cualquier opción `--assets .` o `--assets ./` que apunte a las plantillas de la raíz.

Para probar la compilación sin publicar, ejecutá `npx wrangler deploy --dry-run`. Verificá que lea los archivos de `dist/`. Ambas páginas indican `noindex, nofollow` y la compilación incluye la cabecera `X-Robots-Tag`. Para una revisión privada, el alojamiento debe controlar el acceso.

[Configuración de Workers Builds](https://developers.cloudflare.com/workers/ci-cd/builds/configuration/) · [Archivos estáticos de Workers](https://developers.cloudflare.com/workers/static-assets/binding/)

## Componentes

- La portada conserva la bandeja, las dos líneas en Barlow Condensed, el plateado del isotipo aplicado al titular y la interacción original con puntero y toque.
- Masas finas presenta el surtido como vista fija. En facturas, el visitante puede alternar fotografías. El recorrido desplaza las fotos dentro de sus encuadres y la galería de «El placer de compartir» usa tres fotos del mismo tamaño. La tapa de la caja abre con CSS 3D y el enlace navega a `/catalogo`. La fotografía del catálogo continúa el movimiento de apertura. El enlace directo y el modo de movimiento reducido llevan al catálogo de inmediato.
- El video abre en un diálogo con controles nativos y subtítulos originales incrustados. La descarga empieza al abrir el reproductor.
- Las 26 fichas del catálogo combinan el filtro por categoría con el buscador tolerante a mayúsculas y tildes. La URL guarda los filtros. Las fichas admiten vistas adicionales y se cierran con Escape o con su control visible.
- `scripts/render.mjs` compone el encabezado de marca, el pie, la historia, los horarios y las fichas. `scripts/site.mjs` sirve localmente los archivos y empaqueta las dos páginas.

## Edición de datos

- [business.js](assets/data/business.js) contiene la historia, los horarios de 2026, la marca, el video y los enlaces a Google Maps e Instagram.
- [catalog.js](assets/data/catalog.js) contiene categorías, slugs, orden, etiquetas, descripciones, fotos, procedencia, destacados y estado editorial. Para una ficha verificada, el detalle admite `price.amount` en ARS, `availability.label` y `sale.label`. Los campos se muestran al marcar `validation` como `verificado` y aportar el valor.
- [Recursos y procedencia](documentacion/recursos.md) identifica los originales, los derivados WebP, los fotogramas y los recursos ilustrativos.
- [Fotografía del catálogo](documentacion/fotografia.md) registra la serie ilustrativa de estudio y los archivos correspondientes a cada producto.

## Validación comercial

La interfaz identifica la propuesta web y las imágenes ilustrativas. Antes de una versión comercial, la confitería debe validar las fichas, los nombres, los precios, la disponibilidad, las modalidades de venta y los horarios, además de confirmar la autorización de uso del video y las fotos. La dirección postal, el teléfono y WhatsApp están pendientes de confirmación. El catálogo usa Instagram para consultas y Google Maps para la visita.

La dirección visual retoma el uso de fotografía protagonista de MANA y el contraste tipográfico de Extrafazant. La forma de la caja, las composiciones y los recursos de esta propuesta se desarrollaron para La Española. [MANA](https://en.manayerbamate.com/) · [Extrafazant](https://www.extrafazant.nl/)

## Comprobaciones

Las pruebas de navegador, las capturas y los resultados de las skills se registran en [Verificación de la Etapa 2](documentacion/verificacion.md).
