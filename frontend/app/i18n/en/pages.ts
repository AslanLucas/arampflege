import { site } from "../../content/site";
import type { Dictionary } from "../dictionary";
import { about } from "./about";
import { siteTexts } from "./site";

export const pages = {
  home: {
    title: `Home care in ${site.region}`,
    description: `${siteTexts.tagline} in ${siteTexts.serviceArea}: basic care, medical care, household help and companionship at home. Free first consultation.`,
    availability: "Availability",
    officeHours: "Office hours",
    allServices: "All services at a glance",
    areaLink: "See our service area",
    teamLink: "Meet our team",
    careerEyebrow: "Careers",
    careerLink: "See open positions",
  },
  services: {
    title: "Services",
    description: `Basic care, medical care, household help, companionship, respite care and care advice in ${siteTexts.serviceArea}.`,
    eyebrow: "{count} services, one team",
    lead: "We care for you, look after you and support you at home. Here you can see what we take on, who pays for it and how to apply.",
    listLabel: "Our services",
    payersHeading: "Who pays for what?",
    payersIntro:
      "Most services are paid for by the long-term care insurance ({de:Pflegekasse}) or the health insurance ({de:Krankenkasse}). We discuss the current amounts for your care level with you in person.",
    careGradeHeading: "No care level yet?",
    careGradeIntro:
      "For most services of the long-term care insurance you need a care level ({de:Pflegegrad}). This is how you get one. We are happy to help you with the application.",
    promptTitle: "We advise you on which services are right for you",
    promptText: "Give us a call. Together we work out what support you need and who pays for it.",
  },
  service: {
    description: `{summary} Home care in ${siteTexts.serviceArea}.`,
    position: "Service {position} of {count}",
    factsLabel: "At a glance",
    sections: {
      audience: "Who this service is for",
      scope: "What we take on",
      costs: "Who pays",
      application: "How to apply",
    },
    promptTitle: "Talk to us about {name}",
    promptText: "Give us a call. Together we work out which support is right and who pays for it.",
    more: "More services",
  },
  area: {
    title: "Service area",
    description: `Home care from ${site.legalName} in {places} and the surrounding area.`,
    eyebrow: "Do we come to you?",
    lead: "We care for people at home in Gronau and {epe} and in the surrounding towns.",
    placesHeading: "Where we are there for you",
    note: "We also care for people in other places nearby. Call us and we will tell you whether we can come to you: {phone}",
    promptTitle: "Talk to us about your care",
    promptText: "Give us a call. Together we work out what support you need and when we can come.",
  },
  about: {
    title: "About us",
    description: `${site.legalName}: home care service from Gronau for Gronau, Epe and the surrounding area.`,
    eyebrow: `${about.start} in Gronau`,
    motto: `“${about.motto}”`,
    mottoCaption: `Motto of ${site.legalName}`,
    whoHeading: "Who we are",
    promisesHeading: "What you can rely on",
    teamHeading: "Our team",
    promptTitle: "Get to know us",
    promptText: "Give us a call. We take time for your questions and work out together what support you need.",
  },
  careers: {
    title: "Careers",
    description:
      "Jobs at Aram Pflege GmbH in Gronau: registered nurse, care assistant, household helper and companion.",
    photoAlt: "Handshake at a desk at the end of a job interview",
    openingsHeading: "Open positions",
    initiative: "Apply speculatively",
    noOpenings: "You can also apply to us at any time without a specific job advert.",
    howHeading: "How to apply",
    howText:
      "You can fill in the short application on your smartphone in a few minutes. You do not need a cover letter. A CV helps us, but it is not required.",
    byEmail: "You can also send your application by email: {email}",
    promptTitle: "Talk to us first",
    promptText: "Do you have questions about a job or about working with us? Give us a call.",
  },
  apply: {
    title: "Short application",
    description: `Short application at ${site.legalName} in ${site.region}: a few minutes on your smartphone, no cover letter. A CV helps, but it is not required.`,
    careers: "Careers",
    lead: "You do not need a cover letter. The form only takes a few minutes.",
    talk: "Would you rather talk in person? {call}",
  },
  job: {
    description: "{title}: {scope} in {location}. Short application without a cover letter.",
  },
  contact: {
    title: "Contact",
    description: `Phone, email and address of ${site.legalName} in ${site.region}, office hours ${siteTexts.officeHours}. Write to us or arrange a free first consultation.`,
    eyebrow: "Contact",
    heading: "Talk to us",
    lead: "Call or write to us. Together we work out what support you need.",
    detailsHeading: "Phone, email and address",
    formHeading: "Write to us",
    formIntro: `Tell us briefly what it is about. We will get back to you ${siteTexts.replyBy}.`,
  },
} satisfies Dictionary["pages"];
