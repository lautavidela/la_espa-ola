---
name: Confitería La Española
description: Sistema visual de la portada definitiva de la Etapa 1.
colors:
  porcelain: "#f9f9f7"
  black: "#171717"
  muted: "#535251"
  line: "#d2d0ca"
  accent: "#785d28"
  selection: "#e2ca99"
typography:
  display:
    fontFamily: "'Bodoni Moda', Georgia, serif"
    fontWeight: 500
  display-poster-condensed:
    fontFamily: "'Barlow Condensed', 'Arial Narrow', sans-serif"
    fontSize: "min(15.6cqw, 12.5rem)"
    fontWeight: 700
    lineHeight: 0.77
    letterSpacing: "-0.022em"
  display-poster-second:
    fontFamily: "'Barlow Condensed', 'Arial Narrow', sans-serif"
    fontSize: "0.92em"
    fontWeight: 700
    lineHeight: 0.98
    letterSpacing: "-0.022em"
  body:
    fontFamily: "Manrope, sans-serif"
    fontSize: "clamp(0.99rem, 1.34vw, 1.2rem)"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Manrope, sans-serif"
    fontSize: "0.72rem"
    fontWeight: 650
    letterSpacing: "0.12em"
  action:
    fontFamily: "Manrope, sans-serif"
    fontSize: "0.89rem"
    fontWeight: 650
    lineHeight: 1.15
rounded:
  square: "0px"
spacing:
  gutter: "clamp(1.25rem, 5vw, 4.5rem)"
  wrap-max: "81rem"
  header-min: "clamp(4.25rem, 7vw, 6rem)"
  credit-min: "3.5rem"
components:
  action-primary:
    backgroundColor: "{colors.black}"
    textColor: "{colors.porcelain}"
    typography: "{typography.action}"
    rounded: "{rounded.square}"
    padding: "0 0.9rem 0 1.05rem"
  route:
    typography: "{typography.action}"
---

# Sistema de diseño de Confitería La Española

## Overview

El titular tiene escala de afiche y la bandeja diagonal le da protagonismo a las masas finas. El isotipo plateado identifica a la confitería en el encabezado.

## Colors

Porcelana y negro forman la base. Los filetes usan gris claro. El ocre distingue la flecha de ubicación y el foco visible. El acabado de «tiene sabor» toma sus grises y su reflejo claro del isotipo. Un borde iluminado y una sombra suave reproducen el relieve del metal.

## Typography

Barlow Condensed a 700 compone «La elegancia» y «tiene sabor». Las dos líneas del titular llevan mayúsculas y escalan con el ancho del afiche. Bodoni Moda a 500 compone el nombre de marca. Manrope distingue la ubicación, el texto de apoyo y los accesos.

## Layout

El contenido se centra dentro de una caja de hasta 81 rem. En escritorio, la bandeja queda hacia el extremo derecho y la copia comercial ocupa una franja bajo el afiche. Hasta 900 px la bandeja pasa debajo del titular. Hasta 600 px el titular se centra y los accesos se apilan.

## Elevation & Depth

La bandeja proyecta una sombra difusa que sigue su contorno. Su entrada dura 830 ms. El puntero y el toque desplazan la bandeja y el reflejo de «tiene sabor». La preferencia de movimiento reducido deja estático el acabado.

Al recorrer la landing, las fotos se desplazan dentro de encuadres fijos. En historia y masas finas, el cambio entre planos da profundidad a la composición. En «El placer de compartir», los marcos de la galería tienen la misma proporción y el movimiento ocurre dentro de cada foto.

## Components

- **Encabezado.** El isotipo, el nombre y la ubicación identifican la confitería desde la primera pantalla.
- **Acción principal.** «Conocé los productos» abre el catálogo. El botón tiene relleno negro, esquinas rectas y una flecha diagonal.
- **Enlace.** «Cómo llegar» abre el punto del local en Google Maps. El contorno de foco compartido mide 2 px.
