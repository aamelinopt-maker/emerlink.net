(() => {
  function init() {
    const modal = document.getElementById('tz2-quiz-modal');
    const form = document.getElementById('tz2-quiz-form');
    if (!modal || !form) return;
    const recommendations = {
      "live": [
        [
          "Emerlink Video 3.0",
          "https://emerlink.net/products/emerlink-video-3-0/"
        ],
        [
          "Emerlink Encoder Mini",
          "https://emerlink.net/products/emerlink-encoder-mini/"
        ],
        [
          "Emerlink Duplex",
          "https://emerlink.net/products/emerlink-duplex/"
        ]
      ],
      "delivery": [
        [
          "Emerlink ADS",
          "https://emerlink.net/professionalsoftware/ads/"
        ],
        [
          "Emerlink Encoder",
          "https://emerlink.net/professionalsoftware/encoder/"
        ],
        [
          "Emerlink Decoder",
          "https://emerlink.net/professionalsoftware/decoder/"
        ],
        [
          "Emerlink Platform",
          "https://emerlink.net/products/emerlink-platform/"
        ]
      ],
      "processing": [
        [
          "Emerlink Encoder",
          "https://emerlink.net/professionalsoftware/encoder/"
        ],
        [
          "Emerlink Decoder",
          "https://emerlink.net/professionalsoftware/decoder/"
        ],
        [
          "Emerlink Transcoder",
          "https://emerlink.net/professionalsoftware/transcoder/"
        ],
        [
          "Emerlink Platform",
          "https://emerlink.net/products/emerlink-platform/"
        ]
      ],
      "streams": [
        [
          "Emerlink Multiplexer",
          "https://emerlink.net/professionalsoftware/multiplexer/"
        ],
        [
          "Emerlink Remultiplexer",
          "https://emerlink.net/professionalsoftware/emerlink-remultiplexer/"
        ],
        [
          "Emerlink Switcher",
          "https://emerlink.net/professionalsoftware/switcher/"
        ],
        [
          "Emerlink Splicer",
          "https://emerlink.net/professionalsoftware/splicer/"
        ],
        [
          "Emerlink Wrapper",
          "https://emerlink.net/professionalsoftware/wrapper/"
        ],
        [
          "Emerlink Sub",
          "https://emerlink.net/professionalsoftware/sub/"
        ]
      ],
      "control": [
        [
          "Emerlink SDN Controller",
          "https://emerlink.net/professionalsoftware/sdn-controller/"
        ],
        [
          "Emerlink Audio Matrix",
          "https://emerlink.net/professionalsoftware/audio-matrix/"
        ],
        [
          "Emerlab Control",
          "https://emerlink.net/professionalsoftware/emerlab-control/"
        ]
      ],
      "network": [
        [
          "Emerlink PRO",
          "https://emerlink.net/setevoe_oborudovanie/emerlink-pro/"
        ],
        [
          "Emerlink PRO mini",
          "https://emerlink.net/setevoe_oborudovanie/emerlink-pro-mini/"
        ],
        [
          "Emerlink SAT",
          "https://emerlink.net/setevoe_oborudovanie/emerlink-sat/"
        ]
      ],
      "led": [
        [
          "Светодиодные экраны и контроллеры",
          "https://emerlink.net/distribution/svetodiodnye-ekrany/"
        ]
      ],
      "accessory": [
        [
          "Emerlink Charger",
          "https://emerlink.net/accesorise/emerlink-charger/"
        ],
        [
          "Emerlink Extender",
          "https://emerlink.net/accesorise/emerlink-extender/"
        ],
        [
          "Emerlink Audiocard",
          "https://emerlink.net/accesorise/emerlink-audiocard/"
        ]
      ]
    };
    const solutionLabels = {
      "live": "Прямой эфир и мобильная трансляция",
      "delivery": "Надёжная доставка видео по IP",
      "processing": "Кодирование, декодирование, транскодирование",
      "streams": "ТВ-потоки, реклама и субтитры",
      "control": "Управление, мониторинг или звук",
      "network": "Сеть, спутниковый канал, защищённое соединение",
      "led": "LED-экран, видеостена или контроллер",
      "accessory": "Аксессуар или расширение комплекта"
    };
    const state = { step: 1, solutions: [], priorities: [], lastFocus: null };
    const validation = document.createElement('p');
    validation.className = 'tz2-quiz__validation';
    validation.setAttribute('aria-live', 'polite');
    validation.hidden = true;
    const actions = form.querySelector('.tz2-quiz__actions');
    actions.before(validation);
    const field = (name) => form.elements.namedItem(name);
    const background = () => [document.getElementById('wrapper'), document.querySelector('.product-sticky-bar'), document.getElementById('wpfront-scroll-top-container')].filter(Boolean);
    const clearValidation = () => { validation.hidden = true; validation.textContent = ''; };
    const error = (text) => { validation.textContent = text; validation.hidden = false; return false; };

    function renderRecommendations() {
      const items = new Map();
      state.solutions.forEach((key) => (recommendations[key] || []).forEach((item) => items.set(item[0], item)));
      if (!items.size) items.set('Комплексное решение Emerlink', ['Комплексное решение Emerlink', 'https://emerlink.net/solutions/']);
      const box = document.getElementById('tz2-quiz-recommendation');
      box.replaceChildren();
      const intro = document.createElement('p');
      intro.textContent = 'Предварительно могут подойти:';
      const links = document.createElement('div');
      [...items.values()].slice(0, 6).forEach(([name, url]) => {
        const link = document.createElement('a');
        link.textContent = name + ' ↗';
        if (url === 'https://emerlink.net/products/emerlink-encoder-mini/') {
          link.href = modal.dataset.productUrl;
        } else {
          link.href = url;
          link.target = '_blank';
          link.rel = 'noopener';
        }
        links.append(link);
      });
      box.append(intro, links);
    }

    function showStep(step) {
      state.step = step;
      clearValidation();
      form.querySelectorAll('.tz2-quiz__step').forEach((section) => section.classList.toggle('is-active', Number(section.dataset.step) === step));
      modal.querySelectorAll('.tz2-quiz__progress span').forEach((item, index) => item.classList.toggle('is-active', index < Math.min(step, 4)));
      form.querySelector('.tz2-quiz__back').hidden = step === 1 || step === 5;
      form.querySelector('.tz2-quiz__next').hidden = step >= 4;
      form.querySelector('.tz2-quiz__submit').hidden = step !== 4;
      if (step === 4) renderRecommendations();
      const active = form.querySelector('.tz2-quiz__step.is-active');
      active.scrollTop = 0;
      const focus = active.querySelector('button, input, textarea, select') || active.querySelector('h3');
      if (focus) { if (focus.tagName === 'H3') focus.tabIndex = -1; focus.focus({ preventScroll: true }); }
    }

    function open(event, trigger) {
      event.preventDefault();
      state.lastFocus = trigger;
      if (state.step === 5) {
        form.reset(); state.solutions = []; state.priorities = [];
        form.querySelectorAll('[data-choice], [data-priority]').forEach((button) => {
          button.classList.remove('is-selected'); button.setAttribute('aria-pressed', 'false');
        });
      }
      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.classList.add('tz2-quiz-open');
      background().forEach((el) => { el.inert = true; });
      showStep(1);
    }

    function close() {
      modal.classList.remove('is-open');
      modal.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('tz2-quiz-open');
      background().forEach((el) => { el.inert = false; });
      state.lastFocus?.focus({ preventScroll: true });
    }

    function valid() {
      if (state.step === 1 && !state.solutions.length && !field('otherTask').value.trim()) return error('Выберите направление или коротко опишите задачу своими словами.');
      if (state.step === 4) {
        if (!field('phone').value.trim() && !field('email').value.trim()) return error('Укажите телефон или e-mail, чтобы получить подбор.');
        if (field('email').value && !field('email').validity.valid) return error('Проверьте адрес электронной почты.');
        if (!field('consent').checked) return error('Подтвердите согласие на обработку персональных данных.');
      }
      return true;
    }

    form.querySelectorAll('[data-choice], [data-priority]').forEach((button) => button.setAttribute('aria-pressed', 'false'));
    form.addEventListener('click', (event) => {
      const button = event.target.closest('[data-choice], [data-priority]');
      if (!button) return;
      const list = button.dataset.choice ? state.solutions : state.priorities;
      const value = button.dataset.choice || button.dataset.priority;
      const index = list.indexOf(value);
      if (index >= 0) list.splice(index, 1);
      else if (button.dataset.choice && list.length === 2) { error('Для точного первого подбора выберите не более двух направлений.'); return; }
      else list.push(value);
      button.classList.toggle('is-selected', list.includes(value));
      button.setAttribute('aria-pressed', String(list.includes(value)));
      clearValidation();
    });
    form.querySelector('.tz2-quiz__next').addEventListener('click', () => { if (valid()) showStep(state.step + 1); });
    form.querySelector('.tz2-quiz__back').addEventListener('click', () => showStep(state.step - 1));
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      if (!valid()) return;
      const labels = state.solutions.map((key) => solutionLabels[key]);
      const summary = document.getElementById('tz2-quiz-summary');
      const title = document.createElement('strong'); title.textContent = 'Ваш подбор';
      const details = document.createElement('span'); details.textContent = [labels.join(' · ') || 'Нестандартная задача', ...state.priorities].join(' · ');
      summary.replaceChildren(title, details);
      showStep(5);
    });
    document.addEventListener('click', (event) => {
      const trigger = event.target.closest('a[href="#tz2-quiz-modal"]');
      if (trigger) open(event, trigger);
    });
    modal.querySelectorAll('[data-quiz-close]').forEach((button) => button.addEventListener('click', close));
    document.addEventListener('keydown', (event) => {
      if (!modal.classList.contains('is-open')) return;
      if (event.key === 'Escape') { event.preventDefault(); close(); }
      if (event.key !== 'Tab') return;
      const items = [...modal.querySelectorAll('button, a[href], input, select, textarea')].filter((el) => !el.hidden && !el.disabled && el.getClientRects().length);
      const first = items[0], last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
