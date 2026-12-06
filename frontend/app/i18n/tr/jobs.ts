import type { Job } from "../../content/jobs";

// Same positions and slugs as the German source; "(k/e/d)" (kadın/erkek/diğer) is the Turkish form of "(m/w/d)".

export const jobs: Job[] = [
  {
    slug: "pflegefachkraft",
    title: "Bakım uzmanı (k/e/d)",
    subtitle: "bakım hizmetleri müdür yardımcısı olarak da",
    intro:
      "Bakımı gönülden yapıyorsun ve “kalabalıktan biri” olmaktan fazlasını mı istiyorsun? Gronau’da yeni bir evde bakım hizmeti kuruyoruz. Bizde en başından fikrini söylersin ve istersen bakım hizmetleri müdür yardımcısı ({de:stellvertretende Pflegedienstleitung}) olarak sorumluluk alırsın.",
    scope: "Tam veya yarı zamanlı",
    location: "Gronau ve çevresi",
    tasks: [
      "Hastalarımızın evinde temel bakım ({de:Grundpflege})",
      "Doktor talimatıyla tıbbi bakım ({de:Behandlungspflege}), örneğin ilaç verme, enjeksiyon, yara bakımı ve kompresyon çorabı",
      "§ 37 fıkra 3 SGB XI’e göre danışmanlık ziyaretleri ({de:Beratungseinsätze})",
      "Bakıma ihtiyacı olan kişilere ve yakınlarına danışmanlık",
      "Bakım planlaması ve bakım kayıtları",
      "Müdür yardımcısı olarak: yönetime vekâlet etmek, çalışma planlarına ve kaliteye katkı",
    ],
    requirements: [
      "Bakım uzmanı ({de:Pflegefachfrau, Pflegefachmann}), sağlık ve hastalık bakımı uzmanı ({de:Gesundheits- und Krankenpfleger}) veya yaşlı bakımı uzmanı ({de:Altenpfleger}) olarak tamamlanmış eğitim",
      "B sınıfı ehliyet",
      "İnsanlara kendi evlerinde destek olmaktan keyif almak",
      "Müdür yardımcılığı için: mesleki deneyim, tercihen evde bakımda. Gerekli ek eğitimi bizde de yapabilirsin.",
    ],
    offer: [
      "Tam veya yarı zamanlı, hemen ya da kararlaştırılacak tarihte başlangıç",
      "Toplu sözleşmeye dayalı cazip maaş ve ek ödemeler",
      "Ziyaretlerin için şirket aracı",
      "Dijital bakım kayıtları için telefon ve tablet",
      "İsteklerini dikkate alan güvenilir çalışma planları",
      "Ücreti karşılanan eğitimler, bakım hizmetleri müdürlüğü eğitimi de dahil",
      "Kısa yolları ve gerçek söz hakkı olan küçük, sıcak bir ekip",
    ],
    draft: false,
  },
  {
    slug: "pflegehilfskraft",
    title: "Bakım yardımcısı (k/e/d)",
    intro:
      "Kocaman bir kalbin var ve elini taşın altına koymayı seviyor musun? O zaman bakım uzmanlarımıza destek ol ve hastalarımıza kendi evlerinde güven ve yakınlık ver.",
    scope: "Yarı zamanlı veya mini iş",
    location: "Gronau ve çevresi",
    tasks: [
      "Temel bakım ({de:Grundpflege}): kişisel bakımda, yemek ve içmekte ve hareket etmede yardım",
      "Hastalarımıza günlük yaşamlarında destek",
      "Değişiklikleri bakım uzmanlarına bildirmek",
    ],
    requirements: [
      "Bakım deneyimi, temel bakım kursu veya bakım asistanlığı ({de:Pflegeassistenz}) eğitimi",
      "İnsanları seven, farklı meslekten gelenler de başvurabilir",
      "B sınıfı ehliyet tercih sebebidir",
      "Güvenilirlik ve yaşlı insanlarla çalışmaktan keyif almak",
    ],
    offer: [
      "Yarı zamanlı veya mini iş",
      "Toplu sözleşmeye dayalı maaş ve ek ödemeler",
      "İyi bir alışma süreci ve ekipte sabit muhataplar",
      "İsteklerini dikkate alan güvenilir çalışma planları",
      "Ücreti karşılanan eğitimler",
      "Kısa yolları olan küçük, sıcak bir ekip",
    ],
    draft: false,
  },
  {
    slug: "hauswirtschaft-und-betreuung",
    title: "Ev işleri ve refakat elemanı (k/e/d)",
    intro:
      "Bazen bir günü güzelleştiren küçük şeylerdir: birlikte alışveriş, bir yürüyüş ya da güzel bir sohbet. İşte bunun için seni arıyoruz.",
    scope: "Yarı zamanlı veya mini iş",
    location: "Gronau ve çevresi",
    tasks: [
      "Ev işlerinde yardım: alışveriş, temizlik, çamaşır ve yemek",
      "Refakat: sohbetler, yürüyüşler ve randevulara eşlik",
      "Bakım veren yakınlara destek",
    ],
    requirements: [
      "Yaşlı insanlarla ilgilenmekten keyif almak ve ihtiyaçlarına duyarlılık",
      "Refakat için: tercihen § 53b SGB XI’e göre refakat elemanı ({de:Betreuungskraft}) niteliği veya bunu edinme isteği",
      "Ev işleri için özel bir eğitim gerekmez",
      "B sınıfı ehliyet tercih sebebidir",
    ],
    offer: [
      "Yarı zamanlı veya mini iş",
      "Toplu sözleşmeye dayalı adil maaş",
      "İyi bir alışma süreci",
      "Hayatına uyan çalışma saatleri",
      "Kısa yolları olan küçük, sıcak bir ekip",
    ],
    draft: false,
  },
];
