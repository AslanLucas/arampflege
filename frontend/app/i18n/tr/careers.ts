import type { EmployerPromise, Qualification } from "../../content/careers";

// The career pages speak to applicants informally ("sen"), as the German "du" does (docs/CONTENT.md).

export const qualificationOptions: { value: Qualification; label: string }[] = [
  { value: "pflegefachkraft", label: "Bakım uzmanı, hemşire (Pflegefachkraft)" },
  { value: "pflegehilfskraft", label: "Bakım yardımcısı (Pflegehilfskraft, Pflegeassistenz)" },
  { value: "hauswirtschaft-betreuung", label: "Ev işleri veya refakat elemanı (Hauswirtschafts- oder Betreuungskraft)" },
  { value: "ausbildung", label: "Eğitimde" },
  { value: "andere", label: "Başka bir nitelik" },
];

export const careersIntro =
  "Gronau, Epe ve çevresinde insanlara evlerinde bakım veriyoruz. Şu anda ekibimizi kuruyoruz ve seni arıyoruz: bakım uzmanı, bakım yardımcısı, ev işleri veya refakat elemanı olarak. En başından aramıza katıl ve iyi bakımın bizde nasıl olacağını birlikte belirleyelim.";

export const employerPromises = {
  eyebrow: "Aram Pflege GmbH’de çalışmak",
  title: "Bizde seni neler bekliyor",
  intro:
    "Bakım bir gönül işidir. Her gün başkaları için orada olan kişi çok şey verir ve kendisi için de aynı şekilde orada olan bir ekibi hak eder. Bizde şunlara güvenebilirsin:",
  featured: {
    icon: "heart",
    title: "Bakım verdiğin insanlara zaman",
    text: "Ziyaretlerin, hastalarına yeterince zaman ayırabileceğin şekilde planlanır. Bir sohbet, bir gülümseme ve o anda kişi için önemli olan her şey için.",
  },
  items: [
    {
      icon: "clock",
      title: "Hayatına uyan çalışma planları",
      text: "İsteklerini dikkate alan güvenilir çalışma planları. Aileni, eğitimini ve hobilerini göz önünde bulundurarak planlıyoruz.",
    },
    {
      icon: "euro",
      title: "Toplu sözleşmeye dayalı maaş",
      text: "Toplu iş sözleşmesine ({de:Tarif}) dayanan cazip bir maaş ve ek ödemeler. Ayrıntıları seninle yüz yüze konuşuruz.",
    },
    {
      icon: "car",
      title: "Şirket aracı, telefon ve tablet",
      text: "Ziyaretlerine şirket aracıyla gidersin. Dijital bakım kayıtları için sana bir telefon ve bir tablet veririz.",
    },
    {
      icon: "training",
      title: "Seni ilerleten eğitimler",
      text: "Eğitimlerini biz karşılıyoruz, bakım hizmetleri müdürlüğü ({de:Pflegedienstleitung}) eğitimi de dahil. Bizimle birlikte gelişmeni isteriz.",
    },
    {
      icon: "team",
      title: "Ekipte kısa yollar",
      text: "Küçük, sıcak bir ekip: düz bir yapı, yönetime doğrudan ulaşım ve gerçek söz hakkı.",
    },
  ],
} satisfies { eyebrow: string; title: string; intro: string; featured: EmployerPromise; items: EmployerPromise[] };
