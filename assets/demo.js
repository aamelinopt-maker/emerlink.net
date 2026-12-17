document.addEventListener('click', (event) => {
  const link = event.target.closest('a[href="#tz2-quiz-modal"]');
  if (!link || link.id === 'tz2-hero-cta') return;
  const trigger = document.getElementById('tz2-hero-cta');
  if (trigger) { event.preventDefault(); trigger.click(); }
});
