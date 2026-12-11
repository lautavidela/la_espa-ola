import { business } from '../assets/data/business.js';
import { categories, products } from '../assets/data/catalog.js';

const escape = (value) => String(value).replace(/[&<>"']/g, (character) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[character]);

const { home, catalog, instagram, maps } = business.links;
const place = [business.city, business.province].map(escape).join(', ');
const icon = (path) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${path}"/></svg>`;
const arrow = icon('M6 18 18 6M7 6h11v11');
const back = icon('M19 12H5m5 5-5-5 5-5');
const close = icon('m6 6 12 12M18 6 6 18');
const play = icon('M8 4v16l13-8z');
const external = 'target="_blank" rel="noopener noreferrer"';

const mark = (lazy = false) => `<img src="${escape(business.mark)}" width="133" height="118" alt=""${lazy ? ' loading="lazy"' : ''}>
  <span class="brand__type"><span class="brand__category">Confitería</span><span class="brand__name">La Española</span></span>`;
const brandLink = (lazy = false) => `<a class="brand" href="${escape(home)}" aria-label="${escape(business.name)}, inicio">${mark(lazy)}</a>`;
const brand = brandLink();
const locationBrand = `<div class="brand">${mark(true)}</div>`;

const footer = `<footer class="site-footer">
  <div class="wrap">
    <div class="footer-main">
      <div>${brandLink(true)}
        <p class="footer-place">${place}, ${escape(business.country)}</p>
      </div>
      <nav class="footer-links" aria-label="Secciones de La Española">
        <a href="${home}#historia">Nuestra historia</a>
        <a href="${home}#masas-finas">Masas finas</a>
        <a href="${home}#facturas">Facturas</a>
        <a href="${home}#tortas">Tortas</a>
      </nav>
      <nav class="footer-links" aria-label="Catálogo y visita">
        <a href="${catalog}">Catálogo</a>
        <a href="${home}#horarios">Horarios</a>
        <a href="${escape(maps)}" ${external}>Cómo llegar ${arrow}</a>
        <a href="${escape(instagram)}" ${external}>Instagram ${arrow}</a>
      </nav>
    </div>
    <p class="footer-note">Propuesta web no oficial. Bandeja del afiche y packaging conceptuales. Las fotos originales y el video pertenecen al material de La Española.</p>
  </div>
</footer>`;

const storyChapters = `<ol class="story__chapters">${business.history.chapters.map(({ title, text }) =>
  `<li><h3>${escape(title)}</h3><p>${escape(text)}</p></li>`).join('\n')}</ol>`;

const hours = `<dl class="hours" aria-labelledby="horarios">${business.hours.rows.map(({ days, periods }) => `<div>
  <dt>${escape(days)}</dt>
  <dd>${periods.length
    ? periods.map(([start, end]) => `<span><time>${escape(start)}</time> a <time>${escape(end)}</time></span>`).join('')
    : 'Cerrado'}</dd>
</div>`).join('\n')}</dl>`;

const { film } = business;
const filmHref = escape(film.source);
const filmPoster = escape(film.poster);
const filmTitle = escape(film.title);
const filmLaunch = `<a class="film-launch" href="${filmHref}" data-film-open aria-label="Reproducí el video de la historia de La Española">
  <img src="${filmPoster}" width="720" height="810" loading="lazy" decoding="async" alt="La narradora del video institucional junto a la vitrina de la confitería">
  <span class="film-launch__play" aria-hidden="true">${play}</span>
</a>`;
const filmAction = `<a class="route editorial-link m-link m-link--bare" href="${filmHref}" data-film-open>Reproducí el video ${arrow}</a>`;
const filmDialog = `<dialog class="media-dialog" id="video-historia" aria-labelledby="video-titulo">
  <div class="media-dialog__head">
    <h2 id="video-titulo">${filmTitle}</h2>
    <form method="dialog"><button class="dialog-close" type="submit" aria-label="Cerrar video" autofocus>${close}</button></form>
  </div>
  <video controls playsinline preload="none" aria-label="${filmTitle}"></video>
  <p class="media-dialog__error" data-film-error hidden>El video no se pudo reproducir en esta ventana. <a href="${filmHref}" target="_blank" rel="noopener">Abrí el video en otra pestaña</a>.</p>
</dialog>`;

const categoryLinks = categories.map(({ id, label }) =>
  `<a href="${catalog}${id ? '?categoria=' + encodeURIComponent(id) : ''}" data-category="${escape(id)}"${id ? '' : ' aria-current="true"'}>${escape(label)}</a>`
).join('\n');

const productCards = products.map((product) => {
  const { id, image, name, description } = product;
  const { wide, width, height, thumbnailWidth } = image;
  const sizes = wide ? '(max-width: 850px) 90vw, min(60vw, 54rem)' : '(max-width: 850px) 44vw, min(29vw, 26rem)';
  return `<article class="product-card" data-product-card="${escape(id)}"${wide ? ' data-lead' : ''}>
    <details>
      <summary class="product-card__summary" aria-label="Ver ficha de ${escape(name)}">
        <span class="product-card__image">
          <img src="${escape(image.src)}" srcset="${escape(image.thumbnail)} ${thumbnailWidth}w, ${escape(image.src)} ${width}w" sizes="${sizes}" width="${width}" height="${height}" alt="" loading="lazy" decoding="async">
        </span>
        <span class="product-card__label">
          <span class="product-card__name">${escape(name)}</span>
          ${arrow}
        </span>
      </summary>
      <div class="product-card__inline">
        <p>${escape(description)}</p>
        <a href="${escape(instagram)}" ${external}>Consultá en Instagram</a>
      </div>
    </details>
  </article>`;
}).join('\n');

const bindings = {
  brand, footer, arrow, back, close, place, hours,
  maps: escape(maps), instagram: escape(instagram),
  categories: categoryLinks,
  products: productCards,
  'product-count': products.length,
  'history-title': escape(business.history.title),
  'history-era': escape(business.history.era),
  'history-chapters': storyChapters,
  'location-brand': locationBrand,
  'hours-year': business.hours.year,
  'film-launch': filmLaunch,
  'film-action': filmAction,
  'film-dialog': filmDialog,
};

export function renderPage(template) {
  return template.replace(/\{\{([\w-]+)\}\}/g, (_, key) => {
    if (!Object.hasOwn(bindings, key)) throw new Error(`Componente desconocido: ${key}`);
    return bindings[key];
  });
}
