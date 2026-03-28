/* === CosmoMap — main.js === */
(function () {
  'use strict';

  /* ========== i18n ========== */
  var TEXTS = {
    ru: {
      nav_styles: 'Стили',
      nav_how: 'Как работает',
      nav_prices: 'Цены',
      nav_reviews: 'Отзывы',
      nav_faq: 'FAQ',
      nav_cta: 'Создать карту',
      hero_badge: 'Уже создано 12 000+ карт',
      hero_h1: 'Персонализированная звёздная карта — <span class="accent">уникальный подарок</span> за 5 минут',
      hero_subtitle: 'Точное расположение звёзд в ваш особенный момент. Выберите дату, время и место — получите готовый постер мгновенно.',
      hero_cta: 'Создать свою карту',
      hero_cta2: 'Смотреть стили',
      hero_caption: '"Ночь нашей встречи"',
      adv_title: 'Почему выбирают CosmoMap',
      adv1_title: 'Готово за 5 минут',
      adv1_desc: 'PDF приходит мгновенно после оплаты. Не нужно ждать — распечатайте в любой типографии или дома.',
      adv2_title: 'Научная точность',
      adv2_desc: 'Используем астрономический каталог Hipparcos. Каждая звезда — на своём реальном месте в небе.',
      adv3_title: 'Полная персонализация',
      adv3_desc: 'Любая дата, любое время, любое место на Земле. Добавьте персональное послание — и карта станет по-настоящему вашей.',
      adv4_title: 'Бесплатное исправление',
      adv4_desc: 'Допустили ошибку в дате или имени? Исправим бесплатно — просто напишите нам.',
      cat_title: 'Выберите стиль вашей звёздной карты',
      cat_subtitle: '5 уникальных дизайнов — от минимализма до романтики. Каждый доступен в форматах A4, A3, A2 и B2.',
      style1_name: 'Классик',
      style2_name: 'Романтик',
      style3_name: 'Минимализм',
      style4_name: 'Космос',
      style5_name: 'Ночь',
      style_price: 'от 990 руб.',
      price_a4: '990 руб.',
      price_a3: '1 490 руб.',
      price_a2: '1 990 руб.',
      price_b2: '2 490 руб.',
      cat_cta: 'Создать карту',
      steps_title: 'Создайте карту за 3 простых шага',
      step1_title: 'Выберите дизайн',
      step1_desc: 'Пять стилей на любой вкус — от лаконичного до романтичного. Каждый выглядит стильно в любом интерьере.',
      step2_title: 'Настройте карту',
      step2_desc: 'Укажите дату, время и место. Добавьте заголовок и персональное послание. Мы покажем превью до оплаты.',
      step3_title: 'Получите мгновенно',
      step3_desc: 'После оплаты PDF приходит на почту. Распечатайте в типографии, фотоцентре или дома — и подарок готов.',
      steps_cta: 'Попробовать сейчас',
      gallery_title: 'Как звёздные карты смотрятся в интерьере',
      gallery_subtitle: 'Реальные фотографии от наших покупателей',
      gallery_cta: 'Создать свою',
      occ_title: 'Идеальный подарок на любой повод',
      occ1_title: 'День рождения', occ1_desc: 'Подарите карту неба в день, когда началась их история',
      occ2_title: 'Годовщина', occ2_desc: 'Звёзды, которые светили в вашу первую ночь вместе',
      occ3_title: 'Рождение ребёнка', occ3_desc: 'Небо в момент, когда ваш мир изменился навсегда',
      occ4_title: 'Свадьба', occ4_desc: 'Звёздная карта вашего «да» — подарок, который останется навечно',
      occ5_title: 'Первая встреча', occ5_desc: 'Помните тот вечер? Звёзды помнят тоже',
      occ6_title: 'Помолвка', occ6_desc: 'Момент, когда всё стало серьёзно — в звёздах',
      occ7_title: 'День знакомства', occ7_desc: 'Карта неба в тот самый день — романтичнее не придумать',
      occ8_title: 'Памятная дата', occ8_desc: 'Любой момент, который хочется сохранить навсегда',
      occ_cta: 'Выбрать подарок',
      rev_title: 'Что говорят наши покупатели',
      rev_badge: '12 000+ счастливых клиентов',
      rev1_quote: '«Заказала карту на день рождения мужа — он был в восторге! Никогда бы не подумала, что постер со звёздами может вызвать столько эмоций. Повесили в спальне — смотрится идеально.»',
      rev1_name: 'Марина', rev1_city: 'Москва',
      rev2_quote: '«Нужен был подарок коллеге — сделал карту за 5 минут перед выходом из офиса. Распечатал в типографии рядом с домом. Быстро, красиво, без лишних заморочек.»',
      rev2_name: 'Алексей', rev2_city: 'Санкт-Петербург',
      rev3_quote: '«Подарила мужу на годовщину — карту неба нашей первой встречи. Он реально растрогался. Это тот подарок, который не положишь на полку и не забудешь.»',
      rev3_name: 'Екатерина', rev3_city: 'Алматы',
      rev4_quote: '«Заказала карту на рождение дочки. Теперь в детской висит небо того самого утра, когда она появилась. Каждый раз смотрю — и мурашки.»',
      rev4_name: 'Ольга', rev4_city: 'Новосибирск',
      rev5_quote: '«Жена любит минимализм в интерьере — карта вписалась идеально. Заказал в формате A2, напечатал на плотной бумаге. Выглядит дорого, а стоит копейки.»',
      rev5_name: 'Дмитрий', rev5_city: 'Казань',
      rev6_quote: '«Заказала родителям на 30-летие свадьбы. Когда мама увидела — расплакалась. Говорит, вживую ещё красивее, чем на экране. Лучший подарок, что я делала.»',
      rev6_name: 'Анна', rev6_city: 'Краснодар',
      faq_title: 'Частые вопросы о звёздных картах',
      faq1_q: 'Как заказать звёздную карту онлайн?',
      faq1_a: 'Выберите стиль дизайна, укажите дату, время и место, добавьте надпись — и оплатите заказ. PDF с вашей персональной картой придёт на email мгновенно после оплаты.',
      faq2_q: 'Можно ли создать карту звёздного неба на будущую дату?',
      faq2_a: 'Да, вы можете создать карту на любую дату — прошлую, настоящую или будущую. Мы рассчитываем положение звёзд по астрономическому каталогу Hipparcos для любого момента времени.',
      faq3_q: 'Какие форматы и размеры доступны для печати?',
      faq3_a: 'Доступны форматы A4 (210\u00d7297 мм), A3 (297\u00d7420 мм), A2 (420\u00d7594 мм) и B2 (500\u00d7707 мм). PDF подготовлен для печати в высоком разрешении — подойдёт для любой типографии.',
      faq4_q: 'Насколько точная карта звёздного неба?',
      faq4_a: 'Мы используем каталог Hipparcos — тот же, что применяют профессиональные астрономы. Положение каждой звезды рассчитывается с научной точностью для указанных вами даты, времени и координат.',
      faq5_q: 'Где лучше распечатать звёздную карту?',
      faq5_a: 'Подойдёт любая типография или фотоцентр. Рекомендуем плотную матовую бумагу (от 200 г/м\u00b2) для лучшего результата. Также можно напечатать на холсте — получится как картина.',
      faq6_q: 'Сколько стоит звёздная карта?',
      faq6_a: 'Цена зависит от формата: A4 — от 990 руб., A3 — от 1 490 руб., A2 — от 1 990 руб., B2 — от 2 490 руб. Все стили дизайна доступны в каждом формате.',
      faq7_q: 'Как быстро я получу свою карту?',
      faq7_a: 'Мгновенно. Сразу после оплаты PDF приходит на вашу электронную почту. Никакого ожидания — можете сразу нести в печать.',
      faq8_q: 'Можно ли исправить ошибку в карте после заказа?',
      faq8_a: 'Да, если вы допустили ошибку в дате, месте или надписи — напишите нам, и мы бесплатно пересоздадим карту с правильными данными.',
      faq9_q: 'Какие способы оплаты принимаете?',
      faq9_a: 'Банковские карты (Visa, Mastercard, МИР), Apple Pay, Google Pay. Оплата проходит через защищённый платёжный шлюз.',
      faq10_q: 'Звёздная карта — это хороший подарок?',
      faq10_a: 'Это один из самых трогательных подарков. Вы дарите не просто постер, а момент — ночное небо в день рождения, первой встречи или свадьбы. 12 000+ людей уже выбрали CosmoMap для подарка.',
      final_h2: 'У каждого момента — своё небо. <span class="accent">Сохраните своё.</span>',
      final_subtitle: 'Создайте персональную звёздную карту прямо сейчас. Это займёт всего 5 минут — а останется навсегда.',
      final_cta: 'Создать свою карту',
      fixed_cta: 'Создать карту',
      footer_rights: 'Все права защищены.',
      footer_legal: 'ИП Чепурина Дарья Анатольевна, ИНН 425300104691',
      footer_privacy: 'Политика конфиденциальности',
      footer_offer: 'Оферта',
      toast_messages: [
        'Мария из <span class="city">Москвы</span> только что создала карту на годовщину',
        'Артём из <span class="city">Алматы</span> заказал карту в стиле Классик',
        'Ольга из <span class="city">Казани</span> создала карту на рождение сына',
        'Дмитрий из <span class="city">Новосибирска</span> заказал карту в формате A2',
        'Анна из <span class="city">Краснодара</span> создала карту на свадьбу',
        'Иван из <span class="city">Екатеринбурга</span> заказал карту на день рождения',
        'Елена из <span class="city">Минска</span> создала карту на первую встречу',
        'Сергей из <span class="city">Санкт-Петербурга</span> заказал карту в стиле Ночь',
        'Наталья из <span class="city">Самары</span> создала карту на помолвку',
        'Александр из <span class="city">Ростова</span> заказал карту в стиле Романтик',
        'Марина из <span class="city">Уфы</span> создала карту на рождение дочки',
        'Павел из <span class="city">Челябинска</span> заказал карту на годовщину свадьбы'
      ]
    },
    kk: {
      nav_styles: 'Stilder',
      nav_how: 'Qalay jumys isteydi',
      nav_prices: 'Bagalar',
      nav_reviews: 'Pikirler',
      nav_faq: 'FAQ',
      nav_cta: 'Karta jasau',
      hero_badge: '12 000+ karta jasaldy',
      hero_h1: 'Zhekelendirgen zhuldyz kartasy — <span class="accent">erekshe syylyk</span> 5 minutta',
      hero_subtitle: 'Sizdin erekshe satinizdegi zhuldyzdardyn natyq ornalasuy. Kuni, uaqyty men ornyn tandanyz — daiyn posterdi lezde alynyz.',
      hero_cta: 'Oz kartanyzdy jasanyz',
      hero_cta2: 'Stilderdi qaranyz',
      hero_caption: '"Kezdesken tunimiz"',
      adv_title: 'Nege CosmoMap tandaidy',
      adv1_title: '5 minuttta daiyn',
      adv1_desc: 'PDF tolemnen keyin lezde keledi. Kutudyn qazhet zhok — kez kelgen baspaphanada nemese uide basyp shygarynyz.',
      adv2_title: 'Gylymi daldik',
      adv2_desc: 'Hipparcos astronomiyalyk katalogyn qoldanamyz. Arbiyr zhuldyz — aspanda oz natyq ornynda.',
      adv3_title: 'Tolyq zhekelendiru',
      adv3_desc: 'Kez kelgen kun, kez kelgen uaqyt, Zherdegi kez kelgen oryn. Zheke hat qosynyz — karta shynyymen sizdin bolady.',
      adv4_title: 'Tegyn tuzetu',
      adv4_desc: 'Kunda nemese atta qate zhiberdiniz be? Tegyn tuzetemiz — bizge zhazganyz zhetelik.',
      cat_title: 'Zhuldyz kartanyzga stil tandanyz',
      cat_subtitle: '5 erekshe dizayn — minimalizmnen romantikaga deyin. Arqaysysy A4, A3, A2 zhane B2 formatynda.',
      style1_name: 'Klassik',
      style2_name: 'Romantik',
      style3_name: 'Minimalizm',
      style4_name: 'Kosmos',
      style5_name: 'Tun',
      style_price: '990 rub. bastap',
      price_a4: '990 rub.',
      price_a3: '1 490 rub.',
      price_a2: '1 990 rub.',
      price_b2: '2 490 rub.',
      cat_cta: 'Karta jasau',
      steps_title: '3 qarapaiym qadammen karta jasanyz',
      step1_title: 'Dizayn tandanyz',
      step1_desc: 'Bes stil kez kelgen talqamga — qysqasha stilden romantikaga deyin. Arqaysysy kez kelgen intererde saldi korinedi.',
      step2_title: 'Kartany baptyandyrynyz',
      step2_desc: 'Kundi, uaqytty men ornyn korstetiniz. Taqyryp pen zheke hat qosynyz. Tolemnen buryn aldyn ala korinistin korsetemiz.',
      step3_title: 'Lezde alynyz',
      step3_desc: 'Tolemnen keyin PDF poshtaga keledi. Baspaphanada, fotocentrde nemese uide basyp shygarynyz — syylyk daiyn.',
      steps_cta: 'Qazir synap koriniz',
      gallery_title: 'Zhuldyz kartalary intererge qalai siyady',
      gallery_subtitle: 'Satyp alushylardyn natyq surettteri',
      gallery_cta: 'Ozindikti jasa',
      occ_title: 'Kez kelgen merekega men sebepke taptyrmas syylyk',
      occ1_title: 'Tugan kun', occ1_desc: 'Olardyn tarikhy bastalgan kungi aspan kartasyn syylanyz',
      occ2_title: 'Mereitoy', occ2_desc: 'Birge otkizgen algashqy tuninizde zhanip turgan zhuldyzdar',
      occ3_title: 'Bala tuuyluy', occ3_desc: 'Sizdin aleminiz mangilikke ozgergen sattegi aspan',
      occ4_title: 'Uylenu toy', occ4_desc: 'Sizdin "ia" dedeniizdin zhuldyz kartasy — mangige qalatyyn syylyk',
      occ5_title: 'Algashqy kezdesu', occ5_desc: 'Sol keshti esinizde me? Zhuldyzdar da esteyde',
      occ6_title: 'Kudalasuv', occ6_desc: 'Barlygy zhiddi bolgan sat — zhuldyzdarda',
      occ7_title: 'Tanysqan kun', occ7_desc: 'Sol kungi aspan kartasy — ondan romantik eshteneni oilap tabu mumin emes',
      occ8_title: 'Eskerlik kuni', occ8_desc: 'Mangilikke saqtau kelgen kez kelgen sat',
      occ_cta: 'Syylyk tanday',
      rev_title: 'Satyp alushylarymyz ne deydi',
      rev_badge: '12 000+ baqytty klient',
      rev1_quote: '«Kuniyeuimne tugan kunine karta tapsyrys berdim — ol quttyktydy! Zhuldyzdy poster bunshalyk kobirek emotsiya tuygyzdyra alatynyn esh oilamappyn. Zhatatyqbolmege ilindy — taptyrmas korinedi.»',
      rev1_name: 'Marina', rev1_city: 'Maskeu',
      rev2_quote: '«Ariptesime syylyk kerek edi — keshtenn shygar aldynda 5 minuttta karta jasadym. Uydyn zhanyndagy baspaphanada basyp shygardym. Tez, adem, artyk mashyqsyz.»',
      rev2_name: 'Aleksey', rev2_city: 'Sankt-Peterburg',
      rev3_quote: '«Kuniyeuime mereitoiga syiladym — algashqy kezdesuimizdegi aspan kartasyn. Ol shynymen qozghaldy. Bul taqtaga qoiylmaityyn zhane umytylatyn syylyk.»',
      rev3_name: 'Ekaterina', rev3_city: 'Almaty',
      rev4_quote: '«Qyzymnyng tuylgan kunine karta tapsyrys berdim. Endi balalar bolmesinde ol tanertendegi aspan ilinip tur. Ar ret qaraiganda — shymyrlaim ketedi.»',
      rev4_name: 'Olga', rev4_city: 'Novosibirsk',
      rev5_quote: '«Aielim intererge minimalizmdi unatady — karta taptyrmas siady. A2 formatynda tapsyrys berdim, tygyyz qagyzga basyp shygardym. Qymbatraq korinedi, al bagasy arzanyraq.»',
      rev5_name: 'Dmitriy', rev5_city: 'Qazan',
      rev6_quote: '«Ata-anama uylenu toiynyn 30 zhyldygyna tapsyrys berdim. Anam korgende — zhylady. Ekranda koringennen gory tirisi odai adem deydi. Men jasagan en zhaqsy syylyk.»',
      rev6_name: 'Anna', rev6_city: 'Krasnodar',
      faq_title: 'Zhuldyz kartalary turaly zhii qoiylatyyn suraqtar',
      faq1_q: 'Zhuldyz kartasyn onlain qalai tapsyrys beruge bolady?',
      faq1_a: 'Dizayn stilin tandanyz, kunin, uaqytyn men ornyn korstetiniz, zhazba qosynyz — zhane toleiniz. Sizdin zheke kartanyz bar PDF emailge tolemnen keyin lezde keledi.',
      faq2_q: 'Zhuldyz aspan kartasyn bolashaq kunga jasauga bola ma?',
      faq2_a: 'Iya, kez kelgen kunga — otken, qazirgi nemese bolashaq kunga karta jasay alasyz. Hipparcos astronomiyalyk katalogymen kez kelgen uaqyt satine zhuldyzdardyn ornyn esepteiimiz.',
      faq3_q: 'Qalay formattar men olsheymder basyp shygaru ushin qolzhetimdi?',
      faq3_a: 'A4 (210\u00d7297 mm), A3 (297\u00d7420 mm), A2 (420\u00d7594 mm) zhane B2 (500\u00d7707 mm) formattery qolzhetimdi. PDF zhoghary azhyraty. lyqta basyp shygaru ushin dayyyndalgan.',
      faq4_q: 'Zhuldyz aspan kartasy qanshalykty daldik?',
      faq4_a: 'Kasipqoi astronomdarmen birdeiy Hipparcos kataloghyn qoldanamyz. Arbiyr zhuldyzdyn orny sizdin korsketken kunin, uaqytyn men kordinatynyzga gylymi daldikpen esepteledi.',
      faq5_q: 'Zhuldyz kartasyn qaida basyp shygarghan zhaqsy?',
      faq5_a: 'Kez kelgen baspapkhana nemese fotocentr keledi. Zhaqsy natizhe ushin tyghyz mat qaghaz (200 g/m\u00b2-den) usynamyz. Sondai-aq kanvasta basuyga bolady — surt siyaqty bolady.',
      faq6_q: 'Zhuldyz kartasy qansha turady?',
      faq6_a: 'Baga formatqa bailanysty: A4 — 990 rub., A3 — 1 490 rub., A2 — 1 990 rub., B2 — 2 490 rub. Barlyq dizayn stilder arbiyr formatda qolzhetimdi.',
      faq7_q: 'Kartamdy qanshalykty tez alamyn?',
      faq7_a: 'Lezde. Tolemnen keyin PDF lezde elekttrondy poshtanyzga keledi. Kutudyn qazhet zhok — lezde basyp shygaruga aparuyngyzga bolady.',
      faq8_q: 'Tapsyrys bergen keyin kartadagy qateni tuzetuge bola ma?',
      faq8_a: 'Iya, eger siz kunda, ornynda nemese zhazuynda qate zhibersenniz — bizge zhazyngyz, biz kartany durys derekterimen tegyn qaita jasaiymyz.',
      faq9_q: 'Tolem qandai tasildermen qabyldalady?',
      faq9_a: 'Bank kartalary (Visa, Mastercard, MIR), Apple Pay, Google Pay. Tolem qorghalgan tolem shluyzi arqyly otedi.',
      faq10_q: 'Zhuldyz kartasy — bul zhaqsy syylyk pa?',
      faq10_a: 'Bul en tolghanystyratyyn syyliqtardyn biri. Siz zhay poster emes, al sat syiylaisyz — tuylghan kun, algashqy kezdesu nemese uylenu toiyyndaghy tungi aspan. 12 000+ adam CosmoMap-ty syylyk ushin tandady.',
      final_h2: 'Arbiyr sattin ozi aspan bar. <span class="accent">Ozinizdin saqtanyz.</span>',
      final_subtitle: 'Dali qazir zheke zhuldyz kartasyn jasanyz. Bul bary 5 minut alady — al mangige qalady.',
      final_cta: 'Oz kartanyzdy jasanyz',
      fixed_cta: 'Karta jasau',
      footer_rights: 'Barlyq quqyqtar qorgalghan.',
      footer_legal: 'ZhK Chepurina Darya Anatolyevna, ZHSN 425300104691',
      footer_privacy: 'Qupiyalylyq sayasaty',
      footer_offer: 'Oferta',
      toast_messages: [
        'Mariya <span class="city">Maskeudan</span> meyreitoyga karta jasady',
        'Artem <span class="city">Almatydan</span> Klassik stilinde karta tapsyrys berdi',
        'Olga <span class="city">Qazannan</span> ulynyn tuyylganyna karta jasady',
        'Dmitriy <span class="city">Novosibirskten</span> A2 formatynda karta tapsyrys berdi',
        'Anna <span class="city">Krasnodardan</span> uilenu toiyna karta jasady',
        'Ivan <span class="city">Yekaterinburgtan</span> tuyylgan kunine karta tapsyrys berdi',
        'Elena <span class="city">Minskten</span> algashqy kezdesuine karta jasady',
        'Sergey <span class="city">Sankt-Peterburgtan</span> Tun stilinde karta tapsyrys berdi',
        'Natalya <span class="city">Samaradan</span> qudalasuyna karta jasady',
        'Aleksandr <span class="city">Rostovtan</span> Romantik stilinde karta tapsyrys berdi',
        'Marina <span class="city">Ufadan</span> qyzyn tuyylganyna karta jasady',
        'Pavel <span class="city">Chelyabinskten</span> uilenu toiy meyreitoiyna karta tapsyrys berdi'
      ]
    }
  };

  var currentLang = 'ru';

  function applyLang(lang) {
    currentLang = lang;
    var t = TEXTS[lang];
    if (!t) return;

    document.documentElement.lang = lang === 'kk' ? 'kk' : 'ru';

    // data-i18n (textContent)
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (t[key] != null) el.textContent = t[key];
    });

    // data-i18n-html (innerHTML) — for hero H1 and final H2 with <span> accent
    document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-html');
      if (t[key] != null) el.innerHTML = t[key];
    });

    // FAQ questions need icon appended back
    document.querySelectorAll('.faq__question').forEach(function (btn) {
      var key = btn.getAttribute('data-i18n');
      if (t[key] != null) {
        btn.innerHTML = t[key] + ' <span class="faq__icon" aria-hidden="true">&#9660;</span>';
      }
    });

    // Update lang switch buttons
    document.querySelectorAll('.lang-switch__btn').forEach(function (b) {
      var isActive = b.getAttribute('data-lang') === lang;
      b.classList.toggle('active', isActive);
      b.setAttribute('aria-checked', isActive ? 'true' : 'false');
    });
  }

  /* ========== BURGER MENU ========== */
  function initBurger() {
    var burger = document.querySelector('.burger');
    var menu = document.getElementById('mobile-menu');
    if (!burger || !menu) return;

    function openMenu() {
      burger.classList.add('active');
      menu.classList.add('active');
      burger.setAttribute('aria-expanded', 'true');
      menu.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    }
    function closeMenu() {
      burger.classList.remove('active');
      menu.classList.remove('active');
      burger.setAttribute('aria-expanded', 'false');
      menu.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }

    burger.addEventListener('click', function () {
      menu.classList.contains('active') ? closeMenu() : openMenu();
    });

    // Close on link click
    menu.querySelectorAll('.mobile-menu__link').forEach(function (link) {
      link.addEventListener('click', closeMenu);
    });

    // Close on Escape
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menu.classList.contains('active')) closeMenu();
    });

    // Close on click outside
    document.addEventListener('click', function (e) {
      if (menu.classList.contains('active') && !menu.contains(e.target) && !burger.contains(e.target)) {
        closeMenu();
      }
    });
  }

  /* ========== FAQ ACCORDION ========== */
  function initFAQ() {
    document.querySelectorAll('.faq__question').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var item = btn.closest('.faq__item');
        var answer = item.querySelector('.faq__answer');
        var isOpen = item.classList.contains('open');

        // Close all others
        document.querySelectorAll('.faq__item.open').forEach(function (other) {
          if (other !== item) {
            other.classList.remove('open');
            other.querySelector('.faq__question').setAttribute('aria-expanded', 'false');
            other.querySelector('.faq__answer').style.maxHeight = null;
          }
        });

        if (isOpen) {
          item.classList.remove('open');
          btn.setAttribute('aria-expanded', 'false');
          answer.style.maxHeight = null;
        } else {
          item.classList.add('open');
          btn.setAttribute('aria-expanded', 'true');
          answer.style.maxHeight = answer.scrollHeight + 'px';
        }
      });
    });
  }

  /* ========== LIGHTBOX ========== */
  function initLightbox() {
    var lightbox = document.getElementById('lightbox');
    var lightboxImg = document.getElementById('lightbox-img');
    var lightboxClose = lightbox ? lightbox.querySelector('.lightbox__close') : null;
    if (!lightbox) return;

    var lastFocusedEl = null;

    function openLightbox(img) {
      lastFocusedEl = document.activeElement;
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      lightbox.classList.add('active');
      lightbox.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      lightboxClose.focus();
    }

    function closeLightbox() {
      lightbox.classList.remove('active');
      lightbox.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      if (lastFocusedEl) lastFocusedEl.focus();
    }

    document.querySelectorAll('.gallery__item').forEach(function (item) {
      item.addEventListener('click', function () {
        openLightbox(item.querySelector('img'));
      });
      item.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openLightbox(item.querySelector('img'));
        }
      });
    });

    lightboxClose.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) closeLightbox();
    });

    // Focus trap + Escape
    document.addEventListener('keydown', function (e) {
      if (!lightbox.classList.contains('active')) return;
      if (e.key === 'Escape') { closeLightbox(); return; }
      if (e.key === 'Tab') {
        e.preventDefault();
        lightboxClose.focus();
      }
    });
  }

  /* ========== TOAST NOTIFICATIONS ========== */
  function initToasts() {
    var toast = document.getElementById('toast');
    var toastText = document.getElementById('toast-text');
    if (!toast) return;

    var idx = 0;
    var timerId;

    function showToast() {
      var messages = TEXTS[currentLang].toast_messages;
      toastText.innerHTML = messages[idx % messages.length];
      idx++;
      toast.classList.add('visible');

      clearTimeout(timerId);
      timerId = setTimeout(function () {
        toast.classList.remove('visible');
      }, 5000);
    }

    toast.querySelector('.toast__close').addEventListener('click', function () {
      toast.classList.remove('visible');
    });

    // First toast after 10s, then every 15-30s
    setTimeout(function () {
      showToast();
      setInterval(function () {
        showToast();
      }, 15000 + Math.random() * 15000);
    }, 10000);
  }

  /* ========== SCROLL ANIMATIONS ========== */
  function initScrollAnimations() {
    var els = document.querySelectorAll('.fade-in');
    if (!els.length) return;

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    els.forEach(function (el) { observer.observe(el); });
  }

  /* ========== FIXED MOBILE CTA ========== */
  function initFixedCTA() {
    var fixedCta = document.getElementById('fixed-cta');
    if (!fixedCta) return;

    var heroHeight = window.innerHeight;

    function checkScroll() {
      if (window.scrollY > heroHeight) {
        fixedCta.classList.add('visible');
        fixedCta.setAttribute('aria-hidden', 'false');
      } else {
        fixedCta.classList.remove('visible');
        fixedCta.setAttribute('aria-hidden', 'true');
      }
    }

    window.addEventListener('scroll', checkScroll, { passive: true });
    checkScroll();
  }

  /* ========== STAR PARTICLES ========== */
  function initStars() {
    document.querySelectorAll('.hero__stars').forEach(function (container) {
      var count = 50;
      var frag = document.createDocumentFragment();
      for (var i = 0; i < count; i++) {
        var star = document.createElement('div');
        var size = 1 + Math.random() * 2;
        star.style.cssText =
          'position:absolute;' +
          'width:' + size + 'px;height:' + size + 'px;' +
          'background:#F5C542;' +
          'border-radius:50%;' +
          'top:' + Math.random() * 100 + '%;' +
          'left:' + Math.random() * 100 + '%;' +
          'opacity:' + (0.3 + Math.random() * 0.5) + ';' +
          'animation:twinkle ' + (2 + Math.random() * 3) + 's infinite ' + (Math.random() * 3) + 's;';
        frag.appendChild(star);
      }
      container.appendChild(frag);
    });
  }

  /* ========== COUNTER ANIMATION ========== */
  function initCounterAnimation() {
    var badges = document.querySelectorAll('.hero__badge');
    if (!badges.length) return;

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    badges.forEach(function (b) { observer.observe(b); });
  }

  function animateCounter(el) {
    var target = 12000;
    var duration = 2000;
    var start = performance.now();
    var prefix = currentLang === 'kk' ? '' : 'Уже создано ';
    var suffix = currentLang === 'kk' ? ' karta jasaldy' : '+ карт';

    function step(now) {
      var progress = Math.min((now - start) / duration, 1);
      var eased = 1 - Math.pow(1 - progress, 3);
      var val = Math.floor(eased * target);
      el.textContent = prefix + val.toLocaleString('ru-RU') + suffix;
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  /* ========== LANG SWITCH ========== */
  function initLangSwitch() {
    document.querySelectorAll('.lang-switch__btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        applyLang(btn.getAttribute('data-lang'));
      });
    });
  }

  /* ========== THEME TOGGLE ========== */
  function initThemeToggle() {
    var toggle = document.getElementById('theme-toggle');
    if (!toggle) return;

    var saved = localStorage.getItem('cosmomap-theme');
    if (saved === 'light') {
      document.documentElement.setAttribute('data-theme', 'light');
    }

    toggle.addEventListener('click', function () {
      var isLight = document.documentElement.getAttribute('data-theme') === 'light';
      if (isLight) {
        document.documentElement.removeAttribute('data-theme');
        localStorage.setItem('cosmomap-theme', 'dark');
      } else {
        document.documentElement.setAttribute('data-theme', 'light');
        localStorage.setItem('cosmomap-theme', 'light');
      }
    });
  }

  /* ========== INIT ========== */
  document.addEventListener('DOMContentLoaded', function () {
    initThemeToggle();
    initBurger();
    initFAQ();
    initLightbox();
    initToasts();
    initScrollAnimations();
    initFixedCTA();
    initStars();
    initCounterAnimation();
    initLangSwitch();
  });
})();
