import type { EmployerPromise, Qualification } from "../../content/careers";

// Arabic has no informal "du" for strangers that suits a job page; all pages use the
// gender-neutral plural ("أنتم"), see docs/glossar/ar.md.

export const qualificationOptions: { value: Qualification; label: string }[] = [
  { value: "pflegefachkraft", label: "ممرض أو ممرضة (Pflegefachkraft)" },
  { value: "pflegehilfskraft", label: "مساعد أو مساعدة تمريض (Pflegehilfskraft, Pflegeassistenz)" },
  { value: "hauswirtschaft-betreuung", label: "مساعدة منزلية أو مرافقة (Hauswirtschafts- oder Betreuungskraft)" },
  { value: "ausbildung", label: "في مرحلة التدريب المهني" },
  { value: "andere", label: "مؤهل آخر" },
];

export const careersIntro =
  "نقدم الرعاية للناس في بيوتهم في غروناو وإيبه والمناطق المحيطة. نحن الآن في مرحلة بناء فريقنا ونبحث عنكم: ممرضين وممرضات، ومساعدي تمريض، ومساعدين في الأعمال المنزلية ومرافقين. انضموا إلينا من البداية وشاركوا في تحديد شكل الرعاية الجيدة لدينا.";

export const employerPromises = {
  eyebrow: "العمل لدى Aram Pflege GmbH",
  title: "ما الذي ينتظركم لدينا",
  intro:
    "الرعاية عمل من القلب. من يقف كل يوم إلى جانب الآخرين يعطي الكثير، ويستحق فريقًا يقف إلى جانبه بالقدر نفسه. هذا ما يمكنكم الاعتماد عليه لدينا:",
  featured: {
    icon: "heart",
    title: "وقت للأشخاص الذين ترعونهم",
    text: "نخطط زياراتكم بحيث يكون لديكم وقت كافٍ لمن ترعونهم: لحديث، ولابتسامة، ولما يهم الشخص في تلك اللحظة.",
  },
  items: [
    {
      icon: "clock",
      title: "جداول عمل تناسب حياتكم",
      text: "جداول عمل يمكن الاعتماد عليها تراعي رغباتكم. نخطط مع مراعاة الأسرة والدراسة والهوايات.",
    },
    {
      icon: "euro",
      title: "راتب وفق الاتفاقية الجماعية",
      text: "راتب جيد يستند إلى الاتفاقية الجماعية ({de:Tarif}) مع علاوات إضافية. نناقش التفاصيل معكم شخصيًا.",
    },
    {
      icon: "car",
      title: "سيارة عمل وهاتف وجهاز لوحي",
      text: "تذهبون إلى زياراتكم بسيارة العمل. ولتوثيق الرعاية رقميًا تحصلون على هاتف وجهاز لوحي.",
    },
    {
      icon: "training",
      title: "تدريب يساعدكم على التقدم",
      text: "نتحمل تكاليف دوراتكم التدريبية، بما فيها التأهيل لإدارة خدمة الرعاية ({de:Pflegedienstleitung}). يسعدنا أن تنموا معنا.",
    },
    {
      icon: "team",
      title: "طرق قصيرة داخل الفريق",
      text: "فريق صغير ودود بهيكل بسيط، وتواصل مباشر مع الإدارة، ومشاركة حقيقية في القرار.",
    },
  ],
} satisfies { eyebrow: string; title: string; intro: string; featured: EmployerPromise; items: EmployerPromise[] };
