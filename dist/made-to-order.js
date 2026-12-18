(() => {
  const section = document.querySelector('.made-to-order');
  if (!section) return;
  const words = [...section.querySelectorAll('.made-to-order__word')];
  if (words.length < 2) return;
  const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
  let index = Math.max(0, words.findIndex(word => word.classList.contains('is-active')));
  let timer = null;
  let inView = true;

  const stop = () => {
    if (timer !== null) window.clearTimeout(timer);
    timer = null;
  };
  const schedule = () => {
    stop();
    if (motionPreference.matches || document.hidden || !inView) return;
    timer = window.setTimeout(() => {
      words[index].classList.remove('is-active');
      index = (index + 1) % words.length;
      words[index].classList.add('is-active');
      schedule();
    }, 4200);
  };

  document.addEventListener('visibilitychange', schedule);
  if (motionPreference.addEventListener) motionPreference.addEventListener('change', schedule);
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      schedule();
    }, { threshold: 0.15 });
    observer.observe(section);
  } else {
    schedule();
  }
})();