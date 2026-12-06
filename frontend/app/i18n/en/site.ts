import type { Dictionary } from "../dictionary";

export const siteTexts = {
  tagline: "Home care service",
  serviceArea: "Gronau, Epe and the surrounding area",
  officeHours: "Mon–Fri\u00a08\u00a0am–4\u00a0pm",
  officeHoursByDay: [
    { days: "Monday to Friday", hours: "8\u00a0am–4\u00a0pm" },
    { days: "Saturday", hours: "closed" },
  ],
  replyBy: "by the next working day at the latest",
} satisfies Dictionary["siteTexts"];
