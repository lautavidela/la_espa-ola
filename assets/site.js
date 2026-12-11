export const boxArrivalKey = 'la-espanola:box-arrival';

export function boxHandoffPhoto(source) {
  const image = new Image();
  image.className = 'box-handoff-photo';
  image.alt = '';
  image.setAttribute('aria-hidden', 'true');
  image.src = source;
  document.body.append(image);
  return image;
}

export function imageFrame({ left, top, width, height }) {
  return {
    left: `${left}px`, top: `${top}px`,
    width: `${width}px`, height: `${height}px`,
  };
}

const navigation = document.querySelector('[data-nav]');

if (navigation) {
  const toggle = navigation.querySelector('.menu-toggle');
  const links = navigation.querySelector('.nav-links');
  const compact = matchMedia('(max-width: 940px)');

  function setMenu(open, restoreFocus = false) {
    navigation.toggleAttribute('data-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    if (restoreFocus) toggle.focus();
  }

  navigation.dataset.ready = '';
  toggle.hidden = false;
  toggle.addEventListener('click', () => setMenu(!navigation.hasAttribute('data-open')));
  links.addEventListener('click', (event) => {
    if (event.target.closest('a')) setMenu(false);
  });
  document.addEventListener('pointerdown', (event) => {
    if (navigation.hasAttribute('data-open') && !navigation.contains(event.target)) setMenu(false);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && navigation.hasAttribute('data-open')) setMenu(false, true);
  });
  compact.addEventListener('change', () => setMenu(false));
}
