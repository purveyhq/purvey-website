(() => {
  const section = document.querySelector('.made-to-order');
  if (!section) return;
  const words = [...section.querySelectorAll('.made-to-order__word')];
  if (words.length < 2) return;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let index = 0;
  let timer;
  const rotate = () => {
    clearTimeout(timer);
    if (reduceMotion.matches || document.hidden || !section.isConnected) return;
    timer = setTimeout(() => {
      words[index].classList.remove('is-active');
      index = (index + 1) % words.length;
      words[index].classList.add('is-active');
      rotate();
    }, 3200);
  };
  document.addEventListener('visibilitychange', rotate);
  reduceMotion.addEventListener?.('change', rotate);
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) rotate();
      else clearTimeout(timer);
    }, { threshold: .2 }).observe(section);
  } else rotate();
})();
