import { site } from "../../content/site";
import type { Dictionary } from "../dictionary";

type Home = Dictionary["home"];

export const hero = {
  eyebrow: "الرعاية المنزلية في غروناو",
  title: "نقدم الرعاية للناس في بيوتهم في غروناو والبلدات المجاورة.",
  lead: "اتصلوا بنا. سنتحدث معًا عن الدعم الذي تحتاجونه وعمّا يدفعه صندوق تأمين الرعاية ({de:Pflegekasse}).",
} satisfies Home["hero"];

export const careProcess = {
  title: "ماذا يحدث بعد اتصالكم؟",
  steps: [
    {
      title: "تتصلون بنا أو تكتبون إلينا",
      text: "نتحدث باختصار عمّن يحتاج إلى الدعم وفي أي أمور.",
    },
    {
      title: "نزوركم في بيتكم",
      text: "في محادثة في بيتكم نناقش المساعدة المناسبة وما يدفعه صندوق تأمين الرعاية.",
    },
    {
      title: "نثبت كل شيء كتابيًا",
      text: "تحصلون على عقد يتضمن الخدمات والمواعيد والتكاليف.",
    },
    {
      title: "تبدأ الرعاية",
      text: "يأتي فريق الرعاية لدينا إليكم في المواعيد المتفق عليها.",
    },
  ],
} satisfies Home["careProcess"];

export const teamTeaser = {
  eyebrow: "من نحن",
  title: "من يرعاكم",
  photo: "Pflegedienstleitung im Büro, Querformat 5 : 4",
  text: "يتكون فريقنا من ممرضين وممرضات ذوي خبرة وحاصلين على مؤهلات معترف بها. وتضمن إدارة خدمة رعاية مؤهلة جودة الرعاية وسلامتها.",
  detail: "وجوه مألوفة، ومواعيد يمكن الاعتماد عليها، وفريق يأخذ وقته.",
} satisfies Home["teamTeaser"];

export const areaTeaser = {
  eyebrow: "منطقة الخدمة",
  title: "هل نأتي إليكم أيضًا؟",
  text: "نقدم الرعاية للناس في غروناو والبلدات المجاورة.",
  note: "مكان سكنكم ليس في القائمة؟ اتصلوا بنا رغم ذلك، وسنخبركم إن كنا نستطيع رعايتكم.",
} satisfies Home["areaTeaser"];

export const servicesTeaser = {
  title: "كيف نساعدكم",
  intro: "اختاروا خدمة لتعرفوا لمن هي ومن يتحمل تكاليفها.",
} satisfies Home["servicesTeaser"];

export const careerTeaser = {
  title: `العمل لدى ${site.legalName}`,
  text: "نبحث عن ممرضين وممرضات بدوام كامل أو جزئي، وعن مساعدي تمريض ومساعدين في الأعمال المنزلية ومرافقين بدوام جزئي أو في وظيفة صغيرة ({de:Minijob}).",
} satisfies Home["careerTeaser"];

export const contactTeaser = {
  eyebrow: "اتصلوا بنا",
  title: "تحدثوا معنا",
  text: "اتصلوا بنا أو اكتبوا إلينا. سنتحدث معًا عن الدعم الذي تحتاجونه وعمّا يدفعه صندوق تأمين الرعاية.",
} satisfies Home["contactTeaser"];
