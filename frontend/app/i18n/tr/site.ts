import type { Dictionary } from "../dictionary";

export const siteTexts = {
  tagline: "Evde bakım hizmeti",
  serviceArea: "Gronau, Epe ve çevresi",
  officeHours: "Pzt–Cum\u00a08.00–16.00",
  officeHoursByDay: [
    { days: "Pazartesi–Cuma", hours: "8.00–16.00" },
    { days: "Cumartesi", hours: "kapalı" },
  ],
  replyBy: "en geç bir sonraki iş günü",
} satisfies Dictionary["siteTexts"];
