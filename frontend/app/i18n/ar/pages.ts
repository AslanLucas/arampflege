import { site } from "../../content/site";
import type { Dictionary } from "../dictionary";
import { about } from "./about";
import { siteTexts } from "./site";

export const pages = {
  home: {
    title: "الرعاية المنزلية في غروناو",
    description: `${siteTexts.tagline} في ${siteTexts.serviceArea}: الرعاية الأساسية والطبية والمساعدة المنزلية والمرافقة في البيت. محادثة أولى مجانية.`,
    availability: "التواصل معنا",
    officeHours: "ساعات عمل المكتب",
    allServices: "جميع الخدمات في لمحة",
    areaLink: "عرض منطقة الخدمة",
    teamLink: "تعرفوا إلى فريقنا",
    careerEyebrow: "الوظائف",
    careerLink: "عرض الوظائف",
  },
  services: {
    title: "خدماتنا",
    description: `الرعاية الأساسية والطبية، والمساعدة المنزلية، والمرافقة، والرعاية البديلة، واستشارات الرعاية في ${siteTexts.serviceArea}.`,
    eyebrow: "{count} خدمات، فريق واحد",
    lead: "نرعاكم ونساعدكم ونرافقكم في بيتكم. هنا تجدون ما نقوم به، ومن يتحمل التكاليف، وكيف تطلبون الخدمة.",
    listLabel: "خدماتنا",
    payersHeading: "من يدفع ماذا؟",
    payersIntro:
      "يدفع صندوق تأمين الرعاية ({de:Pflegekasse}) أو صندوق التأمين الصحي ({de:Krankenkasse}) تكاليف معظم الخدمات. ونناقش معكم شخصيًا المبالغ الحالية لدرجة رعايتكم.",
    careGradeHeading: "ليست لديكم درجة رعاية بعد؟",
    careGradeIntro:
      "لمعظم خدمات صندوق تأمين الرعاية تحتاجون إلى درجة رعاية ({de:Pflegegrad}). وهكذا تحصلون عليها. ويسعدنا أن نساعدكم في الطلب.",
    promptTitle: "نرشدكم إلى الخدمات المناسبة لكم",
    promptText: "اتصلوا بنا. سنتحدث معًا عن الدعم الذي تحتاجونه ومن يدفع تكاليفه.",
  },
  service: {
    description: `{summary} الرعاية المنزلية في ${siteTexts.serviceArea}.`,
    position: "الخدمة {position} من {count}",
    factsLabel: "باختصار",
    sections: {
      audience: "لمن هذه الخدمة",
      scope: "ما نقوم به",
      costs: "من يدفع",
      application: "كيف تطلبونها",
    },
    promptTitle: "تحدثوا معنا عن {name}",
    promptText: "اتصلوا بنا. سنتحدث معًا عن الدعم المناسب ومن يدفع تكاليفه.",
    more: "خدمات أخرى",
  },
  area: {
    title: "منطقة الخدمة",
    description: `الرعاية المنزلية من ${site.legalName} في {places} والمناطق المحيطة.`,
    eyebrow: "هل نأتي إليكم أيضًا؟",
    lead: "نقدم الرعاية للناس في بيوتهم في غروناو وفي {epe} والبلدات المجاورة.",
    placesHeading: "هنا نحن في خدمتكم",
    note: "نرعى أيضًا أشخاصًا في أماكن أخرى قريبة. اتصلوا بنا وسنخبركم إن كنا نستطيع المجيء إليكم: {phone}",
    promptTitle: "تحدثوا معنا عن رعايتكم",
    promptText: "اتصلوا بنا. سنتحدث معًا عن الدعم الذي تحتاجونه ومتى يمكننا المجيء.",
  },
  about: {
    title: "من نحن",
    description: `${site.legalName}: رعاية منزلية من غروناو لغروناو وإيبه والمناطق المحيطة.`,
    eyebrow: `${about.start} في غروناو`,
    motto: `«${about.motto}»`,
    mottoCaption: `شعار ${site.legalName}`,
    whoHeading: "من نحن",
    promisesHeading: "ما يمكنكم الاعتماد عليه",
    teamHeading: "فريقنا",
    promptTitle: "تعرفوا إلينا",
    promptText: "اتصلوا بنا. نأخذ وقتنا للإجابة عن أسئلتكم ونتحدث معًا عن الدعم الذي تحتاجونه.",
  },
  careers: {
    title: "الوظائف",
    description:
      "وظائف لدى Aram Pflege GmbH في غروناو: ممرضون وممرضات، ومساعدو تمريض، ومساعدة منزلية ومرافقة.",
    photoAlt: "مصافحة على مكتب بعد مقابلة عمل",
    openingsHeading: "الوظائف الشاغرة",
    initiative: "طلب توظيف مبادر",
    noOpenings: "يمكنكم دائمًا التقدم إلينا أيضًا دون وظيفة محددة.",
    howHeading: "كيف تتقدمون",
    howText:
      "تملؤون طلب التوظيف القصير في بضع دقائق على هاتفكم. لا حاجة إلى رسالة تحفيزية. السيرة الذاتية تساعدنا لكنها ليست إلزامية.",
    byEmail: "يمكنكم أيضًا إرسال طلبكم بالبريد الإلكتروني: {email}",
    promptTitle: "لنتحدث أولًا",
    promptText: "لديكم أسئلة عن وظيفة أو عن العمل لدينا؟ اتصلوا بنا.",
  },
  apply: {
    title: "طلب توظيف قصير",
    description: `طلب توظيف قصير لدى ${site.legalName} في غروناو: بضع دقائق على الهاتف، دون رسالة تحفيزية. السيرة الذاتية مفيدة لكنها ليست إلزامية.`,
    careers: "الوظائف",
    lead: "لا حاجة إلى رسالة تحفيزية. يستغرق النموذج بضع دقائق فقط.",
    talk: "تفضلون الحديث شخصيًا؟ {call}",
  },
  job: {
    description: "{title}: {scope}، {location}. طلب توظيف قصير دون رسالة تحفيزية.",
  },
  contact: {
    title: "اتصلوا بنا",
    description: `هاتف ${site.legalName} وبريدها الإلكتروني وعنوانها في غروناو، ساعات عمل المكتب ${siteTexts.officeHours}. اكتبوا إلينا أو احجزوا محادثة أولى مجانية.`,
    eyebrow: "اتصلوا بنا",
    heading: "تحدثوا معنا",
    lead: "اتصلوا بنا أو اكتبوا إلينا. سنتحدث معًا عن الدعم الذي تحتاجونه.",
    detailsHeading: "الهاتف والبريد الإلكتروني والعنوان",
    formHeading: "اكتبوا إلينا",
    formIntro: `اكتبوا باختصار موضوع رسالتكم. سنرد عليكم ${siteTexts.replyBy}.`,
  },
} satisfies Dictionary["pages"];
