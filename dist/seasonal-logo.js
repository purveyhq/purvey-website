(() => {
  const date = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Africa/Lagos',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  }).format(new Date());

  const christmasActive = date >= '2026-12-01' && date < '2027-02-01';
  if (christmasActive) return;

  document.querySelectorAll('[data-seasonal-logo]').forEach((logo) => {
    logo.src = logo.dataset.defaultSrc;
  });
})();
