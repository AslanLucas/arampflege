import { site } from "../../content/site";
import type { Dictionary } from "../dictionary";
import { siteTexts } from "./site";

export const about = {
  motto: "Gönülden gelen bakım.",
  lead: `${site.legalName}, Gronau merkezli bir evde bakım hizmetidir. Ocak 2027’den itibaren Gronau, Epe ve çevresinde insanlara kendi evlerinde bakım veriyoruz.`,
  text: "Hastalarımızın kendilerini emin ellerde hissetmeleri bizim için önemlidir. Bölgeyi tanıyoruz, bize doğrudan ulaşabilirsiniz ve yakınların sorularını da bakıma ihtiyacı olan kişilerin soruları kadar ciddiye alıyoruz.",
  promises: [
    { title: "Tanıdık yüzler", text: "Size tanıdığınız kişiler bakım verir." },
    { title: "Güvenilir saatler", text: "Sizinle kararlaştırdığımız saatlerde geliriz." },
    { title: "Zaman ayıran bir ekip", text: "Hem bakım için hem de sorularınız için." },
    {
      title: "Doğrudan ulaşılabilir",
      text: `Ofiste ve telefonla, ${siteTexts.officeHours}.`,
    },
  ],
  team: "Ekibimiz deneyimli, diplomalı bakım uzmanlarından oluşur. Nitelikli bir bakım hizmetleri müdürü ({de:Pflegedienstleitung}) bakımın kalitesini ve güvenliğini sağlar.",
  teamPhoto: "Team der Aram Pflege GmbH vor dem Büro, Querformat 3 : 2",
  start: "Ocak 2027’den itibaren",
} satisfies Dictionary["about"];
