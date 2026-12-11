// German texts of the site. German is the source language: every other dictionary has exactly
// this shape (`satisfies Dictionary`) and is translated from it. Texts are plain data because the
// root loader passes them to the page; placeholders such as {phone} are filled in by fill().
// Paths in links ("/kontakt") stay German in every language; LocaleLink adds the prefix.

import { site } from "../../content/site";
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

export const de = {
  common: {
    callNumber: "{phone} anrufen",
    /** Joins a job title and its subtitle in lists. */
    listSeparator: ", ",
  },
  errors: {
    notFoundTitle: "Seite nicht gefunden",
    errorTitle: "Fehler",
    notFoundHeading: "Diese Seite gibt es nicht.",
    errorHeading: "Die Seite konnte nicht geladen werden.",
    help: "{home} oder {call}.",
    home: "Zur Startseite",
  },
  meta: {
    ogImageAlt: `Logo der ${site.legalName}, ambulanter Pflegedienst in ${siteTexts.serviceArea}, Telefon ${site.phone.display}`,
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
};
