import type { Dictionary } from "../dictionary";

export const siteTexts = {
  tagline: "Thuiszorg",
  serviceArea: "Gronau, Epe en omgeving",
  officeHours: "ma–vr 8–16 uur",
  officeHoursByDay: [
    { days: "maandag tot en met vrijdag", hours: "8–16 uur" },
    { days: "zaterdag", hours: "gesloten" },
  ],
  replyBy: "uiterlijk de volgende werkdag",
} satisfies Dictionary["siteTexts"];
