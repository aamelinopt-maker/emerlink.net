document.addEventListener('click', (event) => {
  const link = event.target.closest('a[href="#tz2-quiz-modal"]');
  if (!link || link.id === 'tz2-hero-cta') return;
  const trigger = document.getElementById('tz2-hero-cta');
  if (trigger) { event.preventDefault(); trigger.click(); }
});

const scrollTopButton = document.getElementById('wpfront-scroll-top-container');
if (scrollTopButton) {
  const updateScrollTop = () => scrollTopButton.classList.toggle('show', window.scrollY > 100);
  window.addEventListener('scroll', updateScrollTop, { passive: true });
  scrollTopButton.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  updateScrollTop();
}
