(function(){
  function insertAfter(node, markup){ if(node) node.insertAdjacentHTML('afterend', markup); }
  function init(){
    if(document.getElementById('tz2-native-about')) return;

    var heroHeadline=document.getElementById('text-2129832142');
    var heroPoints=document.getElementById('text-2190442008');
    var heroLegacyDescription=document.getElementById('text-2497614942');
    if(heroHeadline && heroPoints){
      heroHeadline.innerHTML='<h1 class="tz2-hero-headline">Эмерлинк — лучшие экспертные решения для профессионалов в области обработки и доставки видео для цифрового телерадиовещания</h1>';
      heroPoints.innerHTML='<ul class="tz2-hero-points"><li>Разработка ПО с уникальным функционалом.</li><li>Деятельность в области обработки и доставки видео для цифрового телерадиовещания.</li><li>Собственная линейка оборудования.</li><li>Полный спектр задач по проектированию и интеграции.</li></ul>';
      heroPoints.parentNode.insertBefore(heroHeadline,heroPoints);
      if(heroLegacyDescription) heroLegacyDescription.style.display='none';
    }

    var heroTarget=document.querySelector('#row-1877862343 .col-inner');
    if(heroTarget){
      heroTarget.insertAdjacentHTML('beforeend','<a id="tz2-hero-cta" href="#tz2-quiz-modal" class="button primary is-outline is-small lowercase reveal-icon" style="border-radius:56px;padding:10px 20px"><span>Подобрать решение под вашу задачу</span><i class="icon-angle-right" aria-hidden="true"></i></a>');
    }

    document.body.insertAdjacentHTML('beforeend',`<section class="tz2-quiz" id="tz2-quiz-modal" aria-hidden="true" role="dialog" aria-modal="true" aria-labelledby="tz2-quiz-title"><div class="tz2-quiz__backdrop" data-quiz-close></div><div class="tz2-quiz__window"><button class="tz2-quiz__close" type="button" aria-label="Закрыть квиз" data-quiz-close>×</button><div class="tz2-quiz__head"><p class="tz2-quiz__eyebrow">ПОДБОР РЕШЕНИЯ</p><h2 id="tz2-quiz-title">Расскажите о задаче</h2><p>Ответьте на несколько вопросов — это поможет инженеру быстрее предложить точную конфигурацию.</p><div class="tz2-quiz__progress" aria-label="Прогресс"><span class="is-active"></span><span></span><span></span><span></span></div></div><form id="tz2-quiz-form" novalidate><section class="tz2-quiz__step is-active" data-step="1"><h3>1. Что вы хотите решить?</h3><p class="tz2-quiz__hint">Можно выбрать до двух направлений.</p><div class="tz2-quiz__options tz2-quiz__options--solutions"><button type="button" data-choice="live">Прямой эфир и мобильная трансляция</button><button type="button" data-choice="delivery">Надёжная доставка видео по IP</button><button type="button" data-choice="processing">Кодирование, декодирование, транскодирование</button><button type="button" data-choice="streams">ТВ-потоки, реклама и субтитры</button><button type="button" data-choice="control">Управление, мониторинг или звук</button><button type="button" data-choice="network">Сеть, спутниковый канал, защищённое соединение</button><button type="button" data-choice="led">LED-экран, видеостена или контроллер</button><button type="button" data-choice="accessory">Аксессуар или расширение действующего комплекта</button></div><label class="tz2-quiz__free"><span>Не нашли подходящий вариант?</span><textarea name="otherTask" rows="2" placeholder="Опишите задачу своими словами"></textarea></label></section><section class="tz2-quiz__step" data-step="2"><h3>2. Что важно для проекта?</h3><p class="tz2-quiz__hint">Отметьте всё, что имеет значение.</p><div class="tz2-quiz__options"><button type="button" data-priority="Работа в поле / мобильность">Работа в поле / мобильность</button><button type="button" data-priority="Стационарная аппаратная">Стационарная аппаратная</button><button type="button" data-priority="Программное решение">Программное решение</button><button type="button" data-priority="Интеграция в существующую инфраструктуру">Интеграция в существующую инфраструктуру</button><button type="button" data-priority="Резервирование и высокая надёжность">Резервирование и высокая надёжность</button><button type="button" data-priority="Защищённая связь">Защищённая связь</button></div></section><section class="tz2-quiz__step" data-step="3"><h3>3. Параметры видеотракта</h3><p class="tz2-quiz__hint">Если точных данных нет — оставьте поле пустым, инженер уточнит их позже.</p><div class="tz2-quiz__fields"><label><span>Источник или интерфейс</span><select name="source"><option value="">Не знаю / нужна консультация</option><option>SDI</option><option>HDMI</option><option>IP / MPEG-TS</option><option>ASI</option><option>Несколько интерфейсов</option></select></label><label><span>Количество потоков / каналов</span><select name="streams"><option value="">Не определено</option><option>Один</option><option>От 2 до 4</option><option>5 и более</option></select></label><label><span>Срок реализации</span><select name="deadline"><option value="">Не определён</option><option>Срочно, до 2 недель</option><option>В течение месяца</option><option>Более месяца</option></select></label><label><span>Подробности и особые требования</span><textarea name="details" rows="4" placeholder="Например: город, тип сети, разрешение, необходимость резервирования, модель уже установленного оборудования"></textarea></label></div></section><section class="tz2-quiz__step" data-step="4"><h3>4. Куда направить подбор?</h3><p class="tz2-quiz__hint">Покажем предварительные направления, а инженер подготовит точное предложение.</p><div class="tz2-quiz__recommendation" id="tz2-quiz-recommendation"></div><div class="tz2-quiz__fields tz2-quiz__contact"><label><span>Ваше имя</span><input name="name" autocomplete="name" placeholder="Как к вам обращаться"></label><label><span>Телефон</span><input name="phone" autocomplete="tel" inputmode="tel" placeholder="+7 (___) ___-__-__"></label><label><span>E-mail</span><input name="email" autocomplete="email" inputmode="email" placeholder="name@company.ru"></label></div><label class="tz2-quiz__consent"><input type="checkbox" name="consent" required><span>Согласен на обработку персональных данных.</span></label><p class="tz2-quiz__error" id="tz2-quiz-error" hidden></p></section><section class="tz2-quiz__step tz2-quiz__success" data-step="5"><div class="tz2-quiz__success-icon">✓</div><h3>Подбор сформирован</h3><p>В ней уже есть выбранные параметры и свободное описание задачи. Это демонстрация: данные не отправляются. Для консультации напишите на info@emerlink.net.</p><div id="tz2-quiz-summary"></div></section><div class="tz2-quiz__actions"><button class="tz2-quiz__back" type="button" hidden>Назад</button><button class="tz2-quiz__next" type="button">Продолжить</button><button class="tz2-quiz__submit" type="submit" hidden>Отправить заявку</button></div></form></div></section>`);

    var categoryRow=document.getElementById('row-2033598436');
    if(categoryRow) categoryRow.classList.add('tz2-category-grid');

    var productRow=document.getElementById('row-1671328100');
    if(productRow){
      productRow.classList.add('tz2-products-row');
      productRow.insertAdjacentHTML('afterend','<div class="row tz2-product-controls" aria-label="Прокрутка продуктов"><button class="tz2-product-arrow" type="button" aria-label="Предыдущий продукт" data-tz2-scroll="-1">←</button><button class="tz2-product-arrow" type="button" aria-label="Следующий продукт" data-tz2-scroll="1">→</button></div>');
      document.querySelectorAll('[data-tz2-scroll]').forEach(function(button){button.addEventListener('click',function(){productRow.scrollBy({left:Number(button.dataset.tz2Scroll)*productRow.clientWidth*.78,behavior:'smooth'});});});
    }

    var categorySection=document.getElementById('section_1723464461');
    insertAfter(categorySection, `
      <section class="tz2-native-section" id="tz2-native-about">
        <div class="row"><div class="col small-12"><div class="col-inner"><div class="tz2-native-about">
          <div><h2 class="tz2-native-title">О компании</h2><p class="tz2-native-copy">Emerlink разрабатывает и поставляет профессиональные решения для обработки, кодирования, декодирования и доставки видеосигнала. Мы начинаем работу с понимания всей цепочки: от источника видео до экрана или удалённой площадки.</p><p class="tz2-native-copy" style="margin-top:16px">Инженеры помогают подобрать совместимую конфигурацию, встроить её в существующую инфраструктуру и сопровождать решение на этапе внедрения.</p></div>
          <div class="tz2-native-advantages"><div class="tz2-native-advantage"><strong>Системный подход</strong><span>Оцениваем весь видеотракт, а не отдельное устройство.</span></div><div class="tz2-native-advantage"><strong>Собственные решения</strong><span>Оборудование и программное обеспечение для профессиональных задач.</span></div><div class="tz2-native-advantage"><strong>Совместимость</strong><span>Помогаем интегрировать продукты в существующую среду.</span></div><div class="tz2-native-advantage"><strong>Поддержка</strong><span>Консультируем до поставки и во время эксплуатации.</span></div></div>
        </div></div></div></div>
      </section>`);

    var clientsSection=document.getElementById('section_1781247055');
    insertAfter(clientsSection, `
      <section class="tz2-native-section tz2-native-section--white" id="tz2-native-proof">
        <div class="row"><div class="col small-12"><div class="col-inner"><h2 class="tz2-native-title">Отзывы клиентов</h2><div class="tz2-native-review-list tz2-native-review-list--grid"><article class="tz2-native-review"><div><strong>Евгения</strong><span>6 февраля</span></div><b aria-label="Оценка 5 из 5">★★★★★</b><p>Брали у Emerlink оборудование для трансляции рыболовного турнира — остались очень довольны! Всё работало чётко, без сбоев, качество картинки и звука на уровне.</p></article><article class="tz2-native-review"><div><strong>Михаил Ясинский</strong><span>22 октября 2019</span></div><b aria-label="Оценка 5 из 5">★★★★★</b><p>Отличная компания, ребята знают свою работу. Работал с ними не раз, стараются всегда помочь в организации мероприятия.</p></article><article class="tz2-native-review"><div><strong>Виктор Томин</strong><span>22 марта 2020</span></div><b aria-label="Оценка 5 из 5">★★★★★</b><p>Работают хорошо. С задачами справляются.</p></article></div><div class="tz2-native-reviews-more"><a class="tz2-native-proof-link" href="https://emerlink.net/reviews/">Все отзывы →</a></div></div></div></div>
      </section>`);

    var casesSection=document.getElementById('section_1678339344');
    insertAfter(casesSection, `
      <section class="tz2-native-section tz2-native-section--white" id="tz2-native-news">
        <div class="row"><div class="col small-12"><div class="col-inner"><h2 class="tz2-native-title">Последние публикации</h2><div class="tz2-native-news"><article><time>ПРАКТИКА / IP-ВИДЕО</time><h3>Как выбрать кодер и декодер для передачи видеосигнала</h3><p>Ключевые параметры, которые стоит оценить до формирования спецификации.</p></article><article><time>ТЕХНОЛОГИИ / SRT</time><h3>SRT в профессиональном видеотракте: простое объяснение</h3><p>Для чего протокол используют при доставке видео по нестабильным сетям.</p></article><article><time>РЕШЕНИЯ / AV</time><h3>Из чего состоит надёжная система распределения видео</h3><p>Ориентир по компонентам: от источника видеосигнала до средства отображения.</p></article></div></div></div></div>
      </section>
      <section class="tz2-feedback" id="tz2-feedback"><div class="row"><div class="col small-12"><div class="col-inner"><div class="tz2-feedback-card"><h2>Запросить консультацию</h2><form class="tz2-feedback-form" id="tz2-feedback-form"><input type="tel" required aria-label="Номер телефона" placeholder="Номер телефона"><input type="email" required aria-label="Электронная почта" placeholder="E-mail"><textarea aria-label="Описание проекта" placeholder="Расскажите подробнее о вашем проекте"></textarea><button type="submit">Получить предложение</button><p class="tz2-feedback-consent">Нажимая кнопку, вы соглашаетесь на обработку персональных данных. <a href="wp-content/uploads/2025/11/Soglasie.pdf">Подробнее о согласии</a>.</p><p class="tz2-feedback-message" hidden>Спасибо! В демонстрационной версии страницы заявка не отправляется.</p></form></div></div></div></div></section><section class="tz2-native-subscribe" id="tz2-subscribe"><div class="row"><div class="col small-12"><div class="col-inner"><div class="tz2-native-subscribe__row"><div><h2>Получайте новости и материалы Emerlink</h2><p>Новые продукты, полезные разборы и обновления — коротко и по делу.</p></div><form class="tz2-native-form" id="tz2-subscribe-form"><input type="email" required aria-label="Ваш e-mail" placeholder="Ваш e-mail"><button type="submit">Подписаться</button><p class="tz2-native-form-message" hidden>Спасибо! В демонстрационной версии страницы адрес не отправляется в сервис рассылок.</p></form></div></div></div></div></section>`);

    var newsSection=document.getElementById('tz2-native-news');
    if(newsSection){
      newsSection.querySelectorAll('.tz2-native-news article').forEach(function(article){
        article.insertAdjacentHTML('afterbegin','<div class="tz2-news-emblem"><img src="wp-content/uploads/2025/11/picture_9f35aaef832f4442b37ea4c53c1df1b1-1-400x400.png" alt="Emerlink"></div>');
      });
    }

    var feedbackForm=document.getElementById('tz2-feedback-form');
    if(feedbackForm){feedbackForm.addEventListener('submit',function(event){event.preventDefault();feedbackForm.querySelector('.tz2-feedback-message').hidden=false;});}

    var heroCta=document.getElementById('tz2-hero-cta');
    var quiz=document.getElementById('tz2-quiz-modal');
    var quizForm=document.getElementById('tz2-quiz-form');
    var quizIntro=quiz&&quiz.querySelector('.tz2-quiz__head>p:not(.tz2-quiz__eyebrow)');
    if(quizIntro) quizIntro.remove();
    if(quiz && quizForm){
      var quizState={step:1,solutions:[],priorities:[],lastFocus:null};
      var recommendations={
        live:[['Emerlink Video 3.0','https://emerlink.net/products/emerlink-video-3-0/'],['Emerlink Encoder Mini','https://emerlink.net/products/emerlink-encoder-mini/'],['Emerlink Duplex','https://emerlink.net/products/emerlink-duplex/']],
        delivery:[['Emerlink ADS','https://emerlink.net/professionalsoftware/ads/'],['Emerlink Encoder','https://emerlink.net/professionalsoftware/encoder/'],['Emerlink Decoder','https://emerlink.net/professionalsoftware/decoder/'],['Emerlink Platform','https://emerlink.net/products/emerlink-platform/']],
        processing:[['Emerlink Encoder','https://emerlink.net/professionalsoftware/encoder/'],['Emerlink Decoder','https://emerlink.net/professionalsoftware/decoder/'],['Emerlink Transcoder','https://emerlink.net/professionalsoftware/transcoder/'],['Emerlink Platform','https://emerlink.net/products/emerlink-platform/']],
        streams:[['Emerlink Multiplexer','https://emerlink.net/professionalsoftware/multiplexer/'],['Emerlink Remultiplexer','https://emerlink.net/professionalsoftware/emerlink-remultiplexer/'],['Emerlink Switcher','https://emerlink.net/professionalsoftware/switcher/'],['Emerlink Splicer','https://emerlink.net/professionalsoftware/splicer/'],['Emerlink Wrapper','https://emerlink.net/professionalsoftware/wrapper/'],['Emerlink Sub','https://emerlink.net/professionalsoftware/sub/']],
        control:[['Emerlink SDN Controller','https://emerlink.net/professionalsoftware/sdn-controller/'],['Emerlink Audio Matrix','https://emerlink.net/professionalsoftware/audio-matrix/'],['Emerlab Control','https://emerlink.net/professionalsoftware/emerlab-control/']],
        network:[['Emerlink PRO','https://emerlink.net/setevoe_oborudovanie/emerlink-pro/'],['Emerlink PRO mini','https://emerlink.net/setevoe_oborudovanie/emerlink-pro-mini/'],['Emerlink SAT','https://emerlink.net/setevoe_oborudovanie/emerlink-sat/']],
        led:[['Светодиодные экраны и контроллеры','https://emerlink.net/distribution/svetodiodnye-ekrany/']],
        accessory:[['Emerlink Charger','https://emerlink.net/accesorise/emerlink-charger/'],['Emerlink Extender','https://emerlink.net/accesorise/emerlink-extender/'],['Emerlink Audiocard','https://emerlink.net/accesorise/emerlink-audiocard/']]
      };
      var solutionLabels={live:'Прямой эфир и мобильная трансляция',delivery:'Надёжная доставка видео по IP',processing:'Кодирование, декодирование, транскодирование',streams:'ТВ-потоки, реклама и субтитры',control:'Управление, мониторинг или звук',network:'Сеть, спутниковый канал, защищённое соединение',led:'LED-экран, видеостена или контроллер',accessory:'Аксессуар или расширение комплекта'};
      var validation=document.createElement('p');
      validation.className='tz2-quiz__validation';
      validation.setAttribute('aria-live','polite');
      validation.hidden=true;
      quizForm.querySelector('.tz2-quiz__actions').before(validation);
      function clearValidation(){validation.hidden=true;validation.textContent='';}
      function showValidation(message){validation.textContent=message;validation.hidden=false;}
      function renderRecommendation(){
        var list=[];
        quizState.solutions.forEach(function(key){(recommendations[key]||[]).forEach(function(item){if(!list.some(function(current){return current[0]===item[0];})) list.push(item);});});
        if(!list.length) list=[['Комплексное решение Emerlink','https://emerlink.net/solutions/']];
        document.getElementById('tz2-quiz-recommendation').innerHTML='<p>Предварительно могут подойти:</p><div>'+list.slice(0,6).map(function(item){return '<a href="'+item[1]+'" target="_blank" rel="noopener">'+item[0]+' <span>↗</span></a>';}).join('')+'</div>';
      }
      function showStep(step){
        quizState.step=step; clearValidation();
        quizForm.querySelectorAll('.tz2-quiz__step').forEach(function(section){section.classList.toggle('is-active',Number(section.dataset.step)===step);});
        quiz.querySelectorAll('.tz2-quiz__progress span').forEach(function(item,index){item.classList.toggle('is-active',index<Math.min(step,4));});
        quizForm.querySelector('.tz2-quiz__back').hidden=step===1||step===5;
        quizForm.querySelector('.tz2-quiz__next').hidden=step>=4;
        quizForm.querySelector('.tz2-quiz__submit').hidden=step!==4;
        if(step===4) renderRecommendation();
        var first=quizForm.querySelector('.tz2-quiz__step.is-active button,.tz2-quiz__step.is-active input,.tz2-quiz__step.is-active textarea,.tz2-quiz__step.is-active select');
        if(first) first.focus();
      }
      function openQuiz(event){if(event) event.preventDefault();quizState.lastFocus=document.activeElement;quiz.classList.add('is-open');quiz.setAttribute('aria-hidden','false');document.body.classList.add('tz2-quiz-open');showStep(1);}
      function closeQuiz(){quiz.classList.remove('is-open');quiz.setAttribute('aria-hidden','true');document.body.classList.remove('tz2-quiz-open');if(quizState.lastFocus) quizState.lastFocus.focus();}
      function isStepValid(){
        if(quizState.step===1 && !quizState.solutions.length && !quizForm.elements.otherTask.value.trim()){showValidation('Выберите направление или коротко опишите задачу своими словами.');return false;}
        if(quizState.step===4){
          var hasContact=quizForm.elements.phone.value.trim()||quizForm.elements.email.value.trim();
          if(!hasContact){showValidation('Укажите телефон или e-mail, чтобы получить подбор.');return false;}
          if(!quizForm.elements.consent.checked){showValidation('Подтвердите согласие на обработку персональных данных.');return false;}
        }
        return true;
      }
      quizForm.addEventListener('click',function(event){
        var option=event.target.closest('[data-choice],[data-priority]');
        if(!option) return;
        if(option.dataset.choice){
          var key=option.dataset.choice,at=quizState.solutions.indexOf(key);
          if(at>-1){quizState.solutions.splice(at,1);option.classList.remove('is-selected');}
          else if(quizState.solutions.length<2){quizState.solutions.push(key);option.classList.add('is-selected');}
          else showValidation('Для точного первого подбора выберите не более двух направлений.');
        }else{var priority=option.dataset.priority,priorityAt=quizState.priorities.indexOf(priority);if(priorityAt>-1){quizState.priorities.splice(priorityAt,1);option.classList.remove('is-selected');}else{quizState.priorities.push(priority);option.classList.add('is-selected');}}
      });
      quizForm.querySelector('.tz2-quiz__next').addEventListener('click',function(){if(isStepValid()) showStep(quizState.step+1);});
      quizForm.querySelector('.tz2-quiz__back').addEventListener('click',function(){showStep(quizState.step-1);});
      quizForm.addEventListener('submit',function(event){
        event.preventDefault(); if(!isStepValid()) return;
        var labels=quizState.solutions.map(function(key){return solutionLabels[key];});
        document.getElementById('tz2-quiz-summary').innerHTML='<strong>Ваша заявка</strong><span>'+((labels.length?labels.join(' · '):'Нестандартная задача')+(quizState.priorities.length?' · '+quizState.priorities.join(' · '):''))+'</span>';
        showStep(5);
      });
      if(heroCta) heroCta.addEventListener('click',openQuiz);
      quiz.querySelectorAll('[data-quiz-close]').forEach(function(button){button.addEventListener('click',closeQuiz);});
      document.addEventListener('keydown',function(event){if(event.key==='Escape'&&quiz.classList.contains('is-open')) closeQuiz();});
    }

    var form=document.getElementById('tz2-subscribe-form');
    if(form){form.addEventListener('submit',function(event){event.preventDefault();form.querySelector('.tz2-native-form-message').hidden=false;});}

    window.setTimeout(function(){
      var registrySlider=document.querySelector('#slider-1894436720 .slider');
      if(registrySlider && window.jQuery && window.jQuery.fn && window.jQuery.fn.flickity){
        try{if(window.jQuery(registrySlider).data('flickity')) window.jQuery(registrySlider).flickity('destroy');}catch(error){}
      }
      if(registrySlider && window.Flickity){
        try{var flickityInstance=window.Flickity.data(registrySlider);if(flickityInstance) flickityInstance.destroy();}catch(error){}
      }
      if(registrySlider) registrySlider.classList.remove('slider');
      window.dispatchEvent(new Event('resize'));
    },300);
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',init); else init();
}());
