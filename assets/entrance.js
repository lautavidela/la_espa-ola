const entranceRoot = document.documentElement;
entranceRoot.classList.add('m-enter');

if (location.protocol === 'file:') {
  entranceRoot.classList.add('m-enter-done');
} else {
  setTimeout(() => entranceRoot.classList.add('m-enter-done'), 700);
  const motionScript = new URL('./motion.js', document.currentScript.src);
  import(motionScript.href);
}
