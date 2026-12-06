// Translation of app/i18n/de/services.ts. The German source is a draft that still needs
// professional review; so is this translation (docs/OFFENE-PUNKTE.md). No amounts.
// German terms that relatives meet in letters from their insurance stay visible in brackets.

import type { Payer, Service } from "../../content/services";

export const services: Service[] = [
  {
    slug: "grundpflege",
    name: "Temel bakım ({de:Grundpflege})",
    summary: "Günlük kişisel bakımda, yemekte ve hareket etmede yardım; sakin ve sizin temponuzda.",
    photoAlt: "Bir kadın ve bir erkek bakım personeli, yaşlı bir adamın yataktan kalkmasına yardım ediyor",
    facts: [
      { label: "Kim öder", value: "Bakım sigortası ({de:Pflegekasse})" },
      { label: "Şart", value: "Bakım derecesi ({de:Pflegegrad})" },
      { label: "Yasal dayanak", value: "§ 36 SGB XI" },
    ],
    draft: true,
    audience:
      "Artık kendi başına yıkanamayan, giyinemeyen veya hareket edemeyen kişiler ve bu bakımı tek başına üstlenemeyen yakınlar için.",
    scope: [
      "Yıkanma, duş ve banyo",
      "Giyinme ve soyunma",
      "Ağız ve diş bakımı, tıraş, saç bakımı",
      "Kalkmaya ve yatmaya yardım",
      "Yatak yarası oluşmaması için pozisyon değiştirme ve hareket",
      "Yemek yeme ve içmeye yardım",
      "Tuvalete gitmeye yardım ve idrar kaçırmada bakım",
      "Cilt bakımı ve önleme, örneğin düşmeye veya yatak yarasına karşı",
    ],
    costs: {
      text: [
        "Bakım derecesi 2’den itibaren bakım sigortası ({de:Pflegekasse}) temel bakımı ayni bakım hizmeti ({de:Pflegesachleistung}) olarak, bakım derecesine ({de:Pflegegrad}) göre belirlenen aylık bir tutara kadar öder. Bu tutarı doğrudan sigortayla hesaplaşırız.",
        "Bakım derecesi 1 ile bunun için rahatlatma tutarını ({de:Entlastungsbetrag}) kullanabilirsiniz.",
        "Ayni bakım hizmetini bakım parası ({de:Pflegegeld}) ile birleştirebilirsiniz. Sigortanın tutarını aşan kısmı kendiniz ödersiniz. Önceden sizin için bir maliyet tablosu hazırlarız.",
      ],
      source: "§§ 36, 38 ve 45b SGB XI",
      checkedOn: null,
    },
    application: [
      "Bakım sigortanızdan bir bakım derecesi talep edersiniz. Bir telefon yeterlidir.",
      "Tıbbi Hizmet ({de:Medizinischer Dienst}) sizi evinizde ziyaret eder ve ne kadar yardıma ihtiyacınız olduğunu değerlendirir.",
      "Sigortanın kararıyla hangi ziyaretlere ihtiyacınız olduğunu konuşur ve bir bakım sözleşmesi yaparız.",
    ],
  },
  {
    slug: "behandlungspflege",
    name: "Tıbbi bakım ({de:Behandlungspflege})",
    summary: "Doktorunuzun yazdığı bakım, örneğin pansuman değiştirme, enjeksiyon veya ilaçlar.",
    photoAlt: "Bir bakım personeli, oturma odasındaki kanepede yaşlı bir kadının tansiyonunu ölçüyor",
    facts: [
      { label: "Kim öder", value: "Sağlık sigortası ({de:Krankenkasse})" },
      { label: "Şart", value: "Doktor reçetesi" },
      { label: "Yasal dayanak", value: "§ 37 SGB V" },
    ],
    draft: true,
    audience:
      "Doktorun evde bakım yazdığı kişiler için, örneğin hastanede kaldıktan sonra. Bunun için bakım derecesine ({de:Pflegegrad}) ihtiyacınız yoktur.",
    scope: [
      "Yara bakımı ve pansuman değiştirme, kronik yaralarda da",
      "İlaçları hazırlama ve verme",
      "Enjeksiyonlar, örneğin insülin veya heparin",
      "Kompresyon çoraplarını giydirme ve çıkarma, kompresyon bandajı yapma",
      "Kan şekeri, tansiyon ve nabız ölçme",
      "Kateter ve stoma bakımı",
      "Mide sondasıyla (PEG) beslenme",
      "İnhalasyon ve oksijen verme",
    ],
    costs: {
      text: [
        "Sağlık sigortanız ({de:Krankenkasse}) tıbbi bakımı, doktor yazdığında ve sigorta onayladığında evde hastalık bakımı ({de:häusliche Krankenpflege}) olarak öder. Bu, bakım derecesinden bağımsızdır.",
        "Yetişkinler genellikle yasal bir katılım payı ({de:Zuzahlung}) öder. Bundan muaf olan ek bir şey ödemez. Özel sigortalılar için poliçelerinin koşulları geçerlidir.",
      ],
      source: "§§ 37 ve 61 SGB V",
      checkedOn: null,
    },
    application: [
      "Doktorunuz evde hastalık bakımı için bir reçete yazar.",
      "Reçeteyi bize verirsiniz. Biz de sağlık sigortanıza iletiriz.",
      "Bakıma başlarız. Sigorta ödemeyi doğrudan bize yapar.",
    ],
  },
  {
    slug: "hauswirtschaft",
    name: "Ev işlerinde yardım ({de:Hauswirtschaftliche Versorgung})",
    summary: "Alışveriş, temizlik veya çamaşır fazla geldiğinde ev işlerinde destek.",
    photoAlt: "Önlüklü yaşlı ve genç bir kadın mutfakta birlikte balkabağı hazırlıyor",
    facts: [
      { label: "Kim öder", value: "Bakım sigortası ({de:Pflegekasse})" },
      { label: "Şart", value: "Bakım derecesi ({de:Pflegegrad})" },
      { label: "Yasal dayanak", value: "§§ 36, 45b SGB XI" },
    ],
    draft: true,
    audience:
      "Ev işleri zorlaşan, bakım derecesi olan kişiler ve her şeyi bunun yanında yapamayan yakınlar için.",
    scope: [
      "Alışveriş ve dışarıdaki küçük işler",
      "Evi temizlemek, banyoyu ve tuvaleti temiz tutmak",
      "Yemek hazırlamak, bulaşık yıkamak",
      "Çamaşır yıkamak, ütülemek ve yerleştirmek",
      "Yatak çarşaflarını değiştirmek",
      "Çöpü çıkarmak",
      "Çiçekleri sulamak",
    ],
    costs: {
      text: [
        "Bakım derecesi 2’den itibaren ev işlerinde yardım, bakım sigortasının ayni bakım hizmetine ({de:Pflegesachleistung}) dahildir.",
        "Her bakım derecesinde, derece 1’de de, bunun için rahatlatma tutarını ({de:Entlastungsbetrag}) kullanabilirsiniz. İkisi birleştirilebilir.",
      ],
      source: "§§ 36 ve 45b SGB XI",
      checkedOn: null,
    },
    application: [
      "Bir bakım derecesine ihtiyacınız var. Henüz yoksa bakım sigortanızdan talep edin.",
      "Ev işlerinde hangi yardıma ve ne sıklıkla ihtiyacınız olduğunu sizinle konuşuruz.",
      "[[INHALT FEHLT: Rechnet Aram den Entlastungsbetrag direkt mit der Pflegekasse ab?]]",
    ],
  },
  {
    slug: "betreuung-und-entlastung",
    name: "Refakat ve destek ({de:Betreuung und Entlastung})",
    summary: "Sohbet, yürüyüş ve arkadaşlık için zaman; böylece günün bir düzeni olur ve yakınlar biraz nefes alır.",
    photoAlt: "Yaşlı bir adam ve genç bir kadın kanepede kâğıt oynuyor",
    facts: [
      { label: "Kim öder", value: "Bakım sigortası ({de:Pflegekasse})" },
      { label: "Şart", value: "Bakım derecesi ({de:Pflegegrad})" },
      { label: "Yasal dayanak", value: "§ 45b SGB XI" },
    ],
    draft: true,
    audience:
      "Bakım derecesi olan, sık sık yalnız kalan, demansla yaşayan veya günlük hayatta arkadaşlığa ihtiyaç duyan kişiler için. Ve düzenli olarak kendilerine zaman ayırması gereken yakınlar için.",
    scope: [
      "Sohbet, kitap okuma, birlikte oyun ve müzik",
      "Yürüyüşler ve kısa geziler",
      "Doktora, resmi dairelere ve alışverişe eşlik",
      "Hafıza egzersizleri",
      "Demanslı kişilere refakat",
      "Düzenli bir gün planına destek",
      "Bakım veren yakınların izinli olduğu saatler",
    ],
    costs: {
      text: [
        "Her bakım derecesinde bakım sigortasının rahatlatma tutarını ({de:Entlastungsbetrag}) refakat için kullanabilirsiniz. Bu tutar, günlük hayatta size destek olmak içindir. Bir yıl içinde kullanmadığınızı bir sonraki yılın 30 Haziran’ına kadar kullanabilirsiniz.",
        "Bakım derecesi 2’den itibaren refakat, ayni bakım hizmetinin ({de:Pflegesachleistung}) bir parçası da olabilir.",
      ],
      source: "§§ 36, 45a ve 45b SGB XI",
      checkedOn: null,
    },
    application: [
      "Bir bakım derecesine ihtiyacınız var. Henüz yoksa bakım sigortanızdan talep edin.",
      "Sizi tanır ve ne zaman, ne sıklıkla geleceğimizi kararlaştırırız.",
      "[[INHALT FEHLT: Rechnet Aram den Entlastungsbetrag direkt mit der Pflegekasse ab?]]",
    ],
  },
  {
    slug: "verhinderungspflege",
    name: "Vekâleten bakım ({de:Verhinderungspflege})",
    summary: "Yakınlar tatildeyken, hastayken veya dinlenmeye ihtiyaç duyduğunda bakımı biz üstleniriz.",
    photoAlt: "Yaşlı bir adam el sallıyor; arkasında duran bakım personeli elini omzuna koymuş",
    facts: [
      { label: "Kim öder", value: "Bakım sigortası ({de:Pflegekasse})" },
      { label: "Şart", value: "Bakım derecesi 2 ile 5 arası ({de:Pflegegrad})" },
      { label: "Yasal dayanak", value: "§ 39 SGB XI" },
    ],
    draft: true,
    audience:
      "Evde yakınları veya başka kişiler tarafından bakılan, bakım derecesi 2 veya üzeri olan kişiler için; bakım veren kişi geçici olarak bakım veremediğinde.",
    scope: [
      "Yakınlarınızın normalde verdiği bakımı biz üstleniriz.",
      "Birkaç saat, birkaç gün veya birkaç hafta için",
      "Planlı, örneğin tatil için, veya kısa sürede, örneğin hastalıkta",
      "[[INHALT FEHLT: Ab wie vielen Stunden und zu welchen Zeiten ist Verhinderungspflege bei Aram möglich?]]",
    ],
    costs: {
      text: [
        "Bakım sigortası ({de:Pflegekasse}) vekâleten bakımı bakım derecesi 2’den itibaren, takvim yılı başına en fazla sekiz hafta öder. Temmuz 2025’ten beri vekâleten bakım ve kısa süreli bakım ({de:Kurzzeitpflege}) için ortak bir yıllık tutar vardır. Öncesinde belirli bir süre evde bakım yapılmış olması artık gerekmez.",
        "Vekâleten bakım süresince sigorta bakım parasının ({de:Pflegegeld}) yarısını ödemeye devam eder.",
      ],
      source: "§§ 39 ve 42a SGB XI",
      checkedOn: null,
    },
    application: [
      "Vekâleten bakımı bakım sigortanızdan talep edersiniz. Bu kısa sürede de mümkündür.",
      "Hangi gün ve saatlerde geleceğimizi sizinle konuşuruz.",
      "Ziyaretlerden sonra sizden bir fatura alırsınız ve bunu sigortaya sunarsınız. [[INHALT FEHLT: Oder rechnet Aram direkt mit der Pflegekasse ab?]]",
    ],
  },
  {
    slug: "pflegeberatung",
    name: "Bakım danışmanlığı ({de:Pflegeberatung})",
    summary: "Bakıma ihtiyacı olan kişilere ve yakınlarına evde danışmanlık veririz, bakım derecesi ve başvurularda yardım ederiz ve bakım parası için zorunlu danışmanlık ziyaretini yaparız.",
    photoAlt: "Bir danışman, yemek masasında yaşlı bir çiftle belgeleri gözden geçiriyor",
    heroAnimation: { src: "/animations/beratung.json", width: 500, height: 500 },
    facts: [
      { label: "Kim öder", value: "Bakım sigortası ({de:Pflegekasse}), danışmanlık ziyareti için" },
      { label: "Şart", value: "Bakıma ihtiyacı olan herkes için" },
      { label: "Yasal dayanak", value: "§ 37 fıkra 3 SGB XI" },
    ],
    draft: true,
    audience:
      "Bakım derecesi ({de:Pflegegrad}) için başvurmak isteyen veya zaten bir bakım derecesi olan kişiler ve yakınları için. Bakım parası ({de:Pflegegeld}) alan kişinin düzenli olarak bir danışmanlık ziyaretini ({de:Beratungsbesuch}) belgelemesi gerekir. Bu ziyareti biz yaparız.",
    scope: [
      "§ 37 fıkra 3 SGB XI’e göre danışmanlık ziyareti, bakım parası alanlar için zorunlu danışmanlık",
      "Bakıma ihtiyacı olan kişilere ve yakınlarına danışmanlık",
      "Bakım derecesi başvurusunda yardım",
      "Tıbbi Hizmet’in ({de:Medizinischer Dienst}) değerlendirmesine hazırlık",
      "İtirazda ({de:Widerspruch}) destek",
      "Hak ettiğiniz hizmetlere genel bakış",
      "Yardımcı araçlar ({de:Hilfsmittel}) için başvurularda yardım",
      "Sosyal hizmetler ve danışma merkezleriyle iletişim",
    ],
    costs: {
      text: [
        "Bakım sigortası ({de:Pflegekasse}) bakım parası alanlar için danışmanlık ziyaretini öder. Ne sıklıkla gerektiği bakım derecesine bağlıdır. Belgelenmezse sigorta bakım parasını azaltabilir.",
        "[[INHALT FEHLT: Ist die übrige Beratung, zum Beispiel beim Antrag auf einen Pflegegrad, bei Aram kostenlos?]]",
      ],
      source: "§ 37 fıkra 3 SGB XI",
      checkedOn: null,
    },
    application: [
      "Bizi arayın veya bize yazın. Evinizde bir randevu kararlaştırırız.",
      "Danışmanlık ziyareti için bakım sigortanızın adına ve sigorta numaranıza ihtiyacımız var.",
      "Danışmanlık ziyaretinden sonra onayı sigortanıza göndeririz.",
    ],
  },
];

export const payers: Payer[] = [
  {
    name: "Bakım sigortası ({de:Pflegekasse})",
    basis: "SGB XI",
    text: "Bakım derecesi 2’den ({de:Pflegegrad}) itibaren temel bakımı, ev işlerinde yardımı ve refakati, bakım derecesine göre belirlenen aylık bir tutara kadar öder; ayrıca vekâleten bakımı ve bakım parası için danışmanlık ziyaretini.",
  },
  {
    name: "Sağlık sigortası ({de:Krankenkasse})",
    basis: "SGB V",
    text: "Doktorunuz yazdığında tıbbi bakımı öder. Bunun için bakım derecesine ihtiyacınız yoktur. Genellikle yasal bir katılım payı vardır.",
  },
  {
    name: "Rahatlatma tutarı ({de:Entlastungsbetrag})",
    basis: "§ 45b SGB XI",
    text: "Bakım derecesi olan herkes için, derece 1 dahil. Refakat ve ev işlerinde yardım için kullanabilirsiniz.",
  },
  {
    name: "Kendiniz ödersiniz",
    basis: "Özel",
    text: "Bakım derecesi olmadan alınan yardım veya sigorta tutarını aşan kısım için. Paranız yetmezse sosyal yardım dairesi ({de:Sozialamt}) bakım yardımı ({de:Hilfe zur Pflege}) ödeyebilir.",
  },
];

export const careGradeSteps = [
  {
    title: "Başvuru",
    text: "Bakım sigortanızı ({de:Pflegekasse}) arayın. Bakım sigortası sağlık sigortanızın bünyesindedir. Hizmetler başvurduğunuz aydan itibaren geçerlidir.",
  },
  {
    title: "Değerlendirme",
    text: "Tıbbi Hizmet ({de:Medizinischer Dienst}) sizi evinizde ziyaret eder ve günlük hayatta ne kadar bağımsız olduğunuzu değerlendirir. Özel sigortalılarda Medicproof gelir.",
  },
  {
    title: "Karar",
    text: "Sigorta bakım derecenizi ({de:Pflegegrad}) size yazılı olarak bildirir. Katılmıyorsanız itiraz ({de:Widerspruch}) edebilirsiniz.",
  },
  {
    title: "Bakımı başlatma",
    text: "Size uygun hizmetleri konuşur ve bir bakım sözleşmesi yaparız. Tıbbi bakım bakım derecesi olmadan da mümkündür.",
  },
];
