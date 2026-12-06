import { site } from "../../content/site";
import type { Dictionary } from "../dictionary";

type Home = Dictionary["home"];

export const hero = {
  eyebrow: `${site.region}’da evde bakım`,
  title: `${site.region} ve çevresindeki yerleşim yerlerinde insanlara evlerinde bakım veriyoruz.`,
  lead: "Bizi arayın. Hangi desteğe ihtiyacınız olduğunu ve bakım sigortasının ({de:Pflegekasse}) neleri ödediğini birlikte konuşalım.",
} satisfies Home["hero"];

export const careProcess = {
  title: "Aramanızdan sonra ne olur?",
  steps: [
    {
      title: "Bizi arar veya bize yazarsınız",
      text: "Kimin, hangi konuda desteğe ihtiyacı olduğunu kısaca konuşuruz.",
    },
    {
      title: "Sizi evinizde ziyaret ederiz",
      text: "Evinizde yaptığımız görüşmede hangi yardımın uygun olduğunu ve bakım sigortasının neleri ödediğini konuşuruz.",
    },
    {
      title: "Her şeyi yazılı olarak belirleriz",
      text: "Hizmetleri, saatleri ve maliyetleri içeren bir sözleşme alırsınız.",
    },
    {
      title: "Bakım başlar",
      text: "Bakım personelimiz kararlaştırılan saatlerde size gelir.",
    },
  ],
} satisfies Home["careProcess"];

export const teamTeaser = {
  eyebrow: "Hakkımızda",
  title: "Size kim bakım veriyor",
  photo: "Pflegedienstleitung im Büro, Querformat 5 : 4",
  text: "Ekibimiz deneyimli, diplomalı bakım uzmanlarından oluşur. Nitelikli bir bakım hizmetleri müdürü bakımın kalitesini ve güvenliğini sağlar.",
  detail: "Tanıdık yüzler, güvenilir saatler ve zaman ayıran bir ekip.",
} satisfies Home["teamTeaser"];

export const areaTeaser = {
  eyebrow: "Hizmet bölgesi",
  title: "Size de geliyor muyuz?",
  text: `${site.region} ve çevresindeki yerleşim yerlerinde bakım veriyoruz.`,
  note: "Yaşadığınız yer listede yok mu? Yine de bizi arayın. Size bakım verip veremeyeceğimizi söyleriz.",
} satisfies Home["areaTeaser"];

export const servicesTeaser = {
  title: "Size nasıl destek oluyoruz",
  intro: "Kimin için olduğunu ve masrafları kimin ödediğini okumak için bir hizmet seçin.",
} satisfies Home["servicesTeaser"];

export const careerTeaser = {
  title: `${site.legalName}’de çalışmak`,
  text: "Tam veya yarı zamanlı bakım uzmanları ile yarı zamanlı ya da mini iş ({de:Minijob}) olarak bakım yardımcıları, ev işleri ve refakat elemanları arıyoruz.",
} satisfies Home["careerTeaser"];

export const contactTeaser = {
  eyebrow: "İletişim",
  title: "Bizimle konuşun",
  text: "Bizi arayın veya bize yazın. Hangi desteğe ihtiyacınız olduğunu ve bakım sigortasının neleri ödediğini birlikte konuşalım.",
} satisfies Home["contactTeaser"];
