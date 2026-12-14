import { site } from "../../content/site";
import type { Dictionary } from "../dictionary";
import { about } from "./about";
import { siteTexts } from "./site";

export const pages = {
  home: {
    title: `${site.region}’da evde bakım`,
    description: `${siteTexts.serviceArea} için evde bakım: temel bakım, tıbbi bakım, ev işlerinde yardım ve refakat. Danışma görüşmesi için randevu alın.`,
    availability: "Ulaşılabilirlik",
    officeHours: "Çalışma saatleri",
    allServices: "Tüm hizmetlere genel bakış",
    areaLink: "Hizmet bölgesine bakın",
    teamLink: "Ekibimizi tanıyın",
    careerEyebrow: "Kariyer",
    careerLink: "İş ilanlarına bakın",
  },
  services: {
    title: "Hizmetler",
    description: `${siteTexts.serviceArea} bölgesinde temel bakım, tıbbi bakım, ev işlerinde yardım, refakat, vekâleten bakım ve bakım danışmanlığı.`,
    eyebrow: "{count} hizmet, tek ekip",
    lead: "Size evinizde bakım veriyor, yardım ediyor ve refakat ediyoruz. Burada ne yaptığımızı, masrafları kimin ödediğini ve hizmeti nasıl talep edeceğinizi görürsünüz.",
    listLabel: "Hizmetlerimiz",
    payersHeading: "Kim neyi öder?",
    payersIntro:
      "Hizmetlerin çoğunu bakım sigortası ({de:Pflegekasse}) veya sağlık sigortası ({de:Krankenkasse}) öder. Bakım derecenize göre güncel tutarları sizinle yüz yüze konuşuruz.",
    careGradeHeading: "Henüz bakım dereceniz yok mu?",
    careGradeIntro:
      "Bakım sigortasının hizmetlerinin çoğu için bir bakım derecesine ({de:Pflegegrad}) ihtiyacınız var. Bu şekilde alırsınız. Başvuruda size memnuniyetle yardım ederiz.",
    promptTitle: "Size uygun hizmetler konusunda danışmanlık veririz",
    promptText: "Bizi arayın. Hangi desteğe ihtiyacınız olduğunu ve bunu kimin ödediğini birlikte konuşalım.",
  },
  service: {
    description: `{summary} ${siteTexts.serviceArea} bölgesinde evde bakım.`,
    position: "Hizmet {position}/{count}",
    factsLabel: "Kısaca",
    sections: {
      audience: "Bu hizmet kimin için",
      scope: "Neler yapıyoruz",
      costs: "Kim öder",
      application: "Nasıl talep edilir",
    },
    promptTitle: "{name} hakkında bizimle konuşun",
    promptText: "Bizi arayın. Hangi desteğin uygun olduğunu ve bunu kimin ödediğini birlikte konuşalım.",
    more: "Diğer hizmetler",
  },
  area: {
    title: "Hizmet bölgesi",
    description: `${site.legalName} evde bakım hizmeti: {places} ve çevresi.`,
    eyebrow: "Size de geliyor muyuz?",
    lead: "Gronau ve {epe} ile çevresindeki yerleşim yerlerinde insanlara evlerinde bakım veriyoruz.",
    placesHeading: "Burada sizin için varız",
    note: "Yakındaki başka yerlerde de bakım veriyoruz. Bizi arayın, size gelip gelemeyeceğimizi söyleyelim: {phone}",
    promptTitle: "Bakımınız hakkında bizimle konuşun",
    promptText: "Bizi arayın. Hangi desteğe ihtiyacınız olduğunu ve ne zaman gelebileceğimizi birlikte konuşalım.",
  },
  about: {
    title: "Hakkımızda",
    description: `${site.legalName}: Gronau, Epe ve çevresi için Gronau’dan evde bakım.`,
    eyebrow: `${about.start} Gronau’da`,
    motto: `“${about.motto}”`,
    mottoCaption: `${site.legalName} sloganı`,
    whoHeading: "Biz kimiz",
    promisesHeading: "Neye güvenebilirsiniz",
    teamHeading: "Ekibimiz",
    promptTitle: "Bizi tanıyın",
    promptText: "Bizi arayın. Sorularınıza zaman ayırır ve hangi desteğe ihtiyacınız olduğunu birlikte konuşuruz.",
  },
  careers: {
    title: "Kariyer",
    description:
      "Gronau’daki Aram Pflege GmbH’de iş ilanları: bakım uzmanı, bakım yardımcısı, ev işleri ve refakat elemanı.",
    photoAlt: "Bir iş görüşmesinden sonra masada tokalaşma",
    openingsHeading: "Açık pozisyonlar",
    initiative: "Açık başvuru",
    noOpenings: "Belirli bir ilan olmadan da her zaman bize başvurabilirsin.",
    howHeading: "Nasıl başvurursun",
    howText:
      "Kısa başvuruyu telefonunda birkaç dakikada doldurursun. Ön yazı gerekmez. Özgeçmiş işimize yarar ama zorunlu değildir.",
    byEmail: "Başvurunu e-postayla da gönderebilirsin: {email}",
    promptTitle: "Önce bir konuşalım",
    promptText: "Bir ilan veya bizde çalışmak hakkında soruların mı var? Bizi ara.",
  },
  apply: {
    title: "Kısa başvuru",
    description: `${site.region}’daki ${site.legalName}’ye kısa başvuru: telefonunda birkaç dakika, ön yazı yok. Özgeçmiş yardımcı olur ama zorunlu değildir.`,
    careers: "Kariyer",
    lead: "Ön yazı gerekmez. Form yalnızca birkaç dakikanı alır.",
    talk: "Yüz yüze konuşmayı mı tercih edersin? {call}",
  },
  job: {
    description: "{title}: {scope}, {location}. Ön yazısız kısa başvuru.",
  },
  contact: {
    title: "İletişim",
    description: `${site.region}’daki ${site.legalName} telefon, e-posta ve adres; çalışma saatleri ${siteTexts.officeHours}. Bize yazın veya danışma görüşmesi için randevu alın.`,
    eyebrow: "İletişim",
    heading: "Bizimle konuşun",
    lead: "Bizi arayın veya bize yazın. Hangi desteğe ihtiyacınız olduğunu birlikte konuşalım.",
    detailsHeading: "Telefon, e-posta ve adres",
    formHeading: "Bize yazın",
    formIntro: `Konuyu kısaca yazın. Size ${siteTexts.replyBy} dönüş yapıyoruz.`,
  },
} satisfies Dictionary["pages"];
