(() => {
  const content = document.querySelector('#content');
  if (!content) return;

  const mobileLayout = window.matchMedia('(max-width: 700px)');
  const consultationCard = content.querySelector('.product-related--consultation');
  const productHero = content.querySelector('.product-hero');
  if (consultationCard && productHero) {
    const consultationMarker = document.createComment('product-consultation-position');
    consultationCard.parentNode.insertBefore(consultationMarker, consultationCard);
    const placeConsultationCard = () => {
      if (mobileLayout.matches) {
        productHero.insertAdjacentElement('afterend', consultationCard);
      } else {
        consultationMarker.parentNode.insertBefore(consultationCard, consultationMarker.nextSibling);
      }
    };
    mobileLayout.addEventListener('change', placeConsultationCard);
    placeConsultationCard();
  }

  const stickyBar = document.createElement('div');
  stickyBar.className = 'product-sticky-bar';
  stickyBar.innerHTML = `
    <div class="product-sticky-bar__product">
      <img class="product-sticky-bar__image" src="../../../assets/4726c5c76d805bb4ea60.webp" alt="Emerlink Encoder Mini">
      <div><span class="product-sticky-bar__name" title="Emerlink Encoder Mini">Emerlink Encoder Mini</span><span class="product-sticky-bar__meta">Портативный видеоэнкодер/декодер</span></div>
    </div>
    <a class="button primary lowercase " href="#tz2-quiz-modal"><span>Запросить стоимость</span></a>`;
  document.body.append(stickyBar);

  const updateStickyBar = () => stickyBar.classList.toggle('is-visible', mobileLayout.matches || window.scrollY > 280);
  window.addEventListener('scroll', updateStickyBar, { passive: true });
  mobileLayout.addEventListener('change', updateStickyBar);
  updateStickyBar();

  content.querySelectorAll('[data-product-gallery]').forEach((gallery) => {
    const slides = [...gallery.querySelectorAll('.product-gallery__slide')];
    const thumbs = [...gallery.querySelectorAll('[data-gallery-thumb]')];
    const previous = gallery.querySelector('[data-gallery-prev]');
    const next = gallery.querySelector('[data-gallery-next]');
    let activeIndex = 0;

    const showSlide = (index) => {
      activeIndex = (index + slides.length) % slides.length;
      slides.forEach((slide, slideIndex) => {
        const isActive = slideIndex === activeIndex;
        slide.classList.toggle('is-active', isActive);
        slide.setAttribute('aria-hidden', String(!isActive));
      });
      thumbs.forEach((thumb, thumbIndex) => {
        const isActive = thumbIndex === activeIndex;
        thumb.classList.toggle('is-active', isActive);
        thumb.setAttribute('aria-selected', String(isActive));
      });
    };

    previous.addEventListener('click', () => showSlide(activeIndex - 1));
    next.addEventListener('click', () => showSlide(activeIndex + 1));
    thumbs.forEach((thumb, index) => thumb.addEventListener('click', () => showSlide(index)));
    showSlide(0);
  });

  const priceInfoButton = content.querySelector('.product-price-info');
  const pricePopover = content.querySelector('.product-price-popover');
  if (priceInfoButton && pricePopover) {
    const closePricePopover = () => {
      pricePopover.classList.remove('is-open');
      priceInfoButton.setAttribute('aria-expanded', 'false');
      priceInfoButton.blur();
    };

    priceInfoButton.addEventListener('click', (event) => {
      event.stopPropagation();
      const isOpen = pricePopover.classList.toggle('is-open');
      priceInfoButton.setAttribute('aria-expanded', String(isOpen));
    });

    document.addEventListener('click', (event) => {
      if (!event.target.closest('.product-pricing__actions')) closePricePopover();
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') closePricePopover();
    });
  }
})();
