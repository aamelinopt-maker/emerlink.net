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
      heroTarget.insertAdjacentHTML('beforeend','<a id="tz2-hero-cta" href="#tz2-quiz-modal" class="button primary is-small lowercase reveal-icon" style="border-radius:56px;padding:10px 20px"><span>Подобрать решение под вашу задачу</span><i class="icon-angle-right" aria-hidden="true"></i></a>');
    }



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
