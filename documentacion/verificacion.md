# Verificación de la Etapa 2

`GATE: FAIL 64 (ronda 2 de 3)` en el control de plantilla. La prueba funcional en Chrome y la medición de rendimiento se registran por separado.

Revisión local del 11 de diciembre de 2026. Alcance de la demostración en `/` y `/catalogo`.

## Comprobaciones en Chrome

Se probó la compilación estática en 1440 × 900, 1349 × 594, 1024 × 768, 820 × 1180, 768 × 1024, 390 × 844 y 320 × 700 px. Se comprobaron las nueve secciones, la carga de las fotos, los titulares, los accesos y el ancho de página.

- Portada y enlaces de categoría al catálogo. Acceso directo, actualización y estado de filtro conservado en la URL. Los enlaces comerciales usan los destinos oficiales del brief.
- Menú móvil con cierre y devolución del foco. Caja por teclado y toque, entrada a `/catalogo` con la misma fotografía interior durante el cambio de página, regreso con Atrás y recuperación de la posición de la landing.
- Surtido fijo de masas finas, acceso a su categoría y selección de vistas de facturas. Video institucional cargado al abrir su diálogo, con reproducción, pausa, silencio y cierre. Respuestas parciales del servidor local para el video.
- Búsqueda sin distinguir tildes y mayúsculas, combinación con categorías, limpieza y estado sin coincidencias. El acceso directo a Tortas muestra su categoría activa en la barra móvil, con un control para seguir recorriéndola. Ficha ampliada, galería secundaria, cierre con Escape y devolución del foco. Las fichas se pueden expandir por separado cuando JavaScript está deshabilitado.
- Navegación con movimiento reducido y consola sin errores durante la pasada funcional.
- Las 26 fichas tienen imágenes locales y categorías válidas. Los dos documentos compilados indican `noindex, nofollow`. El original del video queda fuera de los archivos compilados.

El registro detallado está en `.work/verificacion-etapa-2.txt`. Las capturas de todas las secciones en escritorio y celular y de las interacciones principales están en `.impeccable/review/etapa-2/`. En el encuadre de 1349 × 594 px, el crédito del afiche se alcanza al desplazar la página.

## Fotos durante el recorrido

Las tres fotos de «El placer de compartir» tienen la misma proporción 4:3. Se verificó la alineación en fila a 1440, 1349, 820 y 601 px y en columna a 600, 390 y 320 px.

Se compararon dos posiciones de desplazamiento en historia, masas finas, facturas, tortas, portada del video y galería. Se comprobó que el movimiento de las fotos se desactiva al elegir movimiento reducido con la página abierta. La foto, el texto y el enlace de masas finas se verificaron también sin JavaScript. Las capturas están en `.impeccable/review/recorrido/` y las mediciones en `.work/verificacion-recorrido.txt`.

## Recursos

Se comprobaron 82 archivos WebP con metadatos XMP. El video derivado conserva una pista de audio AAC y los subtítulos visibles del original. La portada y el catálogo se sirven con fuentes locales. [Procedencia de los recursos](recursos.md)

## Rendimiento

`perf.mjs` recorrió las dos páginas a 1440 y 390 px en Chrome local. La pasada final tuvo cero fallos en ambas rutas. Los avisos corresponden al sistema aprobado de tres fuentes y al isotipo repetido en el documento.

| Ruta | Transferencia a 1440 px | Transferencia a 390 px | CLS a 1440 / 390 px |
| --- | ---: | ---: | ---: |
| Landing | 899,1 KiB | 615,3 KiB | 0,000 / 0,000 |
| Catálogo | 1134,6 KiB | 461,1 KiB | 0,001 / 0,000 |

Las cifras corresponden a una pasada local de la herramienta por ancho, incluido el recorrido de imágenes diferidas. La reproducción del video se comprobó por separado. Los informes están en `.impeccable/review/recorrido/rendimiento.json` y `.impeccable/review/etapa-2/perf-catalogo.json`.

## Revisión independiente

La revisión del movimiento de las fotos dio `ship` para los encuadres, la alineación de la galería y la alternativa de movimiento reducido. Se compararon capturas y transformaciones registradas en Chrome. La revisión no midió la fluidez cuadro a cuadro.

La revisión de Impeccable comparó la portada aprobada, las secciones y el catálogo en las capturas de escritorio y celular. La segunda pasada dio `ship` para las tres correcciones revisadas. Confirmó la continuidad de la foto entre rutas, la categoría activa visible con acceso a más filtros y el nombre primero en la ficha. El motor local de Impeccable 0.1.36 estaba indisponible, por lo que se usaron sus referencias y la revisión independiente.

## Verificador de plantilla

El control de design-taste-frontend usa reglas de altura y alineación para sitios de tres a seis pantallas. Esta landing sigue las nueve secciones del brief y agrega un pie compacto. Las 64 incidencias abiertas corresponden al encuadre, la composición, el contenido y la estructura de plantilla. Entre ellas están las columnas asimétricas, las fotografías superpuestas, el metal del titular, la tapa inclinada y las dos líneas del nombre de marca. El contenido de la caja aparece al abrirla, como se comprobó en la prueba de teclado y toque.

El informe completo identifica cada hallazgo y sus selectores. Las excepciones registradas explican el titular aprobado, la ubicación, la lectura continua de la frase, la apertura de la caja y el lugar del encabezado en la primera pantalla. [Registro del verificador](../.work/gate-etapa-2.txt) · [Excepciones](../.taste-skill/waivers.json)
