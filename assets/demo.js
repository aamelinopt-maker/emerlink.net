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

// Keep native carousels, but respect the visitor's motion preference.
const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
const motionSliders = [...document.querySelectorAll('.slider[data-flickity-options]')].map(element => {
  const options = JSON.parse(element.dataset.flickityOptions);
  return { element, options };
});
const motionVideos = [...document.querySelectorAll('video[autoplay]')];
const updateMotion = () => {
  motionSliders.forEach(({ element, options }) => {
    const autoPlay = motionPreference.matches ? false : options.autoPlay;
    element.dataset.flickityOptions = JSON.stringify({ ...options, autoPlay });
    const slider = window.jQuery?.data(element, 'flickity');
    if (slider) {
      slider.options.autoPlay = autoPlay;
      if (autoPlay) slider.playPlayer();
      else slider.stopPlayer();
    }
  });
  motionVideos.forEach(video => {
    video.autoplay = !motionPreference.matches;
    if (motionPreference.matches) video.pause();
    else video.play().catch(() => {});
  });
};
updateMotion();
document.addEventListener('DOMContentLoaded', updateMotion, { once: true });
motionPreference.addEventListener('change', updateMotion);
