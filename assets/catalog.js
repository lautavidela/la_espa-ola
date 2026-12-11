import { categories, products } from './data/catalog.js';
import { boxArrivalKey, boxHandoffPhoto, imageFrame } from './site.js';

const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');

function finishBoxOpening() {
  let arrival;
  try {
    arrival = JSON.parse(sessionStorage.getItem(boxArrivalKey));
    sessionStorage.removeItem(boxArrivalKey);
  } catch { return; }

  if (!arrival || reduceMotion.matches || typeof Element.prototype.animate !== 'function') return;
  const elapsed = Date.now() - arrival.time;
  if (!(elapsed >= 0 && elapsed < 5000) || !/^\/assets\/media\/editorial\/caja(?:-(?:460|768))?\.webp$/.test(arrival.source)) return;
  const frame = document.querySelector('.catalog-intro__photo');
  const image = boxHandoffPhoto(arrival.source);
  const end = imageFrame(frame.getBoundingClientRect());
  const movement = image.animate([
    { left: '0px', top: '0px', width: '100vw', height: '100vh', opacity: 1 },
    { ...end, opacity: 1, offset: 0.78 },
    { ...end, opacity: 0 },
  ], { duration: 490, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'both' });
  const cleanUp = () => image.remove();
  movement.finished.then(cleanUp, cleanUp);
}

finishBoxOpening();

const grid = document.querySelector('[data-catalog-grid]');
const categoryNav = document.querySelector('.catalog-categories');
const categoryGuide = document.querySelector('.catalog-category-guide');
const links = [...categoryNav.querySelectorAll('[data-category]')];
const form = document.querySelector('.catalog-search');
const search = form.querySelector('input');
const clearSearch = form.querySelector('.catalog-search__clear');
const resultsHeading = document.querySelector('#catalog-results-title');
const count = document.querySelector('.catalog-count');
const empty = document.querySelector('.catalog-empty');
const dialog = document.querySelector('#producto');
const categoryLabels = new Map(categories.map(({ id, label }) => [id, label]));
const cards = new Map([...grid.children].map((card) => [card.dataset.productCard, card]));
const normalize = (text) => text.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLocaleLowerCase('es-AR');
const searchable = products.map((product) => ({
  product,
  card: cards.get(product.id),
  text: normalize([product.name, product.description, categoryLabels.get(product.category), ...product.tags].join(' ')),
}));

function readFilters() {
  const params = new URLSearchParams(location.search);
  const candidate = params.get('categoria');
  return {
    category: categoryLabels.has(candidate) ? candidate : '',
    query: (params.get('q') ?? '').slice(0, 160),
  };
}

function filterUrl(category, query) {
  const url = new URL(location.pathname, location.origin);
  if (category) url.searchParams.set('categoria', category);
  if (query.trim()) url.searchParams.set('q', query.trim());
  return url.pathname + url.search;
}

function inCategory(product, category) {
  if (!category) return true;
  if (category === 'destacados') return product.featured;
  return product.category === category || product.related?.includes(category);
}

function updateCategoryGuide() {
  const needsScroll = categoryNav.scrollWidth > categoryNav.parentElement.clientWidth + 2;
  categoryGuide.hidden = !needsScroll;
  const atEnd = categoryNav.scrollLeft + categoryNav.clientWidth >= categoryNav.scrollWidth - 2;
  categoryGuide.toggleAttribute('data-back', atEnd);
  categoryGuide.setAttribute('aria-label', atEnd ? 'Ver las primeras categorías' : 'Ver más categorías');
}

function revealActiveCategory() {
  updateCategoryGuide();
  const selected = categoryNav.querySelector('[aria-current="true"]');
  const rail = categoryNav.getBoundingClientRect();
  const active = selected.getBoundingClientRect();
  if (active.left < rail.left) categoryNav.scrollLeft += active.left - rail.left - 4;
  if (active.right > rail.right) categoryNav.scrollLeft += active.right - rail.right + 4;
  updateCategoryGuide();
}

function renderFilters({ category, query }) {
  if (search.value !== query) search.value = query;
  clearSearch.hidden = !query;
  const terms = normalize(query).trim().split(/\s+/).filter(Boolean);
  let visible = 0;

  for (const { product, card, text } of searchable) {
    const show = inCategory(product, category) && terms.every((term) => text.includes(term));
    card.hidden = !show;
    card.toggleAttribute('data-lead', show && !terms.length && product.id === 'surtido');
    if (show) visible += 1;
  }

  for (const link of links) {
    if (link.dataset.category === category) link.setAttribute('aria-current', 'true');
    else link.removeAttribute('aria-current');
    link.href = filterUrl(link.dataset.category, query);
  }

  resultsHeading.textContent = categoryLabels.get(category);
  count.textContent = visible === 1 ? '1 ficha' : `${visible} fichas`;
  empty.hidden = visible !== 0;
  revealActiveCategory();
}

let filters = readFilters();

function selectFilters(next, push = false) {
  filters = next;
  const target = filterUrl(next.category, next.query);
  if (target !== location.pathname + location.search) {
    if (push) history.pushState(null, '', target);
    else history.replaceState(null, '', target);
  }
  renderFilters(next);
}

function returnToStartOfResults() {
  const controlsBottom = document.querySelector('.catalog-controls').getBoundingClientRect().bottom;
  if (resultsHeading.getBoundingClientRect().top < controlsBottom) {
    resultsHeading.scrollIntoView({ block: 'start' });
  }
}

search.maxLength = 160;
search.addEventListener('input', () => {
  selectFilters({ ...filters, query: search.value });
  returnToStartOfResults();
});
form.addEventListener('submit', (event) => {
  event.preventDefault();
  selectFilters({ ...filters, query: search.value.trim() });
  returnToStartOfResults();
});
clearSearch.addEventListener('click', () => {
  selectFilters({ ...filters, query: '' });
  search.focus();
});

function followFilter(event, category, query) {
  if (event.button !== 0 || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
  event.preventDefault();
  selectFilters({ category, query }, true);
  returnToStartOfResults();
}

categoryNav.addEventListener('click', (event) => {
  const link = event.target.closest('[data-category]');
  if (link) followFilter(event, link.dataset.category, filters.query);
});
categoryNav.addEventListener('scroll', updateCategoryGuide, { passive: true });
categoryGuide.addEventListener('click', () => {
  const left = categoryGuide.hasAttribute('data-back') ? 0 : categoryNav.scrollLeft + categoryNav.clientWidth * 0.82;
  categoryNav.scrollTo({ left, behavior: reduceMotion.matches ? 'auto' : 'smooth' });
});
window.addEventListener('resize', revealActiveCategory);
empty.querySelector('[data-reset]').addEventListener('click', (event) => {
  followFilter(event, '', '');
  if (event.defaultPrevented) search.focus();
});

window.addEventListener('popstate', () => {
  if (dialog.open) dialog.close();
  filters = readFilters();
  renderFilters(filters);
});

renderFilters(filters);

if (typeof dialog.showModal === 'function') {
  const detail = {
    category: dialog.querySelector('.product-dialog__category'),
    name: dialog.querySelector('#product-name'),
    description: dialog.querySelector('.product-dialog__description'),
    source: dialog.querySelector('.product-dialog__source'),
    price: dialog.querySelector('.product-dialog__price'),
    availability: dialog.querySelector('.product-dialog__availability'),
    sale: dialog.querySelector('.product-dialog__sale'),
    photo: dialog.querySelector('.product-dialog__photo'),
    thumbs: dialog.querySelector('.product-dialog__thumbs'),
  };
  const byId = new Map(products.map((product) => [product.id, product]));
  const pesos = new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS' });
  let opener;

  function setPhoto(image) {
    detail.photo.src = image.src;
    detail.photo.alt = image.alt;
  }

  function renderGallery(images) {
    setPhoto(images[0]);
    detail.thumbs.replaceChildren();
    detail.thumbs.hidden = images.length < 2;
    if (images.length < 2) return;

    for (const [index, image] of images.entries()) {
      const choice = document.createElement('button');
      const thumb = document.createElement('img');
      choice.type = 'button';
      choice.setAttribute('aria-label', `Ver imagen ${index + 1}: ${image.alt}`);
      choice.setAttribute('aria-pressed', String(index === 0));
      thumb.src = image.src;
      thumb.alt = '';
      thumb.width = 80;
      thumb.height = 62;
      choice.append(thumb);
      choice.addEventListener('click', () => {
        setPhoto(image);
        for (const option of detail.thumbs.children) option.setAttribute('aria-pressed', String(option === choice));
      });
      detail.thumbs.append(choice);
    }
  }

  function setOptional(element, value) {
    element.hidden = !value;
    element.textContent = value || '';
  }

  function showProduct(product, summary) {
    detail.category.textContent = categoryLabels.get(product.category);
    detail.name.textContent = product.name;
    detail.description.textContent = product.description;
    const verified = product.validation === 'verificado';
    detail.source.textContent = product.image.kind === 'illustrative'
      ? 'Imagen ilustrativa. Ficha sujeta a validación.'
      : verified ? product.image.source : 'Foto de referencia. Ficha sujeta a validación.';
    const amount = product.price?.amount;
    setOptional(detail.price, verified && Number.isFinite(amount) && amount >= 0 ? pesos.format(amount) : '');
    setOptional(detail.availability, verified ? product.availability?.label : '');
    setOptional(detail.sale, verified ? product.sale?.label : '');
    renderGallery([product.image, ...product.additionalImages]);
    dialog.showModal();
    dialog.scrollTop = 0;
    opener = summary;
  }

  function openCard(summary) {
    const id = summary.closest('[data-product-card]').dataset.productCard;
    showProduct(byId.get(id), summary);
  }

  grid.addEventListener('click', (event) => {
    const summary = event.target.closest('.product-card__summary');
    if (!summary) return;
    openCard(summary);
    event.preventDefault();
  });
  grid.addEventListener('keydown', (event) => {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    const summary = event.target.closest('.product-card__summary');
    if (!summary) return;
    event.preventDefault();
    if (!event.repeat) openCard(summary);
  });
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('close', () => opener?.focus({ preventScroll: true }));
}
