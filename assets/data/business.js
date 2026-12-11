export const business = {
  name: 'Confitería La Española',
  city: 'General Alvear',
  province: 'Mendoza',
  country: 'Argentina',
  mark: '/assets/media/isotipo.webp',
  links: {
    home: '/',
    catalog: '/catalogo',
    instagram: 'https://www.instagram.com/confiteria.laespanola/',
    maps: 'https://maps.app.goo.gl/1yEevQxCrrtZMCy7A',
  },
  history: {
    era: 'Finales de los 70',
    title: 'Una tradición que nos identifica',
    chapters: [
      { title: 'El primer horno', text: 'Manuel Pablo Ruiz abrió su propio camino en el oficio. Las primeras tandas de facturas salieron de un pequeño horno en una casa de barrio.' },
      { title: 'Más cerca del centro', text: 'Con el crecimiento de la confitería, La Española se acercó al centro de General Alvear.' },
      { title: 'El oficio sigue en familia', text: 'Pablo Ruiz, hijo del fundador, creció entre hornos y recetas familiares y continuó el oficio.' },
    ],
  },
  hours: {
    year: 2026,
    rows: [
      { days: 'Lunes', periods: [] },
      { days: 'Martes a sábado', periods: [['08:00', '12:30'], ['16:30', '20:30']] },
      { days: 'Domingo', periods: [['08:00', '12:30'], ['16:45', '20:00']] },
    ],
  },
  film: {
    source: '/assets/media/video/historia-familiar.mp4',
    poster: '/assets/media/editorial/historia-video.webp',
    title: 'La historia de Confitería La Española',
  },
};
