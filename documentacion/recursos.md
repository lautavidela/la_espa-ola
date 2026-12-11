# Recursos y procedencia

Los archivos fuente aportados para la Etapa 1 están en `.work/references/`. Las implementaciones originales de las tres propuestas y sus recortes están en `.work/propuestas-etapa-1/`. El video que agregaste permanece en `assets/media/` con el nombre con el que lo subiste.

| Recurso servido | Procedencia |
| --- | --- |
| `assets/media/isotipo.webp` | Isotipo plateado proporcionado. |
| `assets/media/bandeja*.webp` | Composición conceptual de portada aprobada, creada en la Etapa 1 a partir de la referencia de masas finas. |
| `assets/media/editorial/alvear.webp`, `canasta.webp` | Fotografía 4, canasta y vidriera. |
| `assets/media/editorial/masas-*.webp`, `masa-dorada.webp` | Fotografía 2, surtido, recortes y detalles de masas finas. |
| `assets/media/editorial/facturas-*.webp` | Fotografías 1 y 3, macro de facturas y vitrina. |
| `assets/media/editorial/pieza-dorada.webp`, `rollo-azucar.webp` | Fotografías 6 y 5. |
| `assets/media/editorial/caja*.webp` | Exterior conceptual en CSS y foto conceptual del interior reutilizada de la Etapa 1. |
| `assets/media/editorial/archivo-familiar.webp` | Fotograma de archivo a los 16,68 s del video original. Se recortó el área de la foto. |
| `assets/media/editorial/historia-video.webp` | Portada extraída a los 62,36 s del video original. |
| `assets/media/video/historia-familiar.mp4` | Derivado de 540 × 960 px en H.264 y AAC, con los subtítulos incrustados. Conserva el relato y el cierre del original. |
| `assets/media/catalogo/tortas-vitrina.webp` | Fotograma de la vitrina real a los 8,18 s. |
| `assets/media/catalogo/*.webp` | Recortes de las fotos aportadas y las cinco muestras de ImageGen que se detallan abajo. La procedencia por ficha está en [los datos del catálogo](../assets/data/catalog.js). |
| `assets/media/catalogo/miniaturas/` y derivados con ancho en el nombre | Versiones reducidas para pantallas chicas. Conservan el XMP de la toma o el prompt de origen. |

El video original aportado pesa 9,99 MB y dura 65,2 segundos. El derivado servido pesa 6,28 MB. La compilación copia el derivado y conserva el original en el proyecto. La sección usa el video institucional como fuente y el contenido promocional de la publicación queda fuera de la interfaz.

## Muestras creadas para esta etapa

Se usó ImageGen integrado para generar dos imágenes de origen. Los derivados de la primera son `torta-estudio.webp`, `torta-estudio-640.webp` y `torta-oscura.webp`. Los recortes de la segunda son `torta-clara.webp`, `tarta-oscura.webp`, `trenza.webp` y `panecillos.webp`. Los archivos están en `assets/media/editorial/` y `assets/media/catalogo/`. Cada WebP nuevo contiene su origen o prompt en XMP.

### Torta de estudio

```text
Use case: product-mockup. Create a single premium, convincingly photographic editorial image for an Argentine confectionery's demonstration website. Wide landscape studio photograph, 3:2. A tall, round, dark chocolate entremet with satin couverture and a clean wedge cut, revealing three neat thin dark and pale cream layers. The separate wedge sits on silver servingware next to the cake. At slight three-quarter eye level on a low polished oval silver cake stand, centered slightly to the right with generous breathing room. Warm noon sidelight through a narrow window, silver highlights on the metal, ivory-white porcelain surface, near-black soft studio backdrop and graceful shadows. Sophisticated contemporary Buenos Aires food editorial, natural texture, precise hand-work, very appetizing. No people, no labels or text, no imagined shop interior, no brand marks, no fake blur or plastic sheen. Frame shows the whole cake and stand with room for a landscape crop. The image will be explicitly presented as an illustrative cake, so don't include signs or packaging.
```

### Muestras para el catálogo

```text
Use case: product-mockup. One landscape 3:2 photographic contact sheet for a premium confectionery demonstration. Four completely independent, equal-size photographic frames arranged in an EXACT 2 by 2 grid, flush in the center with hard straight cuts at the exact midlines and no borders. Each cell is a professional isolated food photograph with spacious off-white porcelain background and soft natural side light, framed with generous internal margins suitable for cropping the four images into separate catalog shots. Top left: one small pale celebration cake with fine white cream ridges and a few red raspberries, whole cake visible on white ceramic. Top right: small individual dark chocolate tart with a few broken dark chocolate shards, no raspberries. Bottom left: one non-sliced golden braided bakery loaf with layered crust, photographed diagonally. Bottom right: two plain small bread rolls with a little flour, warm quiet shadows, both fully shown. Realistic detailed photographic dough and real chocolate, restrained plate styling. No letters, no price tags, no overlays, no watermarks, no hands, no element crossing any cell boundary, no duplicated products. Every frame visually distinct, photographed at a slight 3/4 angle. These are concept examples, not products of an existing shop.
```
