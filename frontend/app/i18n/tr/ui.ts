import type { Dictionary } from "../dictionary";

export const ui = {
  mapCredit: "Harita verileri © {link}",
  mapCreditLink: "OpenStreetMap katkıda bulunanları",
  skipLink: "İçeriğe geç",
  header: {
    navigation: "Ana menü",
    menu: "Menü",
    /** Label of the language switcher, followed by the current language. */
    language: "Dil",
  },
  footer: {
    contactHeading: "Bize nasıl ulaşırsınız",
    phone: "Telefon",
    email: "E-posta",
    officeHours: "Çalışma saatleri",
    pagesHeading: "Sayfalar",
    legalHeading: "Yasal bilgiler",
    credit: "Designed by",
  },
  mobileContactBar: {
    label: "Hızlı iletişim",
    call: "Arayın",
    whatsapp: "WhatsApp",
  },
  breadcrumbs: {
    label: "Buradasınız",
    start: "Ana sayfa",
  },
  /** Above the German legal texts on other language versions (components/GermanOnly). */
  germanOnly: "Bu sayfa yalnızca Almanca olarak mevcuttur. Hukuken bağlayıcı olan Almanca metindir.",
  onThisPage: "Bu sayfada",
  heroVideo: {
    play: "Videoyu oynat",
    pause: "Videoyu durdur",
  },
  contactPanel: {
    phone: "Telefon",
    reachable: "Ulaşılabilir: {hours}",
    email: "E-posta",
    replyBy: "Size {replyBy} dönüş yapıyoruz.",
    whatsapp: "WhatsApp",
    /** Accessible name of the WhatsApp link: the number alone would not say where it leads. */
    whatsappLink: "{number} numarasına WhatsApp mesajı",
    whatsappMissing: "[[INHALT FEHLT: WhatsApp-Business-Nummer]]",
    whatsappPrivacy: "WhatsApp ile ilgili veri koruma bilgileri",
    address: "Adres",
    mapAlt: "{street} adresindeki ofisimizi gösteren Gronau haritası",
    openInMaps: "Google Maps’te aç",
    officeHours: "Çalışma saatleri",
    area: "{area} bölgesinde sizin için buradayız.",
    areaLink: "Hizmet bölgesine bakın",
    spokenLanguages: "[[INHALT FEHLT: Sprachen, die das Team am Telefon spricht]]",
  },
  serviceCards: {
    more: "Daha fazla bilgi",
    toService: "{name} sayfasına git",
  },
  costs: {
    source: "Kaynak: {source}",
    checkedOn: "Güncelleme tarihi: {date}",
  },
  serviceAreaMap: {
    office: "Gronau’daki ofis",
    hint: "Bir yer seçin.",
    placesLabel: "Hizmet bölgemizdeki yerler",
    distancesLabel: "Ofisimize göre yerler ve mesafeler",
    distance: "yakl. {km}\u00a0km · arabayla yakl. {minutes}\u00a0dk.",
    instructions: "{street} adresindeki ofisimizden tahmini güzergâhı görmek için bir yer seçin.",
  },
  jobPosting: {
    careers: "Kariyer",
    scope: "Çalışma şekli",
    location: "Yer",
    apply: "Bu ilana başvur",
    tasks: "Görevlerin",
    requirements: "Senden beklediklerimiz",
    offer: "Sana sunduklarımız",
  },
  form: {
    required: "zorunlu",
    optional: "isteğe bağlı",
    error: "Hata:",
    sending: "Gönderiliyor …",
    summaryTitle: "Lütfen bilgilerinizi kontrol edin",
    honeypot: "Bu alanı boş bırakın",
    selectedFile: "Seçilen: {name} ({size})",
    removeFile: "Dosyayı kaldır",
  },
} satisfies Dictionary["ui"];
