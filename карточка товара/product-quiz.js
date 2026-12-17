(function(){
  function init(){
    if(document.getElementById('tz2-quiz-modal')) return;

    document.body.insertAdjacentHTML('beforeend',`<section class="tz2-quiz" id="tz2-quiz-modal" aria-hidden="true" role="dialog" aria-modal="true" aria-labelledby="tz2-quiz-title"><div class="tz2-quiz__backdrop" data-quiz-close></div><div class="tz2-quiz__window"><button class="tz2-quiz__close" type="button" aria-label="Закрыть квиз" data-quiz-close>×</button><div class="tz2-quiz__head"><p class="tz2-quiz__eyebrow">ПОДБОР РЕШЕНИЯ</p><div class="tz2-quiz__title" id="tz2-quiz-title">Расскажите о задаче</div><p>Ответьте на несколько вопросов — это поможет инженеру быстрее предложить точную конфигурацию.</p><div class="tz2-quiz__progress" aria-label="Прогресс"><span class="is-active"></span><span></span><span></span><span></span></div></div><form id="tz2-quiz-form" novalidate><section class="tz2-quiz__step is-active" data-step="1"><div class="tz2-quiz__step-title">1. Что вы хотите решить?</div><p class="tz2-quiz__hint">Можно выбрать до двух направлений.</p><div class="tz2-quiz__options tz2-quiz__options--solutions"><button type="button" data-choice="live">Прямой эфир и мобильная трансляция</button><button type="button" data-choice="delivery">Надёжная доставка видео по IP</button><button type="button" data-choice="processing">Кодирование, декодирование, транскодирование</button><button type="button" data-choice="streams">ТВ-потоки, реклама и субтитры</button><button type="button" data-choice="control">Управление, мониторинг или звук</button><button type="button" data-choice="network">Сеть, спутниковый канал, защищённое соединение</button><button type="button" data-choice="led">LED-экран, видеостена или контроллер</button><button type="button" data-choice="accessory">Аксессуар или расширение действующего комплекта</button></div><label class="tz2-quiz__free"><span>Не нашли подходящий вариант?</span><textarea name="otherTask" rows="2" placeholder="Опишите задачу своими словами"></textarea></label></section><section class="tz2-quiz__step" data-step="2"><div class="tz2-quiz__step-title">2. Что важно для проекта?</div><p class="tz2-quiz__hint">Отметьте всё, что имеет значение.</p><div class="tz2-quiz__options"><button type="button" data-priority="Работа в поле / мобильность">Работа в поле / мобильность</button><button type="button" data-priority="Стационарная аппаратная">Стационарная аппаратная</button><button type="button" data-priority="Программное решение">Программное решение</button><button type="button" data-priority="Интеграция в существующую инфраструктуру">Интеграция в существующую инфраструктуру</button><button type="button" data-priority="Резервирование и высокая надёжность">Резервирование и высокая надёжность</button><button type="button" data-priority="Защищённая связь">Защищённая связь</button></div></section><section class="tz2-quiz__step" data-step="3"><div class="tz2-quiz__step-title">3. Параметры видеотракта</div><p class="tz2-quiz__hint">Если точных данных нет — оставьте поле пустым, инженер уточнит их позже.</p><div class="tz2-quiz__fields"><label><span>Источник или интерфейс</span><select name="source"><option value="">Не знаю / нужна консультация</option><option>SDI</option><option>HDMI</option><option>IP / MPEG-TS</option><option>ASI</option><option>Несколько интерфейсов</option></select></label><label><span>Количество потоков / каналов</span><select name="streams"><option value="">Не определено</option><option>Один</option><option>От 2 до 4</option><option>5 и более</option></select></label><label><span>Срок реализации</span><select name="deadline"><option value="">Не определён</option><option>Срочно, до 2 недель</option><option>В течение месяца</option><option>Более месяца</option></select></label><label><span>Подробности и особые требования</span><textarea name="details" rows="4" placeholder="Например: город, тип сети, разрешение, необходимость резервирования, модель уже установленного оборудования"></textarea></label></div></section><section class="tz2-quiz__step" data-step="4"><div class="tz2-quiz__step-title">4. Куда направить подбор?</div><p class="tz2-quiz__hint">Покажем предварительные направления, а инженер подготовит точное предложение.</p><div class="tz2-quiz__recommendation" id="tz2-quiz-recommendation"></div><div class="tz2-quiz__fields tz2-quiz__contact"><label><span>Ваше имя</span><input name="name" autocomplete="name" placeholder="Как к вам обращаться"></label><label><span>Телефон</span><input name="phone" autocomplete="tel" inputmode="tel" placeholder="+7 (___) ___-__-__"></label><label><span>E-mail</span><input name="email" autocomplete="email" inputmode="email" placeholder="name@company.ru"></label></div><label class="tz2-quiz__consent"><input type="checkbox" name="consent" required><span>Согласен на обработку персональных данных.</span></label><p class="tz2-quiz__error" id="tz2-quiz-error" hidden></p></section><section class="tz2-quiz__step tz2-quiz__success" data-step="5"><div class="tz2-quiz__success-icon">✓</div><div class="tz2-quiz__step-title">Подбор сформирован</div><p>В ней уже есть выбранные параметры и свободное описание задачи. Это демонстрация: данные не отправляются. Для консультации напишите на info@emerlink.net.</p><div id="tz2-quiz-summary"></div></section><div class="tz2-quiz__actions"><button class="tz2-quiz__back" type="button" hidden>Назад</button><button class="tz2-quiz__next" type="button">Продолжить</button><button class="tz2-quiz__submit" type="submit" hidden>Отправить заявку</button></div></form></div></section>`);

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

  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',init); else init();
}());
