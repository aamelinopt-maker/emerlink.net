(() => {
  function init() {
    const productRow = document.getElementById('row-1671328100');
    if (productRow) {
      document.querySelectorAll('[data-tz2-scroll]').forEach((button) => {
        button.addEventListener('click', () => productRow.scrollBy({
          left: Number(button.dataset.tz2Scroll) * productRow.clientWidth * .78,
          behavior: 'smooth'
        }));
      });
    }
    for (const [id, message] of [
      ['tz2-feedback-form', '.tz2-feedback-message'],
      ['tz2-subscribe-form', '.tz2-native-form-message']
    ]) {
      const form = document.getElementById(id);
      if (form) form.addEventListener('submit', (event) => {
        event.preventDefault();
        form.querySelector(message).hidden = false;
      });
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
