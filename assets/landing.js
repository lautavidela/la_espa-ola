import { boxArrivalKey, boxHandoffPhoto, imageFrame } from './site.js';

for (const showcase of document.querySelectorAll('[data-showcase]')) {
  const controls = showcase.querySelector('[data-showcase-controls]');
  const options = [...controls.querySelectorAll('[data-showcase-option]')];
  const panels = [...showcase.querySelectorAll('[data-showcase-panel]')];

  controls.hidden = false;
  controls.addEventListener('click', (event) => {
    const selected = event.target.closest('[data-showcase-option]');
    if (!selected || selected.getAttribute('aria-pressed') === 'true') return;
    const next = selected.dataset.showcaseOption;
    for (const option of options) option.setAttribute('aria-pressed', String(option === selected));
    for (const panel of panels) panel.hidden = panel.dataset.showcasePanel !== next;
  });
}

const box = document.querySelector('[data-open-box]');
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');

if (typeof IntersectionObserver === 'function') {
  const scenes = document.querySelectorAll('[data-scroll-scene]');
  const nearby = new Set();
  let photoFrame = 0;

  function updatePhotos() {
    photoFrame = 0;
    const viewportHeight = window.innerHeight;
    const positions = [...nearby].map((scene) => {
      const { top, height } = scene.getBoundingClientRect();
      const progress = (viewportHeight - top) / (viewportHeight + height);
      return [scene, Math.min(1, Math.max(0, progress))];
    });
    for (const [scene, progress] of positions) {
      scene.style.setProperty('--scroll-progress', progress.toFixed(3));
    }
  }

  function schedulePhotos() {
    if (!photoFrame && nearby.size) photoFrame = requestAnimationFrame(updatePhotos);
  }

  const observer = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting } of entries) {
      if (isIntersecting) nearby.add(target);
      else nearby.delete(target);
    }
    schedulePhotos();
  }, { rootMargin: '15% 0px' });

  function configurePhotoMotion() {
    const enabled = !reduceMotion.matches;
    document.documentElement.toggleAttribute('data-photo-motion', enabled);
    if (enabled) {
      for (const scene of scenes) observer.observe(scene);
      window.addEventListener('scroll', schedulePhotos, { passive: true });
      window.addEventListener('resize', schedulePhotos, { passive: true });
    } else {
      observer.disconnect();
      nearby.clear();
      cancelAnimationFrame(photoFrame);
      photoFrame = 0;
      window.removeEventListener('scroll', schedulePhotos);
      window.removeEventListener('resize', schedulePhotos);
    }
  }

  configurePhotoMotion();
  reduceMotion.addEventListener('change', configurePhotoMotion);
}

let boxTimer;
let handoffPhoto;

function enterCatalog() {
  const pastries = box.querySelector('.box-pastries');
  const navigate = () => location.assign(box.href);
  if (reduceMotion.matches || !pastries.naturalWidth || typeof pastries.animate !== 'function') {
    navigate();
    return;
  }

  const source = new URL(pastries.currentSrc).pathname;
  const start = imageFrame(pastries.getBoundingClientRect());
  handoffPhoto = boxHandoffPhoto(source);
  handoffPhoto.animate([start, { left: '0px', top: '0px', width: '100vw', height: '100vh' }], {
    duration: 250, easing: 'cubic-bezier(0.3, 0.8, 0.32, 1)', fill: 'both',
  });
  boxTimer = setTimeout(() => {
    try {
      sessionStorage.setItem(boxArrivalKey, JSON.stringify({ source, time: Date.now() }));
    } catch { /* The link remains usable with storage disabled. */ }
    navigate();
  }, 255);
}

function ordinaryClick(event) {
  return !event.defaultPrevented && event.button === 0
    && !event.altKey && !event.ctrlKey && !event.metaKey && !event.shiftKey;
}

box?.addEventListener('click', (event) => {
  if (!ordinaryClick(event) || reduceMotion.matches) return;
  event.preventDefault();
  if (boxTimer) return;
  box.classList.add('is-opening');
  box.setAttribute('aria-busy', 'true');
  boxTimer = setTimeout(enterCatalog, 410);
});

window.addEventListener('pageshow', () => {
  clearTimeout(boxTimer);
  boxTimer = undefined;
  handoffPhoto?.remove();
  handoffPhoto = undefined;
  box?.classList.remove('is-opening');
  box?.removeAttribute('aria-busy');
});

const filmDialog = document.querySelector('#video-historia');
if (typeof filmDialog?.showModal === 'function') {
  const player = filmDialog.querySelector('video');
  const fallback = filmDialog.querySelector('[data-film-error]');
  let opener;

  for (const link of document.querySelectorAll('[data-film-open]')) {
    link.addEventListener('click', (event) => {
      if (!ordinaryClick(event)) return;
      opener = link;
      filmDialog.showModal();
      event.preventDefault();
      if (!player.getAttribute('src')) player.src = link.href;
      player.play().catch(() => {});
    });
  }

  player.addEventListener('error', () => { fallback.hidden = false; });
  player.addEventListener('loadedmetadata', () => { fallback.hidden = true; });
  filmDialog.addEventListener('close', () => {
    player.pause();
    opener?.focus({ preventScroll: true });
  });
  filmDialog.addEventListener('click', (event) => {
    if (event.target === filmDialog) filmDialog.close();
  });
}
