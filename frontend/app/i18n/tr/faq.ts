// Turkish draft of the questions in de/faq.ts (docs/glossar/tr.md).
import type { Dictionary } from "../dictionary";

export const faq = {
  title: "Sık sorulan sorular",
  intro: "Yakınların bize telefonda sık sorduğu soruların yanıtları.",
  sourceLabel: "Kaynak:",
  items: [
    {
      question: "Bakım derecesi 2 ile bakım ne kadar tutar?",
      answer: [
        "Bakım derecesi 2'den ({de:Pflegegrad 2}) itibaren bakım sigortası ({de:Pflegekasse}), bir bakım hizmeti için ayda 796 avroya kadar öder. Buna ayni bakım hizmeti ({de:Pflegesachleistung}) denir. Bu tutarı doğrudan bakım sigortasıyla hesaplaşırız.",
        "Bunun üzerindeki kısmı kendiniz ödersiniz. Bakım başlamadan önce sizden bir maliyet tahmini alırsınız. Doktorunuzun reçete ettiği tıbbi bakımı ayrıca sağlık sigortanız ({de:Krankenkasse}) öder.",
      ],
      source: "Almanya Federal Sağlık Bakanlığı (Bundesgesundheitsministerium), Ambulante Pflegesachleistungen, 14 Eylül 2026 itibarıyla",
    },
    {
      question: "Ne kadar çabuk başlayabilirsiniz?",
      answer: [
        "Bizi arayın veya bize yazın. Mesajlara en geç bir sonraki iş günü yanıt veririz.",
        "[[INHALT FEHLT: Wie schnell kann Aram nach dem Beratungsgespräch mit der Pflege beginnen?]]",
        "Bakım sigortasının ödemeleri, bakım derecesine başvurduğunuz aydan itibaren başlar.",
      ],
    },
    {
      question: "Bakım derecesine ihtiyacım var mı?",
      answer: [
        "Tıbbi bakım ({de:Behandlungspflege}) için hayır. Bunun için doktor reçetesi yeterlidir, sağlık sigortanız öder.",
        "Temel bakım, ev işlerinde yardım ve refakat için bakım sigortası bakım derecesi 2'den itibaren öder. Bakım derecesi 1 ile rahatlatma tutarını ({de:Entlastungsbetrag}) kullanabilirsiniz. Bakım derecesi olmadan yardımımızı kendiniz ödeyebilirsiniz.",
      ],
    },
    {
      question: "Bakım derecesine nasıl başvururum?",
      answer: [
        "Bakım sigortanızı arayın. Ona sağlık sigortanız üzerinden ulaşırsınız. Ardından Tıbbi Hizmet ({de:Medizinischer Dienst}) sizi evinizde ziyaret eder ve günlük yaşamda ne kadar bağımsız olduğunuzu değerlendirir.",
        "Başvuruda size yardım eder ve sizi ziyarete hazırlarız.",
      ],
    },
    {
      question: "Bakım parasını bir bakım hizmetiyle birleştirebilir miyim?",
      answer: [
        "Evet. Ayni bakım hizmetinin yalnızca bir kısmını hizmetimiz için kullanırsanız, bakım sigortası kalanını oranlı olarak bakım parası ({de:Pflegegeld}) şeklinde öder. Böylece yakınlarınız bakımın bir kısmını kendileri üstlenmeye devam edebilir.",
      ],
    },
    {
      question: "Pansuman, iğne veya ilaç vermeyi kim öder?",
      answer: [
        "Bu tıbbi bakımdır ({de:Behandlungspflege}). Doktorunuz reçete eder, sağlık sigortanız öder. Bunun için bakım derecesi gerekmez. Çoğu zaman yasal bir katılım payı ({de:Zuzahlung}) alınır.",
      ],
    },
    {
      question: "Ev işlerinde de yardım ediyor musunuz?",
      answer: [
        "Evet. Alışveriş yapar, evi temizler, yemek pişirir, çamaşır yıkar ve yatakları değiştiririz. Bunun için bir bakım derecesi gerekir.",
        "Bakım derecesi 2'den itibaren bakım sigortası bunu ayni bakım hizmeti olarak öder. Her bakım derecesinde ayrıca rahatlatma tutarını da bunun için kullanabilirsiniz.",
      ],
    },
    {
      question: "Yakınlar bakamadığında bakımı kim üstlenir?",
      answer: [
        "Buna vekâleten bakım ({de:Verhinderungspflege}) denir. Saatlik, günlük veya birkaç haftalık bakım yaparız, örneğin bir tatil sırasında veya hastalıkta.",
        "Bakım sigortası vekâleten bakımı bakım derecesi 2'den itibaren, takvim yılı başına sekiz haftaya kadar öder. Başvuruyu bakım sigortanıza yaparsınız, kısa sürede de mümkündür.",
      ],
    },
    {
      question: "Bakım parası alıyorum. Danışmanlık ziyareti nedir?",
      answer: [
        "Bakım parası alan herkes düzenli olarak bir danışmanlık ziyaretini ({de:Beratungsbesuch}) belgelemek zorundadır. Ne sıklıkla olacağı bakım derecesine bağlıdır. Belge olmadan bakım sigortası bakım parasını kısabilir.",
        "Bu ziyareti evinizde biz yaparız, bakım sigortası öder. Belgeyi bakım sigortanıza biz göndeririz.",
      ],
    },
  ],
} satisfies Dictionary["faq"];
