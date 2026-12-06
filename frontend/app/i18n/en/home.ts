import { site } from "../../content/site";
import type { Dictionary } from "../dictionary";

type Home = Dictionary["home"];

export const hero = {
  eyebrow: `Home care in ${site.region}`,
  title: `We care for people at home in ${site.region} and the surrounding communities.`,
  lead: "Give us a call. Together we work out what support you need and what the long-term care insurance ({de:Pflegekasse}) pays for.",
} satisfies Home["hero"];

export const careProcess = {
  title: "What happens after you call?",
  steps: [
    {
      title: "You call or write to us",
      text: "We talk briefly about who needs support and with what.",
    },
    {
      title: "We visit you at home",
      text: "In a conversation at your home we clarify which help is right and what the long-term care insurance pays for.",
    },
    {
      title: "We put everything in writing",
      text: "You receive an agreement listing the services, the times and the costs.",
    },
    {
      title: "Care begins",
      text: "Our carers come to you at the agreed times.",
    },
  ],
} satisfies Home["careProcess"];

export const teamTeaser = {
  eyebrow: "About us",
  title: "Who will care for you",
  photo: "Pflegedienstleitung im Büro, Querformat 5 : 4",
  text: "Our team consists of experienced, fully qualified nurses. A qualified nursing service manager ensures quality and safety in our care.",
  detail: "The same familiar faces, reliable visiting times and a team that takes its time.",
} satisfies Home["teamTeaser"];

export const areaTeaser = {
  eyebrow: "Service area",
  title: "Do we come to you?",
  text: `We care for people in ${site.region} and the surrounding communities.`,
  note: "If your town is not listed, call us anyway. We will tell you whether we can care for you.",
} satisfies Home["areaTeaser"];

export const servicesTeaser = {
  title: "How we can help",
  intro: "Choose a service to find out who it is for and who pays for it.",
} satisfies Home["servicesTeaser"];

export const careerTeaser = {
  title: `Working at ${site.legalName}`,
  text: "We are looking for registered nurses, full-time or part-time, and for care assistants, household helpers and companions, part-time or as a mini-job ({de:Minijob}).",
} satisfies Home["careerTeaser"];

export const contactTeaser = {
  eyebrow: "Contact",
  title: "Talk to us",
  text: "Call or write to us. Together we work out what support you need and what the long-term care insurance pays for.",
} satisfies Home["contactTeaser"];
