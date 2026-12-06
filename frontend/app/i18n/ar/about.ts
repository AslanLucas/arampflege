import { site } from "../../content/site";
import type { Dictionary } from "../dictionary";
import { siteTexts } from "./site";

export const about = {
  motto: "رعاية نابعة من القلب.",
  lead: `${site.legalName} خدمة رعاية منزلية من غروناو. ابتداءً من يناير 2027 نقدم الرعاية للناس في بيوتهم في غروناو وإيبه والمناطق المحيطة.`,
  text: "يهمنا أن يشعر من نرعاهم بأنهم في أيدٍ أمينة. نعرف المنطقة، ويمكنكم الوصول إلينا شخصيًا، ونأخذ أسئلة الأقارب بالجدية نفسها التي نأخذ بها أسئلة من يحتاجون إلى الرعاية.",
  promises: [
    { title: "وجوه مألوفة", text: "يرعاكم أشخاص تعرفونهم." },
    { title: "مواعيد يمكن الاعتماد عليها", text: "نأتي في المواعيد التي نتفق عليها معكم." },
    { title: "فريق يأخذ وقته", text: "للرعاية ولأسئلتكم." },
    {
      title: "تواصل شخصي",
      text: `في المكتب وعبر الهاتف، ${siteTexts.officeHours}.`,
    },
  ],
  team: "يتكون فريقنا من ممرضين وممرضات ذوي خبرة وحاصلين على مؤهلات معترف بها. وتضمن إدارة خدمة رعاية مؤهلة ({de:Pflegedienstleitung}) جودة الرعاية وسلامتها.",
  teamPhoto: "Team der Aram Pflege GmbH vor dem Büro, Querformat 3 : 2",
  start: "ابتداءً من يناير 2027",
} satisfies Dictionary["about"];
