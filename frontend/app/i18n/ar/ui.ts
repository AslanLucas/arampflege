import type { Dictionary } from "../dictionary";

export const ui = {
  mapCredit: "بيانات الخريطة © {link}",
  mapCreditLink: "المساهمون في OpenStreetMap",
  skipLink: "الانتقال إلى المحتوى",
  header: {
    navigation: "القائمة الرئيسية",
    menu: "القائمة",
    /** Label of the language switcher, followed by the current language. */
    language: "اللغة",
  },
  footer: {
    contactHeading: "كيف تصلون إلينا",
    phone: "الهاتف",
    email: "البريد الإلكتروني",
    officeHours: "ساعات عمل المكتب",
    pagesHeading: "الصفحات",
    legalHeading: "معلومات قانونية",
    credit: "Designed by",
  },
  mobileContactBar: {
    label: "تواصل سريع",
    call: "اتصال",
    whatsapp: "واتساب",
  },
  breadcrumbs: {
    label: "أنتم هنا",
    start: "الرئيسية",
  },
  /** Above the German legal texts on other language versions (components/GermanOnly). */
  germanOnly: "هذه الصفحة متوفرة باللغة الألمانية فقط. والنسخة الألمانية هي الملزمة قانونيًا.",
  onThisPage: "في هذه الصفحة",
  heroVideo: {
    play: "تشغيل الفيديو",
    pause: "إيقاف الفيديو مؤقتًا",
  },
  contactPanel: {
    phone: "الهاتف",
    reachable: "متاحون: {hours}",
    email: "البريد الإلكتروني",
    replyBy: "سنرد عليكم {replyBy}.",
    whatsapp: "واتساب",
    /** Accessible name of the WhatsApp link: the number alone would not say where it leads. */
    whatsappLink: "رسالة واتساب إلى {number}",
    whatsappMissing: "[[INHALT FEHLT: WhatsApp-Business-Nummer]]",
    whatsappPrivacy: "معلومات حماية البيانات عند استخدام واتساب",
    address: "العنوان",
    mapAlt: "خريطة غروناو يظهر عليها مكتبنا في {street}",
    openInMaps: "فتح في Google Maps",
    officeHours: "ساعات عمل المكتب",
    area: "نحن في خدمتكم في {area}.",
    areaLink: "عرض منطقة الخدمة",
    spokenLanguages: "[[INHALT FEHLT: Sprachen, die das Team am Telefon spricht]]",
  },
  serviceCards: {
    more: "المزيد من المعلومات",
    toService: "إلى {name}",
  },
  costs: {
    source: "المصدر: {source}",
    checkedOn: "آخر تحديث: {date}",
  },
  serviceAreaMap: {
    office: "المكتب في غروناو",
    hint: "اختاروا مكانًا.",
    placesLabel: "الأماكن في منطقة خدمتنا",
    distancesLabel: "الأماكن والمسافات من مكتبنا",
    distance: "حوالي {km}\u00a0كم · حوالي {minutes}\u00a0دقيقة بالسيارة",
    instructions: "اختاروا مكانًا لرؤية الطريق التقريبي من مكتبنا في {street}.",
  },
  jobPosting: {
    careers: "الوظائف",
    scope: "نوع الدوام",
    location: "مكان العمل",
    apply: "التقدم لهذه الوظيفة",
    tasks: "مهامكم",
    requirements: "ما نتوقعه منكم",
    offer: "ما نقدمه لكم",
  },
  form: {
    required: "إلزامي",
    optional: "اختياري",
    error: "خطأ:",
    sending: "جارٍ الإرسال …",
    summaryTitle: "يرجى مراجعة بياناتكم",
    honeypot: "اتركوا هذا الحقل فارغًا",
    selectedFile: "الملف المختار: {name} ({size})",
    removeFile: "إزالة الملف",
  },
} satisfies Dictionary["ui"];
