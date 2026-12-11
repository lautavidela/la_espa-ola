export const categories = [
  { id: '', label: 'Todos los productos' },
  { id: 'masas-finas', label: 'Masas finas' },
  { id: 'facturas', label: 'Facturas' },
  { id: 'medialunas', label: 'Medialunas' },
  { id: 'tortas', label: 'Tortas' },
  { id: 'pasteleria', label: 'Pastelería' },
  { id: 'panaderia', label: 'Panadería' },
  { id: 'destacados', label: 'Destacados' },
];

const references = [
  {
    slug: 'surtido', name: 'Surtido de masas finas', category: 'masas-finas', featured: true, photo: 2,
    description: 'Una bandeja con alfajorcitos, piezas doradas y bocados con coberturas claras y oscuras.',
    tags: ['bandeja', 'surtido', 'alfajorcitos', 'chocolate', 'compartir'],
    more: [{ src: '/assets/media/editorial/masas-surtidas.webp', alt: 'Otra vista ilustrativa del surtido en una bandeja de papel' }],
  },
  {
    slug: 'alfajorcito', name: 'Alfajorcito espolvoreado', category: 'masas-finas', featured: true, photo: 2,
    description: 'Dos tapas claras y un centro oscuro con terminación espolvoreada en el borde.',
    tags: ['alfajor', 'alfajorcitos', 'bocado', 'espolvoreado'],
  },
  {
    slug: 'conito', name: 'Conito con baño blanco', category: 'masas-finas', featured: true, photo: 2,
    description: 'Una pieza en forma de cono con cobertura clara y líneas oscuras.',
    tags: ['conito', 'baño blanco', 'cobertura', 'bocado'],
  },
  {
    slug: 'bano-oscuro', name: 'Masa fina bañada', category: 'masas-finas', photo: 2,
    description: 'Pieza alargada de masa dorada, con un baño oscuro y líneas claras.',
    tags: ['chocolate', 'glaseado', 'bañada', 'cobertura'],
  },
  {
    slug: 'bocado-oscuro', name: 'Bocado oscuro', category: 'masas-finas', photo: 2,
    description: 'Un bocado redondo de cobertura oscura y superficie irregular.',
    tags: ['chocolate', 'bañado', 'redondo'],
  },
  {
    slug: 'espiral', name: 'Espiral espolvoreada', category: 'masas-finas', photo: 2,
    description: 'Enrollado de tono dorado con el dibujo de las capas a la vista.',
    tags: ['rollo', 'arrollado', 'espiral', 'espolvoreado'],
  },
  {
    slug: 'hojaldre-brillo', name: 'Hojaldre brillante', category: 'masas-finas', photo: 2,
    description: 'Una pieza pequeña con capas visibles y superficie dorada y brillante.',
    tags: ['hojaldre', 'dorado', 'glaseado'],
  },
  {
    slug: 'rollito', name: 'Rollito con centro oscuro', category: 'masas-finas', photo: 2,
    description: 'Rollo de masa dorada con un centro oscuro que asoma entre los pliegues.',
    tags: ['relleno', 'enrollado', 'hojaldre'],
  },
  {
    slug: 'hojaldre-nieve', name: 'Rollito espolvoreado', category: 'masas-finas', photo: 2,
    description: 'Una pieza de masa enrollada con una terminación clara sobre el dorado.',
    tags: ['rollo', 'hojaldre', 'espolvoreado'],
  },
  {
    slug: 'centro-claro', name: 'Bocado de centro claro', category: 'masas-finas', photo: 2,
    description: 'Pieza dorada con un disco claro sobre el centro brillante.',
    tags: ['redondo', 'glaseado', 'frutal'],
  },
  {
    slug: 'bocado-redondo', name: 'Masa fina dorada', category: 'masas-finas', photo: 2,
    description: 'Bocado redondo con pliegues tostados y una terminación brillante.',
    tags: ['bocado', 'dorado', 'tostado'],
  },
  {
    slug: 'facturas-surtidas', name: 'Facturas surtidas', category: 'facturas', featured: true, photo: 3,
    description: 'Una selección de la vitrina con pliegues dorados, centros brillantes y distintos acabados.',
    tags: ['bandeja', 'vitrina', 'variedad', 'hojaldre'],
  },
  {
    slug: 'glaseada-roja', name: 'Factura glaseada con centro rojo', category: 'facturas', photo: 1,
    description: 'Hojaldre dorado con un centro rojo y líneas claras de glaseado.',
    tags: ['glaseado', 'decoración frutal', 'hojaldre', 'centro rojo'],
    more: [{ src: '/assets/media/editorial/facturas-macro.webp', kind: 'reference', alt: 'Detalle del glaseado y del centro rojo en la foto original' }],
  },
  {
    slug: 'factura-nevada', name: 'Factura espolvoreada', category: 'facturas', photo: 3,
    description: 'Factura de capas largas bajo una terminación clara y espolvoreada.',
    tags: ['hojaldre', 'espolvoreado', 'dorado'],
  },
  {
    slug: 'factura-tostada', name: 'Factura de bordes tostados', category: 'facturas', photo: 3,
    description: 'Los bordes tostados y los centros oscuros destacan sobre las capas claras.',
    tags: ['tostado', 'hojaldre', 'centro oscuro'],
  },
  {
    slug: 'factura-plegada', name: 'Factura plegada', category: 'facturas', photo: 4,
    description: 'Pieza de hojaldre de forma cuadrada y bordes doblados hacia el centro.',
    tags: ['hojaldre', 'pliegues', 'dorado'],
  },
  {
    slug: 'factura-brillante', name: 'Factura de centro brillante', category: 'facturas', photo: 4,
    description: 'Marco dorado de hojaldre con centro amarillo y brillante.',
    tags: ['hojaldre', 'cobertura', 'amarillo', 'glaseada'],
  },
  {
    slug: 'medialuna', name: 'Medialuna dorada', category: 'medialunas', related: ['facturas'], featured: true, photo: 4,
    description: 'La medialuna de la canasta de La Española, con sus pliegues dorados a la vista.',
    tags: ['medialunas', 'hojaldre', 'clásico', 'facturas'],
    more: [{ src: '/assets/media/editorial/canasta.webp', kind: 'reference', alt: 'Medialuna y facturas en la canasta de La Española' }],
  },
  {
    slug: 'bollo', name: 'Bollo relleno', category: 'pasteleria', photo: 5,
    description: 'Un bollo de superficie espolvoreada y relleno oscuro a la vista.',
    tags: ['relleno', 'bollo', 'azúcar impalpable'],
  },
  {
    slug: 'bocado-dorado', name: 'Bocado dorado de panadería', category: 'panaderia', photo: 6,
    description: 'Pieza pequeña de superficie dorada y textura irregular.',
    tags: ['bocado', 'horneado', 'panadería'],
  },
  {
    slug: 'tortas-vitrina', name: 'Tortas de vitrina', category: 'tortas', photo: 'video',
    description: 'Torta rectangular de cobertura clara con pequeños detalles de chocolate y fruta, inspirada en las tortas de la vitrina.',
    tags: ['torta', 'celebración', 'vitrina', 'pastelería'],
  },
  {
    slug: 'torta-oscura', name: 'Torta de capas oscuras', category: 'tortas', featured: true, photo: 'concepto',
    description: 'Ejemplo de torta de capas contrastadas con cobertura oscura, para compartir.',
    tags: ['chocolate', 'torta', 'capas', 'celebración'],
    more: [{ src: '/assets/media/editorial/torta-estudio.webp', alt: 'Composición ilustrativa de la torta y una porción sobre plata' }],
  },
  {
    slug: 'torta-clara', name: 'Torta con decoración de frutos rojos', category: 'tortas', photo: 'concepto',
    description: 'Muestra de una torta de cobertura clara con un detalle de frutos rojos.',
    tags: ['torta', 'frutal', 'frambuesa', 'celebración'],
  },
  {
    slug: 'tarta-oscura', name: 'Tarta de cobertura oscura', category: 'pasteleria', photo: 'concepto',
    description: 'Ejemplo de tartita con bordes estriados y una decoración oscura.',
    tags: ['tarta', 'chocolate', 'pastelería', 'individual'],
  },
  {
    slug: 'trenza', name: 'Trenza dorada', category: 'panaderia', photo: 'concepto',
    description: 'Muestra de una pieza trenzada con capas bien marcadas y corteza dorada.',
    tags: ['trenza', 'pan', 'capas', 'panadería'],
  },
  {
    slug: 'panecillos', name: 'Panecillos redondos', category: 'panaderia', photo: 'concepto',
    description: 'Muestra de dos piezas redondas con corteza tostada.',
    tags: ['pan', 'panecillos', 'panadería'],
  },
];

export const products = references.map(({ photo, more = [], ...product }, position) => ({
  ...product,
  id: product.slug,
  order: position + 1,
  featured: product.featured ?? false,
  validation: 'por-validar',
  image: {
    ...imageSizes(product.slug),
    src: '/assets/media/catalogo/' + product.slug + '.webp',
    thumbnail: '/assets/media/catalogo/miniaturas/' + product.slug + '.webp',
    alt: product.name,
    kind: 'illustrative',
    source: photo === 'concepto' ? 'Composición ilustrativa creada con IA.'
      : photo === 'video' ? 'Recreación con IA basada en la vitrina del video institucional.'
        : 'Recreación con IA basada en la fotografía de referencia ' + photo + '.',
  },
  additionalImages: more.map(image => ({ kind: 'illustrative', ...image })),
}));

function imageSizes(slug) {
  if (slug === 'surtido') return { width: 1800, height: 720, thumbnailWidth: 900, wide: true };
  if (slug === 'facturas-surtidas') return { width: 1040, height: 780, thumbnailWidth: 400 };
  return { width: 716, height: 537, thumbnailWidth: 400 };
}
