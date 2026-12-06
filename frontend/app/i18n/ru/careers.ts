import type { EmployerPromise, Qualification } from "../../content/careers";

// The career pages speak to applicants informally ("ты"), as the German "du" does (docs/CONTENT.md).

export const qualificationOptions: { value: Qualification; label: string }[] = [
  { value: "pflegefachkraft", label: "Специалист по уходу, медсестра или медбрат (Pflegefachkraft)" },
  { value: "pflegehilfskraft", label: "Помощник по уходу (Pflegehilfskraft, Pflegeassistenz)" },
  { value: "hauswirtschaft-betreuung", label: "Помощник по хозяйству или по сопровождению (Hauswirtschafts- oder Betreuungskraft)" },
  { value: "ausbildung", label: "Прохожу обучение" },
  { value: "andere", label: "Другая квалификация" },
];

export const careersIntro =
  "Мы ухаживаем за людьми у них дома в Гронау, Эпе и окрестностях. Сейчас мы собираем команду и ищем тебя: специалиста по уходу, помощника по уходу, по хозяйству или по сопровождению. Присоединяйся с самого начала и решай вместе с нами, каким будет у нас хороший уход.";

export const employerPromises = {
  eyebrow: "Работа в Aram Pflege GmbH",
  title: "Что тебя ждёт у нас",
  intro:
    "Уход — это дело сердца. Тот, кто каждый день рядом с другими, отдаёт многое и заслуживает команду, которая так же рядом с ним. Вот на что ты можешь у нас рассчитывать:",
  featured: {
    icon: "heart",
    title: "Время для людей, за которыми ты ухаживаешь",
    text: "Визиты спланированы так, чтобы у тебя хватало времени на подопечных. На разговор, улыбку и на то, что важно человеку в этот момент.",
  },
  items: [
    {
      icon: "clock",
      title: "График, который подходит к твоей жизни",
      text: "Надёжный график с учётом твоих пожеланий. Мы планируем, думая о семье, учёбе и увлечениях.",
    },
    {
      icon: "euro",
      title: "Зарплата по тарифу",
      text: "Привлекательная зарплата с ориентацией на тарифное соглашение ({de:Tarif}) плюс надбавки. Подробности обсудим лично.",
    },
    {
      icon: "car",
      title: "Служебная машина, телефон и планшет",
      text: "К подопечным ты ездишь на служебной машине. Для цифровой документации ухода ты получаешь телефон и планшет.",
    },
    {
      icon: "training",
      title: "Обучение, которое помогает расти",
      text: "Мы оплачиваем твоё обучение, в том числе на руководителя службы ухода ({de:Pflegedienstleitung}). Нам важно, чтобы ты рос вместе с нами.",
    },
    {
      icon: "team",
      title: "Короткие пути в команде",
      text: "Небольшая дружная команда без лишней иерархии, прямая связь с руководством и реальная возможность влиять на решения.",
    },
  ],
} satisfies { eyebrow: string; title: string; intro: string; featured: EmployerPromise; items: EmployerPromise[] };
