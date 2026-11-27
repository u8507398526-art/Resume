export const AVATAR_SRC =
  '/assets/aistudio/photo_2026-08-25_14-50-18-removebg-preview_b21d6aca.png';

export type Language = 'uk' | 'pl' | 'en';
export type TimelineCategory = 'all' | 'accounting' | 'digital' | 'other';
export type SectionId =
  | 'top'
  | 'skills'
  | 'portfolio'
  | 'education'
  | 'experience'
  | 'riddle'
  | 'contacts';

export interface TimelineItem {
  id: string;
  period: string;
  role: string;
  company: string;
  category: Exclude<TimelineCategory, 'all'>;
  duties: string[];
}

export interface PortfolioLink {
  id: string;
  label: string;
  displayUrl: string;
  href: string;
  imageSrc: string;
  imageAlt: string;
}

export interface SkillGroup {
  title: string;
  description: string;
}

export interface ContactAction {
  id: 'whatsapp' | 'telegram' | 'email';
  label: string;
  value: string;
  href: string;
}

export interface RiddleItem {
  id: string;
  question: string;
  hint: string;
  options: {
    id: string;
    label: string;
    correct: boolean;
    feedback: string;
  }[];
}

export interface LocalizedResume {
  htmlLang: string;
  nav: {
    skills: string;
    portfolio: string;
    education: string;
    experience: string;
    contacts: string;
    contactCta: string;
  };
  hero: {
    name: string;
    additionalInfoLabel: string;
    additionalInfo: string;
    summaryTitle: string;
    summaryText: string;
    meltContactsCta: string;
    lightTheme: string;
    darkTheme: string;
    snowOn: string;
    snowOff: string;
    soundOn: string;
    soundOff: string;
    portraitTopLeft: string;
    portraitTopRight: string;
    portraitBottom: string;
    quickContactLabel: string;
  };
  sections: {
    skillsTitle: string;
    portfolioTitle: string;
    portfolioHoverHint: string;
    openLink: string;
    educationTitle: string;
    experienceTitle: string;
    footerLabel: string;
  };
  education: {
    year: string;
    institution: string;
    specialty: string;
  };
  skills: SkillGroup[];
  portfolio: PortfolioLink[];
  filters: { id: TimelineCategory; label: string }[];
  timeline: TimelineItem[];
  riddle: {
    kicker: string;
    title: string;
    subtitle: string;
    hintButton: string;
    nextButton: string;
    tryAgain: string;
    solvedBadge: string;
    goToIceCta: string;
    items: RiddleItem[];
  };
  iceCard: {
    kicker: string;
    title: string;
    meltedLabel: string;
    instantMelt: string;
    refreeze: string;
    canvasPromptLine1: string;
    canvasPromptLine2: string;
    thankYouTitle: string;
    thankYouBody: string;
    writeButton: string;
    copiedLabel: string;
    copyAriaPrefix: string;
  };
  avatar: {
    sectionMessages: Record<SectionId, string>;
    clickReplies: string[];
    thirtySecInvite: string;
    meltedCelebrate: string;
    tooltip: string;
    ariaLabel: string;
  };
  humor: {
    buttonLabel: string;
    cardKicker: string;
    nextButton: string;
    closeAria: string;
    jokes: {
      id: string;
      title: string;
      lines: string[];
    }[];
  };
  snowGlobe: {
    buttonLabel: string;
    quotes: string[];
  };
}

// Exactly 3 direct contact channels for quick buttons and the Ice Scratch Card
export const CONTACT_ACTIONS: ContactAction[] = [
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    value: '+380 97 508 90 11',
    href: 'https://wa.me/380975089011',
  },
  {
    id: 'telegram',
    label: 'Telegram',
    value: '@Tristan_81',
    href: 'https://t.me/Tristan_81',
  },
  {
    id: 'email',
    label: 'Email',
    value: 'gurtowaia.n@gmail.com',
    href: 'mailto:gurtowaia.n@gmail.com',
  },
];

export const RESUME_BY_LANG: Record<Language, LocalizedResume> = {
  uk: {
    htmlLang: 'uk',
    nav: {
      skills: 'Ключові навички',
      portfolio: 'Портфоліо',
      education: 'Освіта',
      experience: 'Досвід роботи',
      contacts: 'Контакти',
      contactCta: 'Звʼязатися',
    },
    hero: {
      name: 'Наталія Гуртова',
      additionalInfoLabel: 'Додаткова інформація:',
      additionalInfo:
        'Народилася у Сімферополі (Крим). У 2019 році переїхала до Києва, наразі проживаю та працюю в Польщі.',
      summaryTitle: 'Професійне резюме',
      summaryText:
        'Фахівець з понад 20-річним практичним досвідом у бухгалтерському та податковому обліку (Польща, Україна). Поєдную ґрунтовну фінансову експертизу із сучасними цифровими технологіями, включаючи штучний інтелект, веб-розробку та e-commerce.',
      meltContactsCta: 'Розтопити контакти',
      lightTheme: 'Світла тема',
      darkTheme: 'Темна тема',
      snowOn: 'Сніжинки увімкнено',
      snowOff: 'Сніжинки вимкнено',
      soundOn: 'Звук увімкнено',
      soundOff: 'Звук вимкнено',
      portraitTopLeft: 'Польща · Україна',
      portraitTopRight: '20+ років',
      portraitBottom: 'Бухгалтерія та податки · ШІ · Web Development · E-commerce',
      quickContactLabel: 'Швидкий звʼязок:',
    },
    sections: {
      skillsTitle: 'Ключові навички',
      portfolioTitle: 'Портфоліо та Проєкти',
      portfolioHoverHint: 'Наведіть, щоб відкрити посилання',
      openLink: 'Відкрити посилання',
      educationTitle: 'Освіта',
      experienceTitle: 'Досвід роботи',
      footerLabel: 'Наталія Гуртова · Резюме',
    },
    education: {
      year: '2003',
      institution: 'Сімферопольський Технікум Радіоприладобудування',
      specialty: 'Спеціальність: Економіка підприємства (Молодший спеціаліст)',
    },
    skills: [
      {
        title: 'Бухгалтерія та податки',
        description:
          'Повний супровід ФОП (JDG), податкове адміністрування (PIT, VAT-UE, ZUS, Ryczałt), мультивалютні операції.',
      },
      {
        title: 'Інструменти ШІ та автоматизація',
        description: 'Досвідчений користувач ChatGPT, Gemini, Claude та інші.',
      },
      {
        title: 'IT та Web Development',
        description: 'Lovable, Supabase, GitHub, Vercel (створення веб-додатків).',
      },
      {
        title: 'Графіка та Відео',
        description:
          'Генерація зображень та монтаж відео (Flux, Midjourney, Veed, CapCut, Suno AI).',
      },
      {
        title: 'E-commerce',
        description:
          'Дизайн карток товарів, інфографіка (Photoshop), SEO-оптимізація, управління контентом.',
      },
    ],
    portfolio: [
      {
        id: 'yt-1',
        label: 'YouTube',
        displayUrl: 'www.youtube.com/@Skifia-k4q',
        href: 'https://www.youtube.com/@Skifia-k4q',
        imageSrc: '/src/assets/images/portfolio_skifia_youtube_1795789168542.jpg',
        imageAlt: 'YouTube канал Skifia',
      },
      {
        id: 'yt-2',
        label: 'YouTube',
        displayUrl: 'www.youtube.com/@Dietaperezagruzka',
        href: 'https://www.youtube.com/@Dietaperezagruzka',
        imageSrc: '/src/assets/images/portfolio_dieta_youtube_1795789168568.jpg',
        imageAlt: 'YouTube канал Dietaperezagruzka',
      },
      {
        id: 'drive-works',
        label: 'Мої роботи',
        displayUrl:
          'https://drive.google.com/file/d/1z-VVK7z2Qx7PjxZwJsjrwz5L6YZ2YKnT/view?usp=drive_link',
        href: 'https://drive.google.com/file/d/1z-VVK7z2Qx7PjxZwJsjrwz5L6YZ2YKnT/view?usp=drive_link',
        imageSrc: '/src/assets/images/portfolio_creative_works_1795789170129.jpg',
        imageAlt: 'Портфоліо — Мої роботи',
      },
    ],
    filters: [
      { id: 'all', label: 'Увесь досвід (13)' },
      { id: 'accounting', label: 'Бухгалтерія та облік' },
      { id: 'digital', label: 'E-commerce та інформація' },
      { id: 'other', label: 'Виробництво та сервіс' },
    ],
    timeline: [
      {
        id: 'job-1',
        period: '10.2026 – 11.2026',
        role: 'Працівник виробництва',
        company: 'Завод дитячих іграшок',
        category: 'other',
        duties: ['Робота на виробничій лінії.'],
      },
      {
        id: 'job-2',
        period: '03.2026 – 07.2026',
        role: 'Бухгалтер (відрядження А1)',
        company: 'TTS Nusloch, Німеччина',
        category: 'accounting',
        duties: [
          'Ведення бухгалтерії німецької фірми з вантажоперевезень.',
          'Інвентаризація, ведення складу, замовлення автозапчастин.',
          'Облік надходження та витрат товарів.',
        ],
      },
      {
        id: 'job-3',
        period: '03.2025 – 02.2026',
        role: 'Спеціаліст з автодетейлінгу',
        company: 'Auto-Dees',
        category: 'other',
        duties: ['Комплексна мийка та прибирання автомобілів.'],
      },
      {
        id: 'job-4',
        period: '03.2024 – 11.2026',
        role: 'Бухгалтер / Спеціаліст з обліку (JDG)',
        company: 'Польща',
        category: 'accounting',
        duties: [
          'Повний цикл податкового та бухгалтерського обліку ФОП (форма Ryczałt, ставки 8.5% та 12%).',
          "Розрахунок податкових зобов'язань (PIT), адміністрування внесків ZUS, підготовка та подання декларацій DRA/RCA.",
          'Облік VAT та VAT-UE: фактурування для B2B контрагентів у Польщі та ЄС (Reverse charge / odwrotne obciążenie).',
          'Мультивалютні операції (EUR/PLN), облік курсових різниць за правилами NBP.',
          'Кадровий облік (Umowa Zlecenie, PIT-2, ZUS).',
        ],
      },
      {
        id: 'job-5',
        period: '08.2021 – 12.2024',
        role: 'Контент-менеджер (підробіток)',
        company: 'Prom.ua, Rozetka, Listex',
        category: 'digital',
        duties: [
          'Завантаження товарів та інформації на сайти (e-commerce платформи).',
          'Підбір ключових слів (SEO).',
          'Робота в Photoshop, створення карток товару (інфографіка).',
          'Створення рекламних роликів.',
          'Пошук інформації в інтернеті та робота з ChatGPT.',
        ],
      },
      {
        id: 'job-6',
        period: '06.2018 – 08.2021',
        role: 'Бухгалтер / Організатор перевезень',
        company: 'ФОП Зерняшенко',
        category: 'accounting',
        duties: [
          'Організація вантажоперевезень, пошук вантажів та повне ведення бухгалтерії у сфері транспортних послуг.',
        ],
      },
      {
        id: 'job-7',
        period: '06.2017 – 01.2018',
        role: 'Бухгалтер',
        company: 'ТОВ «НВО 812»',
        category: 'accounting',
        duties: [
          'Створення платіжних доручень в 1С (на основі службових записок та сканів рахунків).',
          'Обробка первинної документації (ТТН, акти виконаних робіт, рахунки-фактури).',
          'Робота з контрагентами (звірка сальдо, запит відсутніх документів).',
          'Облік ТМЦ, списання, введення в експлуатацію.',
          'Авансові звіти.',
          'Підготовка пакетів документів для закриття грошових надходжень на розрахунковий рахунок.',
          'Відправка поштової кореспонденції.',
        ],
      },
      {
        id: 'job-8',
        period: '08.2013 – 06.2017',
        role: 'Старший бухгалтер',
        company: 'ТОВ «Дельта Моторс Крим»',
        category: 'accounting',
        duties: [
          'Складання авансових звітів та звітів щодо ПММ (паливно-мастильних матеріалів).',
          'Взаєморозрахунки з покупцями та постачальниками, підготовка актів звірки.',
          'Рознесення банківських виписок в 1С.',
          'Оформлення видаткових накладних та актів надання послуг.',
          'Рахунки-фактури (на реалізацію та надходження).',
          'Контроль та архівація первинної документації, робота в системі Клієнт-Банк.',
        ],
      },
      {
        id: 'job-9',
        period: '03.2010 – 08.2013',
        role: 'Бухгалтер',
        company: 'КРФ АТ «Українська Гірничо-Металургійна компанія»',
        category: 'accounting',
        duties: [
          'Обробка банківських виписок, робота в системі Клієнт-Банк.',
          'Ведення каси підприємства (ПКО, ВКО, авансові звіти).',
          'Ведення реєстру та реєстрація податкових накладних, виписка довіреностей.',
          'Взаєморозрахунки з контрагентами, акти звірки.',
        ],
      },
      {
        id: 'job-10',
        period: '02.2008 – 05.2009',
        role: 'Бухгалтер',
        company: 'ПП «Автоцентр-М»',
        category: 'accounting',
        duties: [
          'Ведення реєстру податкових накладних, банківська виписка, Клієнт-Банк.',
          'Обробка прибуткових та складання видаткових накладних, внутрішні звіти.',
        ],
      },
      {
        id: 'job-11',
        period: '06.2005 – 02.2008',
        role: 'Спеціаліст з роботи з інформацією',
        company: 'ЗАТ «Кримавтотранс-Експрес»',
        category: 'digital',
        duties: [
          'Ведення журналу обліку видачі сертифікатів, укладання договорів, робота з акціонерами.',
        ],
      },
      {
        id: 'job-12',
        period: '02.2004 – 11.2004',
        role: 'Бухгалтер',
        company: 'СП ТОВ «Ентоні-Люфт-Експрес»',
        category: 'accounting',
        duties: [
          'Складський облік, обробка первинної документації, інвентаризація, акти звірки.',
        ],
      },
      {
        id: 'job-13',
        period: '07.2002 – 02.2004',
        role: 'Бухгалтер-касир',
        company: 'Державна станція захисту рослин',
        category: 'accounting',
        duties: [
          'Виписка довіреностей, ПКО і ВКО, здача бухгалтерської звітності.',
        ],
      },
    ],
    riddle: {
      kicker: 'Інтерактивна пауза для роботодавця',
      title: 'Невелика професійна загадка',
      subtitle: 'Спробуйте відгадати — це займе 5 секунд і точно підніме настрій.',
      hintButton: 'Підказка',
      nextButton: 'Наступна загадка →',
      tryAgain: 'Майже! Спробуйте інший варіант 😉',
      solvedBadge: 'Відгадано!',
      goToIceCta: 'Перейти до скретч-картки ↓',
      items: [
        {
          id: 'riddle-1',
          question:
            'Що спільного між ідеальним балансом у бухгалтерії (JDG / VAT-UE) та сучасним штучним інтелектом?',
          hint: 'Подумайте про те, що найбільше цінується і в цифрах, і в промптах.',
          options: [
            {
              id: 'a',
              label: 'Обидва працюють лише після ранкової кави',
              correct: false,
              feedback: 'Кава справді допомагає, але є дещо важливіше! Спробуйте ще раз ☕',
            },
            {
              id: 'b',
              label: 'Обидва люблять точність, порядок і не пробачають зайвого нуля',
              correct: true,
              feedback:
                'Точно в ціль! Саме тому поєднання 20+ років фінансової точності та інструментів ШІ дає бізнесу спокій і швидкий результат.',
            },
            {
              id: 'c',
              label: 'Обидва можна закрити клавішею Esc',
              correct: false,
              feedback: 'Звітність до ZUS клавішею Esc, на жаль, не закрити 😄 Спробуйте інший варіант!',
            },
          ],
        },
        {
          id: 'riddle-2',
          question:
            'Вона вміє вести Ryczałt і VAT-UE у Польщі, наводити лад у первинних документах, створювати картки товарів у Photoshop і запускати веб-додатки з ШІ. Хто це?',
          hint: 'Відповідь — буквально на цій сторінці ✨',
          options: [
            {
              id: 'a',
              label: 'Окремий департамент із трьох спеціалістів',
              correct: false,
              feedback: 'Звучить переконливо, але все це поєднує одна людина! Спробуйте ще раз.',
            },
            {
              id: 'b',
              label: 'Наталія Гуртова — кандидат, чиє резюме ви зараз переглядаєте',
              correct: true,
              feedback:
                'Бінго! Ви щойно знайшли універсального фахівця. Саме час розтопити лід нижче та написати в один клік!',
            },
            {
              id: 'c',
              label: 'Секретний алгоритм курсових різниць NBP',
              correct: false,
              feedback: 'Алгоритм NBP відео не монтує 😉 Подивіться на сусідній варіант!',
            },
          ],
        },
      ],
    },
    iceCard: {
      kicker: 'Інтерактивні контакти · Скретч-картка',
      title: 'Розтопіть лід для звʼязку',
      meltedLabel: 'Розтоплено',
      instantMelt: 'Розтопити миттєво',
      refreeze: 'Заморозити знову',
      canvasPromptLine1: 'Проведіть курсором або пальцем, щоб розтопити лід',
      canvasPromptLine2: 'Під кригою — тепле побажання та 3 кнопки для звʼязку',
      thankYouTitle: 'Дякую, що переглянули моє резюме!',
      thankYouBody:
        'Бажаю вам успіхів у роботі, натхнення, надійних партнерів і впевненого зростання ваших проєктів. Буду щиро рада знайомству та продуктивній співпраці — оберіть зручний канал звʼязку нижче.',
      writeButton: 'Написати',
      copiedLabel: 'Скопійовано',
      copyAriaPrefix: 'Скопіювати',
    },
    avatar: {
      sectionMessages: {
        top: 'Привіт! 👋 Рада бачити вас у моєму резюме',
        skills: 'Бухгалтерія + ШІ та веб — потужне поєднання ⚡',
        portfolio: 'Зазирніть на мої YouTube-канали та роботи 🎬',
        education: 'Фундаментальна економічна освіта з 2003 року 🎓',
        experience: 'Понад 20 років практики в Україні, Польщі та Німеччині 📊',
        riddle: 'Спробуйте відгадати міні-загадку для роботодавця 🧩',
        contacts: 'Розтопіть лід — під ним побажання і контакти ❄️',
      },
      clickReplies: [
        'Класно, що зазирнули! 💜',
        'Пишіть у Telegram: @Tristan_81 або WhatsApp ✨',
        'Усі посилання у портфоліо клікабельні 🎬',
        'Спробуйте розтопити лід унизу ❄️',
      ],
      thirtySecInvite: 'Ви тут уже 30 сек! Розтопіть лід ❄️👇',
      meltedCelebrate: 'Супер! Лід розтоплено ✨ Дякую за увагу!',
      tooltip: 'Натисніть для привітання',
      ariaLabel: 'Інтерактивний аватар Наталії Гуртової',
    },
    humor: {
      buttonLabel: 'Хвилинка гумору',
      cardKicker: 'Хвилинка гумору',
      nextButton: 'Наступний анекдот',
      closeAria: 'Закрити анекдот',
      jokes: [
        {
          id: 'joke-1',
          title: 'Анекдот про ялинку та подарунки',
          lines: [
            'Маленький Абрамчик запитує маму:',
            '– Мам? А Дід Мороз під кожну ялинку ставить подарунки?',
            '– Звичайно, під кожну...',
            '– То чого ми тільки 1 ялинку поставили?...',
          ],
        },
        {
          id: 'joke-2',
          title: 'Анекдот про смерть з плоскогубцями',
          lines: [
            'Сидить програміст за комп’ютером. Раптом стукіт у двері. Відкриває, а там стоїть стара, вся в чорному і з плоскогубцями.',
            '– Ти хто?',
            '– Я смерть!',
            '– А чому ти без коси, а з плоскогубцями?',
            '– А я за компом!',
          ],
        },
        {
          id: 'joke-3',
          title: 'Про світло',
          lines: [
            'Що роблять наші люди, коли їм вимикають світло?',
            'Праааавильно!',
            'Біжать подивитися, кому ще вимкнули…',
          ],
        },
      ],
    },
    snowGlobe: {
      buttonLabel: 'Потрясти снігову кулю',
      quotes: [
        'Нехай кожен новий проєкт приносить ясність у цифрах і натхнення у справах ✨',
        'Порядок у фінансах і сміливі ідеї — найкраща формула успішного року ❄️',
        'Нехай поруч завжди будуть надійні люди, сильні рішення та теплі перемоги 💜',
        'Коли досвід зустрічається з сучасними технологіями — народжується результат ✨',
      ],
    },
  },

  pl: {
    htmlLang: 'pl',
    nav: {
      skills: 'Umiejętności',
      portfolio: 'Portfolio',
      education: 'Edukacja',
      experience: 'Doświadczenie',
      contacts: 'Kontakt',
      contactCta: 'Napisz',
    },
    hero: {
      name: 'Nataliia Hurtova',
      additionalInfoLabel: 'Informacje dodatkowe:',
      additionalInfo:
        'Urodziłam się w Symferopolu (Krym). W 2019 roku przeprowadziłam się do Kijowa, obecnie mieszkam i pracuję w Polsce.',
      summaryTitle: 'Podsumowanie zawodowe',
      summaryText:
        'Specjalistka z ponad 20-letnim praktycznym doświadczeniem w księgowości i rozliczeniach podatkowych (Polska, Ukraina). Łączę solidną wiedzę finansową z nowoczesnymi technologiami cyfrowymi, w tym sztuczną inteligencją, tworzeniem aplikacji webowych oraz e-commerce.',
      meltContactsCta: 'Roztop lód i skontaktuj się',
      lightTheme: 'Jasny motyw',
      darkTheme: 'Ciemny motyw',
      snowOn: 'Śnieżynki wł.',
      snowOff: 'Śnieżynki wył.',
      soundOn: 'Dźwięk wł.',
      soundOff: 'Dźwięk wył.',
      portraitTopLeft: 'Polska · Ukraina',
      portraitTopRight: '20+ lat',
      portraitBottom: 'Księgowość i podatki · AI · Web Development · E-commerce',
      quickContactLabel: 'Szybki kontakt:',
    },
    sections: {
      skillsTitle: 'Kluczowe umiejętności',
      portfolioTitle: 'Portfolio i Projekty',
      portfolioHoverHint: 'Najedź, aby odkryć link',
      openLink: 'Otwórz link',
      educationTitle: 'Wykształcenie',
      experienceTitle: 'Doświadczenie zawodowe',
      footerLabel: 'Nataliia Hurtova · CV',
    },
    education: {
      year: '2003',
      institution: 'Symferopolskie Technikum Budowy Aparatury Radiowej',
      specialty: 'Specjalność: Ekonomika przedsiębiorstwa (Młodszy specjalista)',
    },
    skills: [
      {
        title: 'Księgowość i podatki',
        description:
          'Pełna obsługa JDG, rozliczenia podatkowe (PIT, VAT-UE, ZUS, Ryczałt), operacje wielowalutowe.',
      },
      {
        title: 'Narzędzia AI i automatyzacja',
        description: 'Zaawansowana obsługa ChatGPT, Gemini, Claude oraz innych narzędzi AI.',
      },
      {
        title: 'IT i Web Development',
        description: 'Lovable, Supabase, GitHub, Vercel (tworzenie aplikacji internetowych).',
      },
      {
        title: 'Grafika i Wideo',
        description: 'Generowanie obrazów i montaż wideo (Flux, Midjourney, Veed, CapCut, Suno AI).',
      },
      {
        title: 'E-commerce',
        description:
          'Projektowanie kart produktów, infografiki (Photoshop), optymalizacja SEO, zarządzanie treścią.',
      },
    ],
    portfolio: [
      {
        id: 'yt-1',
        label: 'YouTube',
        displayUrl: 'www.youtube.com/@Skifia-k4q',
        href: 'https://www.youtube.com/@Skifia-k4q',
        imageSrc: '/src/assets/images/portfolio_skifia_youtube_1795789168542.jpg',
        imageAlt: 'Kanał YouTube Skifia',
      },
      {
        id: 'yt-2',
        label: 'YouTube',
        displayUrl: 'www.youtube.com/@Dietaperezagruzka',
        href: 'https://www.youtube.com/@Dietaperezagruzka',
        imageSrc: '/src/assets/images/portfolio_dieta_youtube_1795789168568.jpg',
        imageAlt: 'Kanał YouTube Dietaperezagruzka',
      },
      {
        id: 'drive-works',
        label: 'Moje prace',
        displayUrl:
          'https://drive.google.com/file/d/1z-VVK7z2Qx7PjxZwJsjrwz5L6YZ2YKnT/view?usp=drive_link',
        href: 'https://drive.google.com/file/d/1z-VVK7z2Qx7PjxZwJsjrwz5L6YZ2YKnT/view?usp=drive_link',
        imageSrc: '/src/assets/images/portfolio_creative_works_1795789170129.jpg',
        imageAlt: 'Portfolio — Moje prace',
      },
    ],
    filters: [
      { id: 'all', label: 'Całe doświadczenie (13)' },
      { id: 'accounting', label: 'Księgowość i finanse' },
      { id: 'digital', label: 'E-commerce i informacje' },
      { id: 'other', label: 'Produkcja i usługi' },
    ],
    timeline: [
      {
        id: 'job-1',
        period: '10.2026 – 11.2026',
        role: 'Pracownik produkcji',
        company: 'Fabryka zabawek dziecięcych',
        category: 'other',
        duties: ['Praca na linii produkcyjnej.'],
      },
      {
        id: 'job-2',
        period: '03.2026 – 07.2026',
        role: 'Księgowa (delegacja A1)',
        company: 'TTS Nusloch, Niemcy',
        category: 'accounting',
        duties: [
          'Prowadzenie księgowości niemieckiej firmy transportowej.',
          'Inwentaryzacja, prowadzenie magazynu, zamawianie części samochodowych.',
          'Ewidencja przyjęć i rozchodów towarów.',
        ],
      },
      {
        id: 'job-3',
        period: '03.2025 – 02.2026',
        role: 'Specjalistka ds. autodetailingu',
        company: 'Auto-Dees',
        category: 'other',
        duties: ['Kompleksowe mycie i sprzątanie samochodów.'],
      },
      {
        id: 'job-4',
        period: '03.2024 – 11.2026',
        role: 'Księgowa / Specjalistka ds. rozliczeń (JDG)',
        company: 'Polska',
        category: 'accounting',
        duties: [
          'Pełny cykl rozliczeń podatkowych i księgowych JDG (Ryczałt, stawki 8.5% i 12%).',
          'Wyliczanie zobowiązań podatkowych (PIT), obsługa składek ZUS, przygotowanie i składanie deklaracji DRA/RCA.',
          'Rozliczanie VAT i VAT-UE: fakturowanie dla kontrahentów B2B w Polsce i UE (Reverse charge / odwrotne obciążenie).',
          'Operacje wielowalutowe (EUR/PLN), rozliczanie różnic kursowych wg zasad NBP.',
          'Obsługa kadrowa (Umowa Zlecenie, PIT-2, ZUS).',
        ],
      },
      {
        id: 'job-5',
        period: '08.2021 – 12.2024',
        role: 'Content Manager (praca dodatkowa)',
        company: 'Prom.ua, Rozetka, Listex',
        category: 'digital',
        duties: [
          'Dodawanie produktów i opisów na platformy e-commerce.',
          'Dobór słów kluczowych (SEO).',
          'Praca w Photoshopie, tworzenie kart produktów (infografiki).',
          'Tworzenie filmów reklamowych.',
          'Wyszukiwanie informacji w internecie oraz praca z ChatGPT.',
        ],
      },
      {
        id: 'job-6',
        period: '06.2018 – 08.2021',
        role: 'Księgowa / Organizator transportu',
        company: 'JDG Zerniaszenko (ФОП Зерняшенко)',
        category: 'accounting',
        duties: [
          'Organizacja przewozów towarowych, wyszukiwanie ładunków oraz pełne prowadzenie księgowości w branży transportowej.',
        ],
      },
      {
        id: 'job-7',
        period: '06.2017 – 01.2018',
        role: 'Księgowa',
        company: 'Sp. z o.o. «NVO 812» (ТОВ «НВО 812»)',
        category: 'accounting',
        duties: [
          'Tworzenie poleceń przelewu w systemie 1C (na podstawie notatek służbowych i skanów faktur).',
          'Przetwarzanie dokumentacji źródłowej (listy przewozowe, protokoły odbioru, faktury).',
          'Współpraca z kontrahentami (uzgadnianie sald, pozyskiwanie brakujących dokumentów).',
          'Ewidencja zapasów, rozchody, przyjęcie do użytkowania.',
          'Rozliczenia zaliczek pracowniczych.',
          'Przygotowywanie pakietów dokumentów do rozliczenia wpływów na rachunek bankowy.',
          'Wysyłka korespondencji pocztowej.',
        ],
      },
      {
        id: 'job-8',
        period: '08.2013 – 06.2017',
        role: 'Starsza księgowa',
        company: 'Sp. z o.o. «Delta Motors Krym» (ТОВ «Дельта Моторс Крим»)',
        category: 'accounting',
        duties: [
          'Sporządzanie rozliczeń zaliczek oraz raportów paliwowych (materiały pędne i smary).',
          'Rozrachunki z odbiorcami i dostawcami, przygotowywanie potwierdzeń sald.',
          'Księgowanie wyciągów bankowych w 1C.',
          'Wystawianie dokumentów wydania i protokołów wykonania usług.',
          'Faktury sprzedaży i zakupu.',
          'Kontrola i archiwizacja dokumentacji źródłowej, obsługa systemu Klient-Bank.',
        ],
      },
      {
        id: 'job-9',
        period: '03.2010 – 08.2013',
        role: 'Księgowa',
        company: 'KRF SA «Ukraińska Kompania Górniczo-Hutnicza»',
        category: 'accounting',
        duties: [
          'Obsługa wyciągów bankowych, praca w systemie Klient-Bank.',
          'Prowadzenie kasy przedsiębiorstwa (KP, KW, rozliczenia zaliczek).',
          'Prowadzenie rejestru i rejestracja faktur podatkowych, wystawianie pełnomocnictw.',
          'Rozrachunki z kontrahentami, uzgadnianie sald.',
        ],
      },
      {
        id: 'job-10',
        period: '02.2008 – 05.2009',
        role: 'Księgowa',
        company: 'PP «Autocentr-M» (ПП «Автоцентр-М»)',
        category: 'accounting',
        duties: [
          'Prowadzenie rejestru faktur podatkowych, wyciągi bankowe, Klient-Bank.',
          'Ewidencja dokumentów przyjęcia i wystawianie dokumentów wydania, raporty wewnętrzne.',
        ],
      },
      {
        id: 'job-11',
        period: '06.2005 – 02.2008',
        role: 'Specjalistka ds. informacji',
        company: 'ZAT «Krymawtotrans-Ekspres»',
        category: 'digital',
        duties: [
          'Prowadzenie rejestru wydawania certyfikatów, zawieranie umów, obsługa akcjonariuszy.',
        ],
      },
      {
        id: 'job-12',
        period: '02.2004 – 11.2004',
        role: 'Księgowa',
        company: 'SP Sp. z o.o. «Entoni-Luft-Ekspres»',
        category: 'accounting',
        duties: [
          'Ewidencja magazynowa, obsługa dokumentacji źródłowej, inwentaryzacja, potwierdzenia sald.',
        ],
      },
      {
        id: 'job-13',
        period: '07.2002 – 02.2004',
        role: 'Księgowa-kasjerka',
        company: 'Państwowa Stacja Ochrony Roślin',
        category: 'accounting',
        duties: [
          'Wystawianie pełnomocnictw, dokumenty kasowe KP i KW, składanie sprawozdań księgowych.',
        ],
      },
    ],
    riddle: {
      kicker: 'Interaktywna chwila dla rekrutera',
      title: 'Krótka zagadka zawodowa',
      subtitle: 'Sprawdź intuicję — to zajmie 5 sekund i na pewno wywoła uśmiech.',
      hintButton: 'Podpowiedź',
      nextButton: 'Kolejna zagadka →',
      tryAgain: 'Blisko! Spróbuj innej odpowiedzi 😉',
      solvedBadge: 'Odgadnięto!',
      goToIceCta: 'Przejdź do zdrapki ↓',
      items: [
        {
          id: 'riddle-1',
          question:
            'Co łączy idealny bilans w księgowości (JDG / VAT-UE) ze współczesną sztuczną inteligencją?',
          hint: 'Pomyśl o tym, co liczy się najbardziej zarówno w liczbach, jak i w promptach.',
          options: [
            {
              id: 'a',
              label: 'Oba działają dopiero po porannej kawie',
              correct: false,
              feedback: 'Kawa pomaga, ale jest coś jeszcze ważniejszego! Spróbuj ponownie ☕',
            },
            {
              id: 'b',
              label: 'Oba kochają precyzję, porządek i nie wybaczają zbędnego zera',
              correct: true,
              feedback:
                'Strzał w dziesiątkę! Właśnie dlatego połączenie ponad 20 lat precyzji finansowej i narzędzi AI daje firmie spokój i przewagę.',
            },
            {
              id: 'c',
              label: 'Oba można zamknąć klawiszem Esc',
              correct: false,
              feedback: 'Deklaracji ZUS niestety nie zamkniesz klawiszem Esc 😄 Spróbuj jeszcze raz!',
            },
          ],
        },
        {
          id: 'riddle-2',
          question:
            'Prowadzi Ryczałt i VAT-UE w Polsce, dba o porządek w dokumentach, projektuje karty produktów w Photoshopie i buduje aplikacje webowe z AI. Kto to?',
          hint: 'Odpowiedź jest dosłownie na tej stronie ✨',
          options: [
            {
              id: 'a',
              label: 'Cały dział złożony z trzech specjalistów',
              correct: false,
              feedback: 'Brzmi jak zespół, ale to wszystko łączy jedna osoba! Spróbuj jeszcze raz.',
            },
            {
              id: 'b',
              label: 'Nataliia Hurtova — kandydatka, której CV właśnie oglądasz',
              correct: true,
              feedback:
                'Bingo! Właśnie znalazłeś wszechstronną specjalistkę. Roztop lód poniżej i napisz jednym kliknięciem!',
            },
            {
              id: 'c',
              label: 'Tajny algorytm różnic kursowych NBP',
              correct: false,
              feedback: 'Algorytm NBP nie montuje wideo 😉 Sprawdź sąsiednią odpowiedź!',
            },
          ],
        },
      ],
    },
    iceCard: {
      kicker: 'Interaktywny kontakt · Karta zdrapka',
      title: 'Roztop lód, aby się skontaktować',
      meltedLabel: 'Roztopiono',
      instantMelt: 'Roztop od razu',
      refreeze: 'Zamroź ponownie',
      canvasPromptLine1: 'Przeciągnij kursorem lub palcem, aby roztopić lód',
      canvasPromptLine2: 'Pod lodem — życzenia i 3 szybkie przyciski kontaktu',
      thankYouTitle: 'Dziękuję za zapoznanie się z moim CV!',
      thankYouBody:
        'Życzę sukcesów w pracy, inspiracji, zaufanych partnerów oraz dynamicznego rozwoju projektów. Z przyjemnością porozmawiam o współpracy — wybierz najwygodniejszy kanał kontaktu poniżej.',
      writeButton: 'Napisz',
      copiedLabel: 'Skopiowano',
      copyAriaPrefix: 'Kopiuj',
    },
    avatar: {
      sectionMessages: {
        top: 'Cześć! 👋 Miło Cię widzieć w moim CV',
        skills: 'Księgowość + AI i web — mocne połączenie ⚡',
        portfolio: 'Sprawdź moje kanały YouTube i prace 🎬',
        education: 'Solidne podstawy ekonomiczne od 2003 roku 🎓',
        experience: 'Ponad 20 lat praktyki w Polsce, Ukrainie i Niemczech 📊',
        riddle: 'Rozwiążesz krótką zagadkę dla pracodawcy? 🧩',
        contacts: 'Roztop lód — pod spodem czekają kontakty ❄️',
      },
      clickReplies: [
        'Świetnie, że tu zaglądasz! 💜',
        'Napisz na Telegram: @Tristan_81 lub WhatsApp ✨',
        'Wszystkie linki w portfolio są klikalne 🎬',
        'Roztop lód na dole strony ❄️',
      ],
      thirtySecInvite: 'Jesteś tu już 30 sek! Roztop lód ❄️👇',
      meltedCelebrate: 'Super! Lód roztopiony ✨ Dziękuję za uwagę!',
      tooltip: 'Kliknij po powitanie',
      ariaLabel: 'Interaktywny awatar Natalii Hurtovej',
    },
    humor: {
      buttonLabel: 'Chwila humoru',
      cardKicker: 'Chwila humoru',
      nextButton: 'Następny żart',
      closeAria: 'Zamknij żart',
      jokes: [
        {
          id: 'joke-1',
          title: 'Żart o choince i prezentach',
          lines: [
            'Mały Abramczyk pyta mamę:',
            '– Mamo? Czy Święty Mikołaj kładzie prezenty pod każdą choinką?',
            '– Oczywiście, pod każdą...',
            '– To dlaczego postawiliśmy tylko 1 choinkę?...',
          ],
        },
        {
          id: 'joke-2',
          title: 'Żart o śmierci z kombinerkami',
          lines: [
            'Siedzi programista przy komputerze. Nagle pukanie do drzwi. Otwiera, a tam stoi staruszka cała na czarno i z kombinerkami.',
            '– Kim jesteś?',
            '– Jestem śmiercią!',
            '– A dlaczego bez kosy, tylko z kombinerkami?',
            '– Bo przyszłam po komputer!',
          ],
        },
        {
          id: 'joke-3',
          title: 'O braku prądu',
          lines: [
            'Co robią nasi ludzie, kiedy wyłączą im światło?',
            'Doooookładnie!',
            'Biegną sprawdzić, komu jeszcze wyłączyli…',
          ],
        },
      ],
    },
    snowGlobe: {
      buttonLabel: 'Potrząśnij kulą śnieżną',
      quotes: [
        'Niech każdy nowy projekt przynosi przejrzystość w liczbach i inspirację w działaniu ✨',
        'Porządek w finansach i odważne pomysły to najlepsza recepta na udany rok ❄️',
        'Niech wokół zawsze będą zaufani ludzie, mądre decyzje i piękne sukcesy 💜',
        'Gdy doświadczenie spotyka nowoczesne technologie — powstają świetne wyniki ✨',
      ],
    },
  },

  en: {
    htmlLang: 'en',
    nav: {
      skills: 'Key Skills',
      portfolio: 'Portfolio',
      education: 'Education',
      experience: 'Experience',
      contacts: 'Contacts',
      contactCta: 'Get in touch',
    },
    hero: {
      name: 'Nataliia Hurtova',
      additionalInfoLabel: 'Additional information:',
      additionalInfo:
        'Born in Simferopol (Crimea). Relocated to Kyiv in 2019; currently living and working in Poland.',
      summaryTitle: 'Professional Summary',
      summaryText:
        'Specialist with over 20 years of hands-on experience in accounting and tax administration (Poland, Ukraine). I combine solid financial expertise with modern digital technologies, including artificial intelligence, web development, and e-commerce.',
      meltContactsCta: 'Melt the Ice for Contacts',
      lightTheme: 'Light theme',
      darkTheme: 'Dark theme',
      snowOn: 'Snowflakes on',
      snowOff: 'Snowflakes off',
      soundOn: 'Sound on',
      soundOff: 'Sound off',
      portraitTopLeft: 'Poland · Ukraine',
      portraitTopRight: '20+ years',
      portraitBottom: 'Accounting & Tax · AI · Web Development · E-commerce',
      quickContactLabel: 'Quick contact:',
    },
    sections: {
      skillsTitle: 'Key Skills',
      portfolioTitle: 'Portfolio & Projects',
      portfolioHoverHint: 'Hover to reveal link',
      openLink: 'Open link',
      educationTitle: 'Education',
      experienceTitle: 'Work Experience',
      footerLabel: 'Nataliia Hurtova · Resume',
    },
    education: {
      year: '2003',
      institution: 'Simferopol College of Radio Instrument Engineering',
      specialty: 'Major: Enterprise Economics (Junior Specialist)',
    },
    skills: [
      {
        title: 'Accounting & Taxes',
        description:
          'Full-cycle sole proprietorship accounting (JDG), tax administration (PIT, VAT-UE, ZUS, Ryczałt), multi-currency operations.',
      },
      {
        title: 'AI Tools & Automation',
        description: 'Experienced user of ChatGPT, Gemini, Claude, and other AI tools.',
      },
      {
        title: 'IT & Web Development',
        description: 'Lovable, Supabase, GitHub, Vercel (building web applications).',
      },
      {
        title: 'Graphics & Video',
        description: 'Image generation and video editing (Flux, Midjourney, Veed, CapCut, Suno AI).',
      },
      {
        title: 'E-commerce',
        description:
          'Product card design, infographics (Photoshop), SEO optimization, content management.',
      },
    ],
    portfolio: [
      {
        id: 'yt-1',
        label: 'YouTube',
        displayUrl: 'www.youtube.com/@Skifia-k4q',
        href: 'https://www.youtube.com/@Skifia-k4q',
        imageSrc: '/src/assets/images/portfolio_skifia_youtube_1795789168542.jpg',
        imageAlt: 'YouTube channel Skifia',
      },
      {
        id: 'yt-2',
        label: 'YouTube',
        displayUrl: 'www.youtube.com/@Dietaperezagruzka',
        href: 'https://www.youtube.com/@Dietaperezagruzka',
        imageSrc: '/src/assets/images/portfolio_dieta_youtube_1795789168568.jpg',
        imageAlt: 'YouTube channel Dietaperezagruzka',
      },
      {
        id: 'drive-works',
        label: 'My Works',
        displayUrl:
          'https://drive.google.com/file/d/1z-VVK7z2Qx7PjxZwJsjrwz5L6YZ2YKnT/view?usp=drive_link',
        href: 'https://drive.google.com/file/d/1z-VVK7z2Qx7PjxZwJsjrwz5L6YZ2YKnT/view?usp=drive_link',
        imageSrc: '/src/assets/images/portfolio_creative_works_1795789170129.jpg',
        imageAlt: 'Portfolio — My Works',
      },
    ],
    filters: [
      { id: 'all', label: 'All experience (13)' },
      { id: 'accounting', label: 'Accounting & Tax' },
      { id: 'digital', label: 'E-commerce & Info' },
      { id: 'other', label: 'Production & Service' },
    ],
    timeline: [
      {
        id: 'job-1',
        period: '10.2026 – 11.2026',
        role: 'Production Worker',
        company: 'Children’s Toy Factory',
        category: 'other',
        duties: ['Working on the production line.'],
      },
      {
        id: 'job-2',
        period: '03.2026 – 07.2026',
        role: 'Accountant (A1 Business Assignment)',
        company: 'TTS Nusloch, Germany',
        category: 'accounting',
        duties: [
          'Managing accounting for a German freight transportation company.',
          'Inventory control, warehouse management, ordering auto spare parts.',
          'Recording incoming and outgoing goods.',
        ],
      },
      {
        id: 'job-3',
        period: '03.2025 – 02.2026',
        role: 'Auto Detailing Specialist',
        company: 'Auto-Dees',
        category: 'other',
        duties: ['Comprehensive vehicle washing and interior cleaning.'],
      },
      {
        id: 'job-4',
        period: '03.2024 – 11.2026',
        role: 'Accountant / Accounting Specialist (JDG)',
        company: 'Poland',
        category: 'accounting',
        duties: [
          'Full-cycle tax and financial accounting for sole proprietorships (Ryczałt lump-sum tax, 8.5% and 12% rates).',
          'Calculating tax liabilities (PIT), administering ZUS social security contributions, preparing and filing DRA/RCA declarations.',
          'VAT and VAT-UE accounting: invoicing B2B counterparties in Poland and the EU (Reverse charge / odwrotne obciążenie).',
          'Multi-currency operations (EUR/PLN), accounting for exchange rate differences per NBP rules.',
          'Payroll & HR records (Umowa Zlecenie, PIT-2, ZUS).',
        ],
      },
      {
        id: 'job-5',
        period: '08.2021 – 12.2024',
        role: 'Content Manager (Part-time)',
        company: 'Prom.ua, Rozetka, Listex',
        category: 'digital',
        duties: [
          'Uploading products and catalog information to e-commerce platforms.',
          'Keyword research (SEO).',
          'Working in Photoshop, designing product cards and infographics.',
          'Creating promotional video clips.',
          'Online research and working with ChatGPT.',
        ],
      },
      {
        id: 'job-6',
        period: '06.2018 – 08.2021',
        role: 'Accountant / Freight Coordinator',
        company: 'PE Zerniashenko (ФОП Зерняшенко)',
        category: 'accounting',
        duties: [
          'Organizing freight shipments, sourcing cargo, and managing full accounting for transport services.',
        ],
      },
      {
        id: 'job-7',
        period: '06.2017 – 01.2018',
        role: 'Accountant',
        company: 'LLC «NVO 812» (ТОВ «НВО 812»)',
        category: 'accounting',
        duties: [
          'Creating payment orders in 1C based on internal memos and scanned invoices.',
          'Processing primary documentation (waybills, service completion acts, invoices).',
          'Working with counterparties (balance reconciliations, requesting missing documents).',
          'Inventory accounting, write-offs, and asset commissioning.',
          'Expense reports.',
          'Preparing document packages to close incoming bank receipts.',
          'Handling outgoing postal correspondence.',
        ],
      },
      {
        id: 'job-8',
        period: '08.2013 – 06.2017',
        role: 'Senior Accountant',
        company: 'LLC «Delta Motors Crimea» (ТОВ «Дельта Моторс Крим»)',
        category: 'accounting',
        duties: [
          'Preparing expense reports and fuel & lubricants reports.',
          'Accounts receivable/payable reconciliations with buyers and suppliers.',
          'Posting bank statements in 1C.',
          'Issuing delivery notes and service completion acts.',
          'Sales and purchase invoices.',
          'Control and archiving of primary documents, operating Client-Bank software.',
        ],
      },
      {
        id: 'job-9',
        period: '03.2010 – 08.2013',
        role: 'Accountant',
        company: 'KRF JSC «Ukrainian Mining & Metallurgical Company»',
        category: 'accounting',
        duties: [
          'Processing bank statements and operating Client-Bank systems.',
          'Managing company petty cash (cash receipts, disbursements, expense reports).',
          'Maintaining tax invoice registers, registering tax invoices, issuing powers of attorney.',
          'Counterparty settlements and reconciliation statements.',
        ],
      },
      {
        id: 'job-10',
        period: '02.2008 – 05.2009',
        role: 'Accountant',
        company: 'PE «Avtocentr-M» (ПП «Автоцентр-М»)',
        category: 'accounting',
        duties: [
          'Maintaining the tax invoice register, bank statements, and Client-Bank operations.',
          'Processing incoming and issuing outgoing invoices, internal reporting.',
        ],
      },
      {
        id: 'job-11',
        period: '06.2005 – 02.2008',
        role: 'Information Specialist',
        company: 'CJSC «KrymAvtoTrans-Express»',
        category: 'digital',
        duties: [
          'Maintaining the certificate issuance register, drafting contracts, and working with shareholders.',
        ],
      },
      {
        id: 'job-12',
        period: '02.2004 – 11.2004',
        role: 'Accountant',
        company: 'JV LLC «Entoni-Luft-Express»',
        category: 'accounting',
        duties: [
          'Warehouse accounting, primary document processing, inventory checks, and reconciliation statements.',
        ],
      },
      {
        id: 'job-13',
        period: '07.2002 – 02.2004',
        role: 'Accountant-Cashier',
        company: 'State Plant Protection Station',
        category: 'accounting',
        duties: [
          'Issuing powers of attorney, cash receipt/disbursement vouchers, submitting accounting reports.',
        ],
      },
    ],
    riddle: {
      kicker: 'Interactive pause for employers',
      title: 'A quick professional riddle',
      subtitle: 'Take a 5-second guess — a little fun before we connect.',
      hintButton: 'Hint',
      nextButton: 'Next riddle →',
      tryAgain: 'Close! Try another answer 😉',
      solvedBadge: 'Solved!',
      goToIceCta: 'Jump to the ice card ↓',
      items: [
        {
          id: 'riddle-1',
          question:
            'What do a spotless accounting balance sheet (JDG / VAT-UE) and modern AI have in common?',
          hint: 'Think about what matters most in both financial figures and AI prompts.',
          options: [
            {
              id: 'a',
              label: 'Both only start working after morning coffee',
              correct: false,
              feedback: 'Coffee definitely helps, but there is something even sharper! Try again ☕',
            },
            {
              id: 'b',
              label: 'Both demand precision, clarity, and never forgive an extra zero',
              correct: true,
              feedback:
                'Spot on! Combining 20+ years of financial accuracy with modern AI tools brings calm precision and speed to any business.',
            },
            {
              id: 'c',
              label: 'Both can be closed with the Esc key',
              correct: false,
              feedback: 'If only ZUS tax filings closed with Esc 😄 Give another option a try!',
            },
          ],
        },
        {
          id: 'riddle-2',
          question:
            'She handles Ryczałt & VAT-UE in Poland, keeps financial records spotless, designs e-commerce graphics in Photoshop, and builds web apps with AI. Who is she?',
          hint: 'The answer is right on this page ✨',
          options: [
            {
              id: 'a',
              label: 'An entire department of three specialists',
              correct: false,
              feedback: 'Sounds like a team, yet it is all one person! Try again.',
            },
            {
              id: 'b',
              label: 'Nataliia Hurtova — the candidate whose resume you are viewing right now',
              correct: true,
              feedback:
                'Bingo! You just found a versatile specialist. Melt the ice below and reach out in one click!',
            },
            {
              id: 'c',
              label: 'A secret NBP exchange-rate algorithm',
              correct: false,
              feedback: 'An NBP algorithm cannot edit videos 😉 Check the option next to it!',
            },
          ],
        },
      ],
    },
    iceCard: {
      kicker: 'Interactive Contacts · Scratch Card',
      title: 'Melt the ice to connect',
      meltedLabel: 'Melted',
      instantMelt: 'Melt instantly',
      refreeze: 'Freeze again',
      canvasPromptLine1: 'Rub with your cursor or finger to melt the ice',
      canvasPromptLine2: 'Under the frost — a thank-you note and 3 direct contact buttons',
      thankYouTitle: 'Thank you for viewing my resume!',
      thankYouBody:
        'Wishing you continued success in your work, inspiration, reliable partners, and confident growth across your projects. I would be glad to connect and discuss how I can help your team — choose a convenient channel below.',
      writeButton: 'Message',
      copiedLabel: 'Copied',
      copyAriaPrefix: 'Copy',
    },
    avatar: {
      sectionMessages: {
        top: 'Hi! 👋 Welcome to my interactive resume',
        skills: 'Accounting + AI & Web — a rare combo ⚡',
        portfolio: 'Check out my YouTube channels and works 🎬',
        education: 'Economics foundation since 2003 🎓',
        experience: '20+ years of practice across Ukraine, Poland & Germany 📊',
        riddle: 'Ready for a quick employer riddle? 🧩',
        contacts: 'Melt the ice below for direct contacts ❄️',
      },
      clickReplies: [
        'Great to see you here! 💜',
        'Message me on Telegram: @Tristan_81 or WhatsApp ✨',
        'All portfolio links open in one click 🎬',
        'Try melting the ice card below ❄️',
      ],
      thirtySecInvite: '30 seconds in! Come melt the ice ❄️👇',
      meltedCelebrate: 'Awesome! Ice melted ✨ Thank you!',
      tooltip: 'Click for a greeting',
      ariaLabel: 'Interactive avatar of Nataliia Hurtova',
    },
    humor: {
      buttonLabel: 'Humor break',
      cardKicker: 'Humor break',
      nextButton: 'Next joke',
      closeAria: 'Close joke',
      jokes: [
        {
          id: 'joke-1',
          title: 'The Christmas Tree & Gifts',
          lines: [
            'Little Abramchyk asks his mom:',
            '– Mom? Does Santa leave gifts under every Christmas tree?',
            '– Of course, under every single one...',
            '– Then why did we only put up 1 tree?...',
          ],
        },
        {
          id: 'joke-2',
          title: 'The Grim Reaper with Pliers',
          lines: [
            'A programmer is sitting at his computer. Suddenly, a knock at the door. He opens it and sees an old figure dressed all in black holding a pair of pliers.',
            '– Who are you?',
            '– I am Death!',
            '– Wait, why do you have pliers instead of a scythe?',
            '– I came for your PC!',
          ],
        },
        {
          id: 'joke-3',
          title: 'When the Power Goes Out',
          lines: [
            'What do our people do the second the lights go out?',
            'Riiiight!',
            'Run to check whose lights went out too…',
          ],
        },
      ],
    },
    snowGlobe: {
      buttonLabel: 'Shake the snow globe',
      quotes: [
        'May every new project bring crystal clarity in the numbers and joy in the work ✨',
        'Order in finances and bold ideas are the best formula for a great year ❄️',
        'Wishing you reliable teammates, smart decisions, and warm victories ahead 💜',
        'When experience meets modern technology, remarkable results follow ✨',
      ],
    },
  },
};
