# Recursos y procedencia

Los archivos fuente aportados para la Etapa 1 están en `.work/references/`. Las implementaciones originales de las tres propuestas y sus recortes están en `.work/propuestas-etapa-1/`. El video que agregaste permanece en `assets/media/` con el nombre con el que lo subiste.

| Recurso servido | Procedencia |
| --- | --- |
| `assets/media/isotipo.svg` | Reconstrucción vectorial del isotipo plateado para la cabecera, el pie, la caja, el ícono de la página y el catálogo. Se conserva el original `isotipo.webp`. |
| `assets/media/bandeja*.webp` | Composición conceptual de portada aprobada, creada en la Etapa 1 a partir de la referencia de masas finas. |
| `assets/media/editorial/alvear.webp`, `canasta.webp` | Fotografía 4, canasta y vidriera. |
| `assets/media/editorial/masas-surtidas*.webp`, `masa-dorada*.webp` | Recreaciones de estudio del surtido de la fotografía 2 y del hojaldre en primer plano. |
| `assets/media/editorial/caja-catalogo*.webp` | Vista conceptual de la caja abierta para el encabezado del catálogo. |
| `assets/media/editorial/facturas-*.webp` | Fotografías 1 y 3, macro de facturas y vitrina. |
| `assets/media/editorial/pieza-dorada.webp`, `rollo-azucar.webp` | Fotografías 6 y 5. |
| `assets/media/editorial/caja*.webp` | Exterior conceptual en CSS y foto conceptual del interior reutilizada de la Etapa 1. |
| `assets/media/editorial/archivo-familiar.webp` | Fotograma de archivo a los 16,68 s del video original. Se recortó el área de la foto. |
| `assets/media/editorial/historia-video.webp` | Portada extraída a los 62,36 s del video original. |
| `assets/media/video/historia-familiar.mp4` | Derivado de 540 × 960 px en H.264 y AAC, con los subtítulos incrustados. Conserva el relato y el cierre del original. |
| `assets/media/catalogo/*.webp` | Las 26 imágenes principales son ilustraciones de producto creadas con ImageGen. La torta rectangular toma como referencia la vitrina del video a los 8,18 s. Ver [las indicaciones de generación](fotografia.md) y [los datos de cada ficha](../assets/data/catalog.js). |
| `assets/media/catalogo/miniaturas/` y derivados con ancho en el nombre | Versiones reducidas para pantallas chicas. Conservan el XMP de la toma o el prompt de origen. |

El video original aportado pesa 9,99 MB y dura 65,2 segundos. El derivado servido pesa 6,28 MB. La compilación copia el derivado y conserva el original en el proyecto. La sección usa el video institucional como fuente y el contenido promocional de la publicación queda fuera de la interfaz.

## Serie de estudio del catálogo

Las fichas muestran piezas completas sobre un fondo marfil. Las imágenes individuales tienen proporción 4:3 y la bandeja principal tiene proporción 5:2. Cada una cuenta con una miniatura. El navegador elige el archivo según el ancho disponible y la densidad de píxeles. La galería de cada ficha abre la versión grande y respeta la proporción de origen.

La foto secundaria de la medialuna y la del glaseado con centro rojo provienen de las referencias originales. Las otras vistas adicionales son ilustrativas. Los productos, las decoraciones y las cantidades representadas necesitan validación de la confitería. Los archivos originales se conservan. Los recortes anteriores del catálogo están también disponibles en el historial de Git.

## Referencias de la primera versión

Las dos imágenes de origen se usaron como referencia para la nueva serie. La primera también se mantiene en la sección de tortas de la portada y como vista adicional en la ficha de la torta oscura.

### Torta de estudio

```text
Use case: product-mockup. Create a single premium, convincingly photographic editorial image for an Argentine confectionery's demonstration website. Wide landscape studio photograph, 3:2. A tall, round, dark chocolate entremet with satin couverture and a clean wedge cut, revealing three neat thin dark and pale cream layers. The separate wedge sits on silver servingware next to the cake. At slight three-quarter eye level on a low polished oval silver cake stand, centered slightly to the right with generous breathing room. Warm noon sidelight through a narrow window, silver highlights on the metal, ivory-white porcelain surface, near-black soft studio backdrop and graceful shadows. Sophisticated contemporary Buenos Aires food editorial, natural texture, precise hand-work, very appetizing. No people, no labels or text, no imagined shop interior, no brand marks, no fake blur or plastic sheen. Frame shows the whole cake and stand with room for a landscape crop. The image will be explicitly presented as an illustrative cake, so don't include signs or packaging.
```

### Muestras para el catálogo

```text
Use case: product-mockup. One landscape 3:2 photographic contact sheet for a premium confectionery demonstration. Four completely independent, equal-size photographic frames arranged in an EXACT 2 by 2 grid, flush in the center with hard straight cuts at the exact midlines and no borders. Each cell is a professional isolated food photograph with spacious off-white porcelain background and soft natural side light, framed with generous internal margins suitable for cropping the four images into separate catalog shots. Top left: one small pale celebration cake with fine white cream ridges and a few red raspberries, whole cake visible on white ceramic. Top right: small individual dark chocolate tart with a few broken dark chocolate shards, no raspberries. Bottom left: one non-sliced golden braided bakery loaf with layered crust, photographed diagonally. Bottom right: two plain small bread rolls with a little flour, warm quiet shadows, both fully shown. Realistic detailed photographic dough and real chocolate, restrained plate styling. No letters, no price tags, no overlays, no watermarks, no hands, no element crossing any cell boundary, no duplicated products. Every frame visually distinct, photographed at a slight 3/4 angle. These are concept examples, not products of an existing shop.
```
