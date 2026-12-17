const scrollTopButton = document.getElementById('wpfront-scroll-top-container');
if (scrollTopButton) {
  const updateScrollTop = () => scrollTopButton.classList.toggle('show', window.scrollY > 100);
  window.addEventListener('scroll', updateScrollTop, { passive: true });
  scrollTopButton.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  updateScrollTop();
}

// Keep page-specific fixed controls below the same responsive, shrinking header.
const headerWrapper = document.querySelector('#header .header-wrapper');
if (headerWrapper) {
  const updateHeaderHeight = () => document.documentElement.style.setProperty('--site-header-height', `${headerWrapper.getBoundingClientRect().height}px`);
  const headerObserver = new ResizeObserver(updateHeaderHeight);
  headerObserver.observe(headerWrapper);
  updateHeaderHeight();
}
