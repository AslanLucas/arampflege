import { site } from "../../content/site";
import type { Dictionary } from "../dictionary";
import { siteTexts } from "./site";

export const about = {
  motto: "Zorg die uit het hart komt.",
  lead: `${site.legalName} is een thuiszorgorganisatie uit Gronau. Vanaf januari 2027 verzorgen wij mensen in Gronau, Epe en omgeving in hun eigen huis.`,
  text: "Wij vinden het belangrijk dat onze cliënten zich in goede handen voelen. We kennen de regio, we zijn persoonlijk bereikbaar en we nemen de vragen van familieleden net zo serieus als die van de mensen die zorg nodig hebben.",
  promises: [
    { title: "Vaste vertrouwde gezichten", text: "U wordt verzorgd door mensen die u kent." },
    { title: "Betrouwbare tijden", text: "We komen op de tijden die we met u afspreken." },
    { title: "Een team dat de tijd neemt", text: "Voor de zorg en voor uw vragen." },
    {
      title: "Persoonlijk bereikbaar",
      text: `Op kantoor en telefonisch, ${siteTexts.officeHours}.`,
    },
  ],
  team: "Ons team bestaat uit ervaren, gediplomeerde verpleegkundigen. Een gekwalificeerde zorgmanager ({de:Pflegedienstleitung}) zorgt voor kwaliteit en veiligheid in de zorg.",
  teamPhoto: "Team der Aram Pflege GmbH vor dem Büro, Querformat 3 : 2",
  start: "Vanaf januari 2027",
} satisfies Dictionary["about"];
