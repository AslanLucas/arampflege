import type { Dictionary } from "../dictionary";

export const siteTexts = {
  tagline: "خدمة الرعاية المنزلية",
  serviceArea: "غروناو وإيبه والمناطق المحيطة",
  officeHours: "الاثنين–الجمعة\u00a08:00–16:00",
  officeHoursByDay: [
    { days: "من الاثنين إلى الجمعة", hours: "8:00–16:00" },
    { days: "السبت", hours: "مغلق" },
  ],
  replyBy: "في موعد أقصاه يوم العمل التالي",
} satisfies Dictionary["siteTexts"];
