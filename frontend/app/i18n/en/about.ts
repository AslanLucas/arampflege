import { site } from "../../content/site";
import type { Dictionary } from "../dictionary";
import { siteTexts } from "./site";

export const about = {
  motto: "Care that comes from the heart.",
  lead: `${site.legalName} is a home care service based in Gronau. From January 2027 we care for people in Gronau, Epe and the surrounding area in their own homes.`,
  text: "We want our patients to feel they are in good hands. We know the region, you can reach us in person, and we take the questions of relatives just as seriously as those of the people who need care.",
  promises: [
    { title: "The same familiar faces", text: "You are cared for by people you know." },
    { title: "Reliable visiting times", text: "We come at the times we agree with you." },
    { title: "A team that takes its time", text: "For your care and for your questions." },
    {
      title: "Reachable in person",
      text: `At the office and on the phone, ${siteTexts.officeHours}.`,
    },
  ],
  team: "Our team consists of experienced, fully qualified nurses. A qualified nursing service manager ({de:Pflegedienstleitung}) ensures quality and safety in our care.",
  teamPhoto: "Team der Aram Pflege GmbH vor dem Büro, Querformat 3 : 2",
  start: "From January 2027",
} satisfies Dictionary["about"];
