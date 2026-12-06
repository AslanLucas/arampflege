import { site } from "../../content/site";
import type { Dictionary } from "../dictionary";

type Home = Dictionary["home"];

export const hero = {
  eyebrow: "Уход на дому в Гронау",
  title: "Мы ухаживаем за людьми у них дома в Гронау и соседних населённых пунктах.",
  lead: "Позвоните нам. Вместе обсудим, какая поддержка Вам нужна и что оплачивает касса по уходу ({de:Pflegekasse}).",
} satisfies Home["hero"];

export const careProcess = {
  title: "Что происходит после Вашего звонка?",
  steps: [
    {
      title: "Вы звоните или пишете нам",
      text: "Коротко обсуждаем, кому и в чём нужна поддержка.",
    },
    {
      title: "Мы приезжаем к Вам домой",
      text: "В беседе у Вас дома обсуждаем, какая помощь подходит и что оплачивает касса по уходу.",
    },
    {
      title: "Мы всё фиксируем письменно",
      text: "Вы получаете договор с услугами, временем и стоимостью.",
    },
    {
      title: "Уход начинается",
      text: "Наши сотрудники приходят к Вам в согласованное время.",
    },
  ],
} satisfies Home["careProcess"];

export const teamTeaser = {
  eyebrow: "О нас",
  title: "Кто за Вами ухаживает",
  photo: "Pflegedienstleitung im Büro, Querformat 5 : 4",
  text: "Наша команда — опытные дипломированные специалисты по уходу. Квалифицированный руководитель службы ухода отвечает за качество и безопасность ухода.",
  detail: "Знакомые лица, надёжное время и команда, у которой есть время.",
} satisfies Home["teamTeaser"];

export const areaTeaser = {
  eyebrow: "Где мы работаем",
  title: "Приедем ли мы к Вам?",
  text: "Мы ухаживаем за людьми в Гронау и соседних населённых пунктах.",
  note: "Вашего населённого пункта нет в списке? Всё равно позвоните нам. Мы скажем, сможем ли ухаживать за Вами.",
} satisfies Home["areaTeaser"];

export const servicesTeaser = {
  title: "Чем мы помогаем",
  intro: "Выберите услугу, чтобы узнать, для кого она и кто оплачивает расходы.",
} satisfies Home["servicesTeaser"];

export const careerTeaser = {
  title: `Работа в ${site.legalName}`,
  text: "Мы ищем специалистов по уходу на полную или неполную ставку, а также помощников по уходу, по хозяйству и по сопровождению на неполную ставку или в формате мини-работы ({de:Minijob}).",
} satisfies Home["careerTeaser"];

export const contactTeaser = {
  eyebrow: "Контакты",
  title: "Поговорите с нами",
  text: "Позвоните или напишите нам. Вместе обсудим, какая поддержка Вам нужна и что оплачивает касса по уходу.",
} satisfies Home["contactTeaser"];
