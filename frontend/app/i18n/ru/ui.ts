import type { Dictionary } from "../dictionary";

export const ui = {
  mapCredit: "Картографические данные © {link}",
  mapCreditLink: "участники OpenStreetMap",
  skipLink: "Перейти к содержанию",
  header: {
    navigation: "Главное меню",
    menu: "Меню",
    /** Label of the language switcher, followed by the current language. */
    language: "Язык",
  },
  footer: {
    contactHeading: "Как с нами связаться",
    phone: "Телефон",
    email: "Эл. почта",
    officeHours: "Часы работы офиса",
    pagesHeading: "Страницы",
    legalHeading: "Правовая информация",
    credit: "Designed by",
  },
  mobileContactBar: {
    label: "Быстрая связь",
    call: "Позво\u00ADнить",
    whatsapp: "WhatsApp",
  },
  breadcrumbs: {
    label: "Вы здесь",
    start: "Главная",
  },
  /** Above the German legal texts on other language versions (components/GermanOnly). */
  germanOnly: "Эта страница доступна только на немецком языке. Юридическую силу имеет немецкая версия.",
  onThisPage: "На этой странице",
  heroVideo: {
    play: "Воспроизвести видео",
    pause: "Остановить видео",
  },
  contactPanel: {
    phone: "Телефон",
    reachable: "Доступны: {hours}",
    email: "Эл. почта",
    replyBy: "Мы ответим Вам {replyBy}.",
    whatsapp: "WhatsApp",
    /** Accessible name of the WhatsApp link: the number alone would not say where it leads. */
    whatsappLink: "Сообщение в WhatsApp на номер {number}",
    whatsappMissing: "[[INHALT FEHLT: WhatsApp-Business-Nummer]]",
    whatsappPrivacy: "О защите данных при использовании WhatsApp",
    address: "Адрес",
    mapAlt: "Карта Гронау с нашим офисом по адресу {street}",
    openInMaps: "Открыть в Google Maps",
    officeHours: "Часы работы офиса",
    area: "Мы работаем для Вас: {area}.",
    areaLink: "Посмотреть, где мы работаем",
    spokenLanguages: "[[INHALT FEHLT: Sprachen, die das Team am Telefon spricht]]",
  },
  serviceCards: {
    more: "Подробнее",
    toService: "Подробнее: {name}",
  },
  costs: {
    source: "Источник: {source}",
    checkedOn: "По состоянию на: {date}",
  },
  serviceAreaMap: {
    office: "Офис в Гронау",
    hint: "Выберите населённый пункт.",
    placesLabel: "Населённые пункты, где мы работаем",
    distancesLabel: "Населённые пункты и расстояния от нашего офиса",
    distance: "ок. {km}\u00a0км · ок. {minutes}\u00a0мин на машине",
    instructions: "Выберите населённый пункт, чтобы увидеть примерный маршрут от нашего офиса по адресу {street}.",
  },
  jobPosting: {
    careers: "Вакансии",
    scope: "Занятость",
    location: "Место работы",
    apply: "Откликнуться на вакансию",
    tasks: "Твои задачи",
    requirements: "Что нам важно",
    offer: "Что мы предлагаем",
  },
  form: {
    required: "обязательно",
    optional: "необязательно",
    error: "Ошибка:",
    sending: "Отправляется …",
    summaryTitle: "Пожалуйста, проверьте данные",
    honeypot: "Оставьте это поле пустым",
    selectedFile: "Выбрано: {name} ({size})",
    removeFile: "Удалить файл",
  },
} satisfies Dictionary["ui"];
