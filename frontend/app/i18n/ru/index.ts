// Russian texts, translated from the German source (app/i18n/de). A draft until a native speaker
// has reviewed it (docs/OFFENE-PUNKTE.md); only then is it published in locales.ts.
// German terms in {de:…} are shown in brackets with lang="de" (docs/glossar/ru.md).

import { site } from "../../content/site";
import type { Dictionary } from "../dictionary";
import { about } from "./about";
import { careersIntro, employerPromises, qualificationOptions } from "./careers";
import { faq } from "./faq";
import { forms } from "./forms";
import { areaTeaser, careerTeaser, careProcess, contactTeaser, hero, servicesTeaser, teamTeaser } from "./home";
import { jobs } from "./jobs";
import { contactFormLink, firstConsultationLink, legalNavigation, mainNavigation } from "./navigation";
import { pages } from "./pages";
import { careGradeSteps, payers, services } from "./services";
import { siteTexts } from "./site";
import { ui } from "./ui";

export const ru = {
  common: {
    callNumber: "Позвонить: {phone}",
    /** Joins a job title and its subtitle in lists. */
    listSeparator: ", ",
  },
  errors: {
    notFoundTitle: "Страница не найдена",
    errorTitle: "Ошибка",
    notFoundHeading: "Такой страницы нет.",
    errorHeading: "Не удалось загрузить страницу.",
    help: "{home} или {call}.",
    home: "Перейти на главную",
  },
  meta: {
    ogImageAlt: `Логотип ${site.legalName}, уход на дому: ${siteTexts.serviceArea}, телефон ${site.phone.display}`,
  },
  siteTexts,
  ui,
  navigation: {
    main: mainNavigation,
    legal: legalNavigation,
    contactForm: contactFormLink,
    firstConsultation: firstConsultationLink,
  },
  home: { hero, careProcess, teamTeaser, areaTeaser, servicesTeaser, careerTeaser, contactTeaser },
  about,
  careers: { intro: careersIntro, employerPromises, qualificationOptions },
  jobs,
  services,
  payers,
  careGradeSteps,
  faq,
  pages,
  forms,
} satisfies Dictionary;
