(() => {
  function init() {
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
