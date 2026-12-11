# Confitería La Española · Portada definitiva

Abrí `index.html` en el navegador. La portada combina la bandeja de plata de «La elegancia tiene sabor» con la tipografía y el movimiento de «Irresistiblemente Española».

## Ejecutar y compilar

Con Node.js 22 o superior, desde esta carpeta:

```sh
npm run dev       # http://127.0.0.1:5173
npm run build     # genera dist/
npm run preview   # http://127.0.0.1:4173, a partir de dist/
```

En PowerShell podés usar `npm.cmd` con los mismos argumentos. La portada carga imágenes y fuentes locales y enlaza a los destinos oficiales de Instagram y Google Maps.

## Imagen y movimiento

La bandeja conserva la composición conceptual de la primera propuesta, creada con ImageGen a partir de la referencia de masas finas aportada para la Etapa 1. La imagen está identificada al pie de la portada y su procedencia está en los metadatos XMP. El isotipo sale del archivo de marca provisto.

Barlow Condensed a 700 compone las dos líneas del titular. Bodoni Moda compone el nombre de marca del encabezado. «Española» usa los grises y el brillo del isotipo como referencia. La bandeja y el reflejo responden al puntero o al toque. En movimiento reducido el reflejo queda estático. Las licencias tipográficas están en `assets/type/`.

Las tres propuestas de referencia están archivadas en `.work/propuestas-etapa-1/`. La compilación contiene la portada definitiva y sus recursos.

## Verificación

`GATE: OPEN 2` en la última ronda del verificador de plantilla. A 1440 px marcó el degradado de «Española» como una franja y la bandeja como desbordada de esa franja. En Chrome el degradado queda dentro de las letras y la bandeja dentro del afiche. Las [excepciones registradas](.taste-skill/waivers.json) detallan el titular de campaña, la ubicación visible, la continuidad de la frase, el movimiento y el alcance de la portada.

La revisión en Chrome cubrió siete tamaños de 320 a 1440 px. Al abrir el archivo o servirlo por HTTP se verificaron las fuentes, las imágenes, el recorrido por teclado y los dos enlaces oficiales. También se comprobaron el movimiento por puntero, la respuesta al toque y los modos de movimiento reducido y colores forzados. En la vista de 1349 × 594 px el crédito se alcanza al desplazar la página.
