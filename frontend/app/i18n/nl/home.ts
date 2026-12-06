import { site } from "../../content/site";
import type { Dictionary } from "../dictionary";

type Home = Dictionary["home"];

export const hero = {
  eyebrow: `Thuiszorg in ${site.region}`,
  title: `Wij verzorgen mensen thuis in ${site.region} en de omliggende gemeenten.`,
  lead: "Bel ons. We bespreken samen welke ondersteuning u nodig hebt en wat de verzekering voor langdurige zorg ({de:Pflegekasse}) betaalt.",
} satisfies Home["hero"];

export const careProcess = {
  title: "Wat gebeurt er na uw telefoontje?",
  steps: [
    {
      title: "U belt of schrijft ons",
      text: "We bespreken kort wie ondersteuning nodig heeft en waarbij.",
    },
    {
      title: "We komen bij u thuis",
      text: "In een gesprek bij u thuis bespreken we welke hulp past en wat de verzekering voor langdurige zorg betaalt.",
    },
    {
      title: "We leggen alles schriftelijk vast",
      text: "U ontvangt een overeenkomst met de diensten, de tijden en de kosten.",
    },
    {
      title: "De zorg begint",
      text: "Onze zorgverleners komen op de afgesproken tijden bij u.",
    },
  ],
} satisfies Home["careProcess"];

export const teamTeaser = {
  eyebrow: "Over ons",
  title: "Wie u verzorgt",
  photo: "Pflegedienstleitung im Büro, Querformat 5 : 4",
  text: "Ons team bestaat uit ervaren, gediplomeerde verpleegkundigen. Een gekwalificeerde zorgmanager zorgt voor kwaliteit en veiligheid in de zorg.",
  detail: "Vaste vertrouwde gezichten, betrouwbare tijden en een team dat de tijd neemt.",
} satisfies Home["teamTeaser"];

export const areaTeaser = {
  eyebrow: "Werkgebied",
  title: "Komen we ook bij u?",
  text: `Wij verzorgen mensen in ${site.region} en de omliggende gemeenten.`,
  note: "Staat uw woonplaats er niet bij? Bel ons toch. We vertellen u of we u kunnen verzorgen.",
} satisfies Home["areaTeaser"];

export const servicesTeaser = {
  title: "Waarbij wij u ondersteunen",
  intro: "Kies een dienst om te lezen voor wie die bedoeld is en wie de kosten betaalt.",
} satisfies Home["servicesTeaser"];

export const careerTeaser = {
  title: `Werken bij ${site.legalName}`,
  text: "We zoeken verpleegkundigen, voltijds of deeltijds, en verzorgenden, huishoudelijke hulpen en begeleiders, deeltijds of als minijob ({de:Minijob}).",
} satisfies Home["careerTeaser"];

export const contactTeaser = {
  eyebrow: "Contact",
  title: "Praat met ons",
  text: "Bel of schrijf ons. We bespreken samen welke ondersteuning u nodig hebt en wat de verzekering voor langdurige zorg betaalt.",
} satisfies Home["contactTeaser"];
