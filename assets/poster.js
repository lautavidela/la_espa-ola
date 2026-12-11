const poster = document.querySelector('[data-poster]');
const hoverPointer = matchMedia('(hover: hover) and (pointer: fine)');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

let nextFrame = 0;
let touchReset = 0;
let pointerX = 0;
let pointerY = 0;

function movePieces() {
  nextFrame = 0;
  const bounds = poster.getBoundingClientRect();
  const horizontal = (pointerX - bounds.left) / bounds.width - 0.5;
  const vertical = (pointerY - bounds.top) / bounds.height - 0.5;
  poster.style.setProperty('--pointer-x', `${horizontal * 38}px`);
  poster.style.setProperty('--pointer-y', `${vertical * 28}px`);
}

function resetPieces() {
  clearTimeout(touchReset);
  cancelAnimationFrame(nextFrame);
  nextFrame = 0;
  poster.style.removeProperty('--pointer-x');
  poster.style.removeProperty('--pointer-y');
}

function followPointer(event) {
  pointerX = event.clientX;
  pointerY = event.clientY;
  if (!nextFrame) nextFrame = requestAnimationFrame(movePieces);
}

poster.addEventListener('pointermove', (event) => {
  if (hoverPointer.matches && !reducedMotion.matches && event.pointerType !== 'touch') followPointer(event);
}, { passive: true });

poster.addEventListener('pointerdown', (event) => {
  if (event.pointerType !== 'touch' || reducedMotion.matches) return;
  followPointer(event);
  clearTimeout(touchReset);
  touchReset = setTimeout(resetPieces, 340);
}, { passive: true });

poster.addEventListener('pointerleave', (event) => {
  if (event.pointerType !== 'touch') resetPieces();
}, { passive: true });

poster.addEventListener('pointercancel', resetPieces, { passive: true });
hoverPointer.addEventListener('change', resetPieces);
reducedMotion.addEventListener('change', resetPieces);
