/* ALEX.UA digital — система двуязычности (i18n).
   Переключатель языков: Украинский / Русский.
   Язык сохраняется в localStorage и применяется ко всему интерфейсу
   и к данным товаров. */
(function (global) {
  'use strict';

  var STORAGE_KEY = 'vibe-digital-lang-v1';
  var DEFAULT_LANG = 'uk';
  var LANGS = ['uk', 'ru'];

  var currentLang = readLang();

  function readLang() {
    try {
      var saved = localStorage.getItem(STORAGE_KEY);
      if (saved && LANGS.indexOf(saved) !== -1) return saved;
    } catch (e) {}
    return DEFAULT_LANG;
  }

  function getLang() { return currentLang; }

  function setLang(lang) {
    if (LANGS.indexOf(lang) === -1) return;
    currentLang = lang;
    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) {}
    applyTranslations();
    document.documentElement.lang = lang;
    if (global.VibeStorefront && typeof global.VibeStorefront.onLangChange === 'function') {
      global.VibeStorefront.onLangChange(lang);
    }
  }

  function t(key) {
    var dict = TRANSLATIONS[currentLang] || TRANSLATIONS[DEFAULT_LANG];
    return dict[key] !== undefined ? dict[key] : key;
  }

  /* ── Переводы интерфейса ─────────────────────────────────────── */
  var TRANSLATIONS = {
    uk: {
      'ann.tags': 'ПЛАНЕРИ · КНИГИ · ЗАСТОСУНКИ · ШАБЛОНИ',
      'ann.promo': 'Оплата карткою через <strong>BlackSea</strong> — файли одразу після покупки',
      'ann.end': 'YOUR LITTLE DIGITAL SPACE ',

      'nav.catalog': 'Каталог',
      'nav.planners': 'Планери',
      'nav.books': 'Книги',
      'nav.apps': 'Застосунки',
      'nav.templates': 'Шаблони',

      'search.placeholder': 'Пошук товарів',
      'search.mobile_placeholder': 'Знайти планер, книгу, шаблон...',
      'search.aria': 'Пошук товарів на сайті',
      'search.toggle_open': 'Відкрити пошук',
      'search.toggle_close': 'Закрити пошук',

      'currency.aria': 'Валюта перерахунку цін',
      'currency.uah_aria': 'Показувати ціни в гривні',
      'currency.usd_aria': 'Показувати ціни в доларі',

      'favorites.show_all': 'Показати обране',
      'favorites.show_all_alt': 'Показати всі товари',

      'store.aria': 'Відкрити магазин на BlackSea',
      'store.word': 'Магазин',

      'hero.eyebrow': 'ПРАКТИЧНІ ЦИФРОВІ МАТЕРІАЛИ',
      'hero.title': 'Маленькі файли.<br>Великі <em>ідеї.</em>',
      'hero.desc': 'Планери, книги та шаблони для щоденних завдань: купляєте — і одразу завантажуєте. Оплата карткою, без очікування доставки.',
      'hero.cta': 'Дивитися каталог',
      'hero.how': 'Як це працює',
      'hero.tags': 'ПЛАНЕРИ&nbsp; · &nbsp;КНИГИ&nbsp; · &nbsp;ЗАСТОСУНКИ&nbsp; · &nbsp;ШАБЛОНИ',

      'benefit.1.title': 'Файли одразу після оплати',
      'benefit.1.desc': 'Посилання для завантаження приходить на e-mail',
      'benefit.2.title': 'Завжди під рукою',
      'benefit.2.desc': 'На телефоні, планшеті або комп\u2019ютері',
      'benefit.3.title': 'Оплата карткою',
      'benefit.3.desc': 'Захищений платіж і чек від BlackSea',

      'catalog.kicker_num': '01 / КАТАЛОГ',
      'catalog.kicker_text': 'ОБИРАЙТЕ СВОЄ',
      'catalog.title': 'Цифрові <em>знахідки.</em>',
      'catalog.desc': 'Планери, книги, вебзастосунки та шаблони — усе готове до завантаження.',
      'catalog.sort': 'Сортування',
      'catalog.sort.aria': 'Сортування товарів',
      'catalog.sort.popular': 'За популярністю',
      'catalog.sort.new': 'Спочатку новинки',
      'catalog.sort.cheap': 'Спочатку дешевше',
      'catalog.sort.expensive': 'Спочатку дорожче',
      'catalog.currency_note': 'Ціна у валюті товару · перерахунок $1 = <b data-demo-rate>45.1</b> ₴',
      'catalog.all_products': 'Усі товари',

      'cat.Все': 'Усі',
      'cat.Планеры': 'Планери',
      'cat.Книги': 'Книги',
      'cat.Приложения': 'Застосунки',
      'cat.Шаблоны': 'Шаблони',

      'freebie.kicker_num': '02 / ДЛЯ ВАС',
      'freebie.kicker_text': 'З ЛЮБОВ\u2019Ю ВІД',
      'freebie.title': 'Гарний тиждень<br>починається <em>з плану.</em>',
      'freebie.desc': 'Планер тижня — безкоштовно і без реєстрації: залиште місце для важливих справ і маленьких радощів.',
      'freebie.download': 'Завантажити безкоштовно',
      'freebie.meta': 'PDF · 1 сторінка · A4',

      'how.kicker_num': '03 / ПРОСТО І ЗРУЧНО',
      'how.kicker_text': 'ЯК ЦЕ ПРАЦЮЄ',
      'how.title': 'Усього кілька <em>кроків.</em>',
      'how.desc': 'Від вибору до готового файлу — пара хвилин.',
      'how.step1.title': 'Знайдіть своє',
      'how.step1.desc': 'Оберіть планер, книгу, застосунок або шаблон під свої завдання.',
      'how.step2.title': 'Оплатіть карткою',
      'how.step2.desc': 'Кнопка «Купити» відкриває захищену сторінку оплати BlackSea.',
      'how.step3.title': 'Заберіть файли',
      'how.step3.desc': 'Посилання для завантаження приходить одразу після оплати — без очікування.',
      'how.note': 'Оплата та видача файлів проходять на боці BlackSea. Повернення — за законом і <a href="https://blacksea.in.ua/terms#section-17" target="_blank" rel="noopener">публічною офертою</a>.',

      'faq.kicker': '04 / КОРИСНО ЗНАТИ',
      'faq.title': 'Залишилися<br><em>питання?</em>',
      'faq.desc': 'Зібрали відповіді на найважливіше.',
      'faq.q1': 'Як я отримаю цифровий товар?',
      'faq.a1': 'Після оплати на BlackSea посилання для завантаження приходить на e-mail одразу ж. Файли залишаються доступними у вашому замовленні — завантажити можна повторно.',
      'faq.q2': 'На яких пристроях можна відкрити файли?',
      'faq.a2': 'PDF відкривається на телефоні, планшеті та комп\u2019ютері, Word і PowerPoint — у відповідних редакторах (підійде безкоштовний LibreOffice). Вебпланери працюють прямо в браузері без встановлення.',
      'faq.q3': 'Планер тижня дійсно безкоштовний?',
      'faq.a3': 'Так. Натисніть «Завантажити безкоштовно» — PDF збережеться на пристрій, без реєстрації та оплати. Його можна роздрукувати або заповнювати на планшеті.',
      'faq.q4': 'Чому ціни в гривнях і доларах?',
      'faq.a4': 'У кожного товару своя валюта — вона вказана першою. У шапці можна переключити показ, тоді друга ціна буде перерахована за курсом $1 = <b data-demo-rate>45.1</b> ₴ і позначена знаком ≈. Оплата проходить у валюті товару.',
      'faq.q5': 'Чи можна повернути гроші?',
      'faq.a5': 'Повернення виконується у випадках і порядку, передбачених законом і <a href="https://blacksea.in.ua/terms#section-17" target="_blank" rel="noopener">публічною офертою BlackSea</a> (розділ 17).',

      'footer.about': 'Практичні цифрові матеріали для щоденного життя та роботи.',
      'footer.tag': 'СТВОРЕНО ДЛЯ ВАШОГО НАТИХНЕННЯ ',
      'footer.shop': 'Магазин',
      'footer.shop_all': 'Усі товари',
      'footer.buyers': 'Покупцям',
      'footer.how': 'Як це працює',
      'footer.faq': 'Питання та відповіді',
      'footer.freebie': 'Безкоштовний планер',
      'footer.store': 'Магазин на BlackSea ↗',
      'footer.docs': 'Документи',
      'footer.contacts': 'Контакти',
      'footer.offer': 'Публічна оферта',
      'footer.privacy': 'Конфіденційність',
      'footer.msg.title': 'ДЛЯ ВСЬОГО, ЩО ВАЖЛИВО',
      'footer.msg.text': 'Нехай ваші ідеї<br><em>квітнуть.</em>',
      'footer.bottom_left': '© 2026 <span data-store-title>ALEX.UA digital</span>. Оплата та доставка — BlackSea. ',
      'footer.bottom_right': 'ЗРОБЛЕНО ДЛЯ ВАШИХ ІДЕЙ ',

      'modal.close': 'Закрити',
      'modal.spec': 'Формат і сумісність',
      'modal.price_wish': 'ціна за бажанням',
      'modal.buy_on': 'на BlackSea',
      'modal.product_page': 'Сторінка товару ↗',
      'modal.note': 'Оплата карткою та видача файлів — на захищеній сторінці BlackSea. Після оплати посилання на файл приходить одразу.',

      'app.buy': 'Купити',
      'app.get': 'Отримати',
      'app.wish': 'за бажанням',
      'app.added_fav': 'Додано до обраного',
      'app.removed_fav': 'Прибрано з обраного',
      'app.empty_fav_title': 'Тут поки порожньо',
      'app.empty_fav_desc': 'Натисніть на сердечко біля товару, щоб зберегти його тут.',
      'app.empty_search_title': 'Нічого не знайшлося',
      'app.empty_search_desc': 'Спробуйте інший запит або оберіть іншу категорію.',
      'app.empty_reset': 'Подивитися всі товари',
      'app.favorites_title': 'Ваші обрані <em>знахідки.</em>',
      'app.favorites_prefix': 'Обране · ',
      'app.install': 'Встановити застосунок',

      'count.one': 'товар',
      'count.few': 'товари',
      'count.many': 'товарів',

      'lang.aria': 'Мова інтерфейсу',
      'lang.uk_aria': 'Українська мова',
      'lang.ru_aria': 'Російська мова',

      'meta.title': 'ALEX.UA digital — цифрові планери, книги та шаблони',
      'meta.description': 'ALEX.UA digital — цифрові планери, книги та шаблони. Оплата карткою, файли приходять одразу після покупки.'
    },

    ru: {
      'ann.tags': 'ПЛАНЕРЫ · КНИГИ · ПРИЛОЖЕНИЯ · ШАБЛОНЫ',
      'ann.promo': 'Оплата картой через <strong>BlackSea</strong> — файлы сразу после покупки',
      'ann.end': 'YOUR LITTLE DIGITAL SPACE ',

      'nav.catalog': 'Каталог',
      'nav.planners': 'Планеры',
      'nav.books': 'Книги',
      'nav.apps': 'Приложения',
      'nav.templates': 'Шаблоны',

      'search.placeholder': 'Поиск товаров',
      'search.mobile_placeholder': 'Найти планер, книгу, шаблон...',
      'search.aria': 'Поиск товаров на сайте',
      'search.toggle_open': 'Открыть поиск',
      'search.toggle_close': 'Закрыть поиск',

      'currency.aria': 'Валюта пересчёта цен',
      'currency.uah_aria': 'Показывать цены в гривне',
      'currency.usd_aria': 'Показывать цены в долларе',

      'favorites.show_all': 'Показать избранное',
      'favorites.show_all_alt': 'Показать все товары',

      'store.aria': 'Открыть магазин на BlackSea',
      'store.word': 'Магазин',

      'hero.eyebrow': 'ПРАКТИЧНЫЕ ЦИФРОВЫЕ МАТЕРИАЛЫ',
      'hero.title': 'Маленькие файлы.<br>Большие <em>идеи.</em>',
      'hero.desc': 'Планеры, книги и шаблоны для повседневных задач: покупаете — и сразу скачиваете. Оплата картой, без ожидания доставки.',
      'hero.cta': 'Смотреть каталог',
      'hero.how': 'Как это работает',
      'hero.tags': 'ПЛАНЕРЫ&nbsp; · &nbsp;КНИГИ&nbsp; · &nbsp;ПРИЛОЖЕНИЯ&nbsp; · &nbsp;ШАБЛОНЫ',

      'benefit.1.title': 'Файлы сразу после оплаты',
      'benefit.1.desc': 'Ссылка на скачивание приходит на e-mail',
      'benefit.2.title': 'Всегда под рукой',
      'benefit.2.desc': 'На телефоне, планшете или компьютере',
      'benefit.3.title': 'Оплата картой',
      'benefit.3.desc': 'Защищённый платёж и чек от BlackSea',

      'catalog.kicker_num': '01 / КАТАЛОГ',
      'catalog.kicker_text': 'ВЫБИРАЙТЕ СВОЁ',
      'catalog.title': 'Цифровые <em>находки.</em>',
      'catalog.desc': 'Планеры, книги, веб-приложения и шаблоны — всё готово к скачиванию.',
      'catalog.sort': 'Сортировка',
      'catalog.sort.aria': 'Сортировка товаров',
      'catalog.sort.popular': 'По популярности',
      'catalog.sort.new': 'Сначала новинки',
      'catalog.sort.cheap': 'Сначала дешевле',
      'catalog.sort.expensive': 'Сначала дороже',
      'catalog.currency_note': 'Цена в валюте товара · пересчёт $1 = <b data-demo-rate>45.1</b> ₴',
      'catalog.all_products': 'Все товары',

      'cat.Все': 'Все',
      'cat.Планеры': 'Планеры',
      'cat.Книги': 'Книги',
      'cat.Приложения': 'Приложения',
      'cat.Шаблоны': 'Шаблоны',

      'freebie.kicker_num': '02 / ДЛЯ ВАС',
      'freebie.kicker_text': 'С ЛЮБОВЬЮ ОТ',
      'freebie.title': 'Хорошая неделя<br>начинается <em>с плана.</em>',
      'freebie.desc': 'Планер недели — бесплатно и без регистрации: оставьте место для важных дел и маленьких радостей.',
      'freebie.download': 'Скачать бесплатно',
      'freebie.meta': 'PDF · 1 страница · A4',

      'how.kicker_num': '03 / ПРОСТО И УДОБНО',
      'how.kicker_text': 'КАК ЭТО РАБОТАЕТ',
      'how.title': 'Всего несколько <em>шагов.</em>',
      'how.desc': 'От выбора до готового файла — пара минут.',
      'how.step1.title': 'Найдите своё',
      'how.step1.desc': 'Выберите планер, книгу, приложение или шаблон под свои задачи.',
      'how.step2.title': 'Оплатите картой',
      'how.step2.desc': 'Кнопка «Купить» открывает защищённую страницу оплаты BlackSea.',
      'how.step3.title': 'Заберите файлы',
      'how.step3.desc': 'Ссылка на скачивание приходит сразу после оплаты — без ожидания.',
      'how.note': 'Оплата и выдача файлов проходят на стороне BlackSea. Возврат — по закону и <a href="https://blacksea.in.ua/terms#section-17" target="_blank" rel="noopener">публичной оферте</a>.',

      'faq.kicker': '04 / ПОЛЕЗНО ЗНАТЬ',
      'faq.title': 'Остались<br><em>вопросы?</em>',
      'faq.desc': 'Собрали ответы на самое важное.',
      'faq.q1': 'Как я получу цифровой товар?',
      'faq.a1': 'После оплаты на BlackSea ссылка на скачивание приходит на e-mail сразу же. Файлы остаются доступны в вашем заказе — скачать можно повторно.',
      'faq.q2': 'На каких устройствах можно открыть файлы?',
      'faq.a2': 'PDF открывается на телефоне, планшете и компьютере, Word и PowerPoint — в соответствующих редакторах (подойдёт бесплатный LibreOffice). Веб-планнеры работают прямо в браузере без установки.',
      'faq.q3': 'Планер недели действительно бесплатный?',
      'faq.a3': 'Да. Нажмите «Скачать бесплатно» — PDF сохранится на устройство, без регистрации и оплаты. Его можно распечатать или заполнять на планшете.',
      'faq.q4': 'Почему цены в гривнах и долларах?',
      'faq.a4': 'У каждого товара своя валюта — она указана первой. В шапке можно переключить показ, тогда вторая цена будет пересчитана по курсу $1 = <b data-demo-rate>45.1</b> ₴ и помечена знаком ≈. Оплата проходит в валюте товара.',
      'faq.q5': 'Можно ли вернуть деньги?',
      'faq.a5': 'Возврат выполняется в случаях и порядке, предусмотренных законом и <a href="https://blacksea.in.ua/terms#section-17" target="_blank" rel="noopener">публичной офертой BlackSea</a> (раздел 17).',

      'footer.about': 'Практичные цифровые материалы для повседневной жизни и работы.',
      'footer.tag': 'СОЗДАНО ДЛЯ ВАШЕГО ВДОХНОВЕНИЯ ',
      'footer.shop': 'Магазин',
      'footer.shop_all': 'Все товары',
      'footer.buyers': 'Покупателям',
      'footer.how': 'Как это работает',
      'footer.faq': 'Вопросы и ответы',
      'footer.freebie': 'Бесплатный планер',
      'footer.store': 'Магазин на BlackSea ↗',
      'footer.docs': 'Документы',
      'footer.contacts': 'Контакты',
      'footer.offer': 'Публичная оферта',
      'footer.privacy': 'Конфиденциальность',
      'footer.msg.title': 'ДЛЯ ВСЕГО, ЧТО ВАЖНО',
      'footer.msg.text': 'Пусть ваши идеи<br><em>расцветают.</em>',
      'footer.bottom_left': '© 2026 <span data-store-title>ALEX.UA digital</span>. Оплата и доставка — BlackSea. ',
      'footer.bottom_right': 'СДЕЛАНО ДЛЯ ВАШИХ ИДЕЙ ',

      'modal.close': 'Закрыть',
      'modal.spec': 'Формат и совместимость',
      'modal.price_wish': 'цена по желанию',
      'modal.buy_on': 'на BlackSea',
      'modal.product_page': 'Страница товара ↗',
      'modal.note': 'Оплата картой и выдача файлов — на защищённой странице BlackSea. После оплаты ссылка на файл приходит сразу.',

      'app.buy': 'Купить',
      'app.get': 'Получить',
      'app.wish': 'по желанию',
      'app.added_fav': 'Добавлено в избранное',
      'app.removed_fav': 'Убрано из избранного',
      'app.empty_fav_title': 'Здесь пока пусто',
      'app.empty_fav_desc': 'Нажмите на сердечко у товара, чтобы сохранить его здесь.',
      'app.empty_search_title': 'Ничего не нашлось',
      'app.empty_search_desc': 'Попробуйте другой запрос или выберите другую категорию.',
      'app.empty_reset': 'Посмотреть все товары',
      'app.favorites_title': 'Ваши избранные <em>находки.</em>',
      'app.favorites_prefix': 'Избранное · ',
      'app.install': 'Установить приложение',

      'count.one': 'товар',
      'count.few': 'товара',
      'count.many': 'товаров',

      'lang.aria': 'Язык интерфейса',
      'lang.uk_aria': 'Украинский язык',
      'lang.ru_aria': 'Русский язык',

      'meta.title': 'ALEX.UA digital — цифровые планеры, книги и шаблоны',
      'meta.description': 'ALEX.UA digital — цифровые планеры, книги и шаблоны. Оплата карткой, файлы приходят сразу после покупки.'
    }
  };

  /* ── Переводы товаров (украинский) ──────────────────────────────── */
  var PRODUCTS_UK = {
    olzb: {
      name: 'Планер 2027',
      type: 'Цифровий планер',
      format: 'ZIP · PDF + Word',
      caption: 'Рік, місяць, тиждень і день — в одному файлі',
      description: 'Огляд року, місячні календарі, тижневе планування, щоденний розклад, трекери звичок, сторінки для цілей і фінансів. Файл, що редагується в Word: можна вписати свої плани та підлаштувати сторінки під себе.',
      compatibility: 'Word / PDF · друк або планшет',
      badge: 'ХІТ ПРОДАЖІВ'
    },
    lhm: {
      name: 'Планнер на 30 днів',
      type: 'Вебзастосунок',
      format: 'Браузер, без встановлення',
      caption: 'Завдання, тренування, вода, заміри та щоденник',
      description: 'План на 30 днів із повним текстом книги на кожен день, завдання дня з автоматичним прогресом, тренування з дозуванням, таймер відпочинку, лічильник води, заміри та графік змін, щоденник настрою. Світла та темна тема, резервна копія прогресу одним кодом.',
      compatibility: 'Телефон, планшет, ПК'
    },
    yox: {
      name: '5 шаблонів оголошень',
      type: 'Шаблон',
      format: 'ZIP · PPTX + PDF',
      caption: 'Щоб оголошення продавало',
      description: 'Комплект із п\u2019яти шаблонів, що редагуються: «5 помилок при створенні оголошення», «Як продати товар швидше», «Як правильно обрати ціну», «Як підготувати товар до продажу», «Як уникнути обману при купівлі». Всередині PDF-прев\u2019ю та інструкція.',
      compatibility: 'PowerPoint / LibreOffice Impress'
    },
    gdk: {
      name: 'Саморозвиток як стиль життя',
      type: 'Електронна книга',
      format: '30 розділів',
      caption: 'Цілі, звички, час та енергія',
      description: 'Практичний посібник про те, як ставити цілі, формувати корисні звички, керувати часом та енергією, розвивати емоційний інтелект і позбавлятися шкідливих установок. 30 розділів, які допомагають впроваджувати зміни поступово.',
      compatibility: 'Телефон, планшет, комп\u2019ютер'
    },
    wxx: {
      name: 'Планнер 30 днів — демо',
      type: 'Вебзастосунок',
      format: 'Браузер, без встановлення',
      caption: 'Спробуйте до покупки',
      description: 'Демо-версія планнера: перетворює книгу на зрозумілий план на 30 днів — що читати, як тренуватися і що відмітити сьогодні. Відкрийте файл у браузері телефона або комп\u2019ютера і додайте на головний екран: встановлення не потрібне, дані зберігаються лише у вас. Ціна — за бажанням.',
      compatibility: 'Телефон, планшет, ПК',
      badge: 'ДЕМО'
    },
    mmd: {
      name: 'Шаблон «5 порад, як продати швидше»',
      type: 'Шаблон',
      format: 'PPTX',
      caption: 'Готова інфографіка про продажі',
      description: 'Готова інфографіка з п\u2019ятьма зрозумілими порадами для тих, хто продає товари і хоче, щоб оголошення працювали краще. Редагується в PowerPoint або безкоштовному LibreOffice Impress: текст, кольори, картки та фон.',
      compatibility: 'PowerPoint / LibreOffice Impress'
    },
    fyd: {
      name: '30-денний планер-щоденник',
      type: 'Планер-щоденник',
      format: '',
      caption: 'Тренування, харчування та водний баланс',
      description: 'Щоденник для самостійного планування активності: календар на 30 днів, щоденні записи, цілі та стартові заміри, тижневі огляди. Вправи та план тренувань обираєте самі — планер підлаштовується під ваш ритм.',
      compatibility: 'Телефон, планшет, комп\u2019ютер'
    },
    gyp: {
      name: 'Мій прекрасний 2027 рік (планер)',
      type: 'Цифровий планер',
      format: 'PDF + Word',
      caption: 'Планер на рік для планування та натхнення',
      description: 'Планер на 2027 рік для планування щодня, щотижня та щомісяця. Записуйте цілі, плани, ідеї та досягнення. Формат PDF + Word — можна редагувати та адаптувати під себе.',
      compatibility: 'Телефон, планшет, комп\u2019ютер',
      badge: 'НОВИНКА'
    },
    azd: {
      name: 'Планер «Мій рік 2027» — щоденник на 365 днів (PDF + Word)',
      type: 'Цифровий планер',
      format: 'PDF + Word',
      caption: 'Редагований щоденник на весь рік',
      description: 'Щоденник на 365 днів для планування та записів. Редагований формат PDF + Word — адаптуйте сторінки під свої потреби. Плануйте день, тиждень, місяць та весь рік.',
      compatibility: 'Телефон, планшет, комп\u2019ютер'
    },
    tid: {
      name: '30-Day Fitness Plan for Weight Loss',
      type: 'Електронна книга',
      format: 'English',
      caption: 'English edition',
      description: 'A practical 30-day fitness plan for weight loss: a structured program that helps you build healthy habits, stay active and move toward your goals one day at a time.',
      compatibility: 'Телефон, планшет, комп\u2019ютер'
    },
    uuko: {
      name: '30-денний фітнес-план + планер для схуднення',
      type: 'Електронна книга',
      format: '',
      caption: '30 днів тренувань із планом на кожен день',
      description: '30 днів тренувань із зрозумілим планом на кожен день — і планер, щоб бачити прогрес і не кинути на другому тижні. У комплекті: електронна книга з планом фізичної активності на 30 днів і планер для схуднення — тренування, харчування та водний баланс по днях. Окремо планер коштує $2.60, у комплекті — без доплати. Формат: PDF, зручно читати з телефону та планшета або роздрукувати.',
      compatibility: 'Телефон, планшет, комп\u2019ютер'
    }
  };

  var CATEGORY_MAP_UK = {
    'Планеры': 'Планери',
    'Книги': 'Книги',
    'Приложения': 'Застосунки',
    'Шаблоны': 'Шаблони',
    'Все': 'Усі'
  };

  function translateCategory(cat) {
    if (currentLang === 'uk') return CATEGORY_MAP_UK[cat] || cat;
    return cat;
  }

  function translateProduct(product) {
    if (currentLang !== 'uk') return product;
    var uk = PRODUCTS_UK[product.id];
    if (!uk) return product;
    var copy = {};
    for (var k in product) copy[k] = product[k];
    for (var k2 in uk) copy[k2] = uk[k2];
    return copy;
  }

  function countLabelUk(n) {
    var lastTwo = n % 100, last = n % 10;
    if (lastTwo >= 11 && lastTwo <= 14) return t('count.many');
    if (last === 1) return t('count.one');
    if (last >= 2 && last <= 4) return t('count.few');
    return t('count.many');
  }

  function applyTranslations() {
    var lang = currentLang;
    var dict = TRANSLATIONS[lang] || TRANSLATIONS[DEFAULT_LANG];

    var els = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < els.length; i++) {
      var key = els[i].getAttribute('data-i18n');
      if (dict[key] !== undefined) els[i].textContent = dict[key];
    }

    var htmlEls = document.querySelectorAll('[data-i18n-html]');
    for (var j = 0; j < htmlEls.length; j++) {
      var hkey = htmlEls[j].getAttribute('data-i18n-html');
      if (dict[hkey] !== undefined) htmlEls[j].innerHTML = dict[hkey];
    }

    var phEls = document.querySelectorAll('[data-i18n-placeholder]');
    for (var m = 0; m < phEls.length; m++) {
      var pkey = phEls[m].getAttribute('data-i18n-placeholder');
      if (dict[pkey] !== undefined) phEls[m].setAttribute('placeholder', dict[pkey]);
    }

    var ariaEls = document.querySelectorAll('[data-i18n-aria]');
    for (var n = 0; n < ariaEls.length; n++) {
      var akey = ariaEls[n].getAttribute('data-i18n-aria');
      if (dict[akey] !== undefined) ariaEls[n].setAttribute('aria-label', dict[akey]);
    }

    var langBtns = document.querySelectorAll('.lang-toggle button');
    for (var p = 0; p < langBtns.length; p++) {
      var isActive = langBtns[p].getAttribute('data-lang') === lang;
      langBtns[p].classList.toggle('is-active', isActive);
      langBtns[p].setAttribute('aria-pressed', String(isActive));
    }

    var titleEl = document.querySelector('title');
    if (titleEl) titleEl.textContent = dict['meta.title'];
    var descMeta = document.querySelector('meta[name="description"]');
    if (descMeta) descMeta.setAttribute('content', dict['meta.description']);
  }

  global.VibeI18n = {
    getLang: getLang,
    setLang: setLang,
    t: t,
    applyTranslations: applyTranslations,
    translateCategory: translateCategory,
    translateProduct: translateProduct,
    countLabelUk: countLabelUk,
    PRODUCTS_UK: PRODUCTS_UK,
    CATEGORY_MAP_UK: CATEGORY_MAP_UK,
    DEFAULT_LANG: DEFAULT_LANG,
    LANGS: LANGS
  };

})(window);
