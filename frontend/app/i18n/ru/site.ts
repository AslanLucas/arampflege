import type { Dictionary } from "../dictionary";

export const siteTexts = {
  tagline: "Служба ухода на дому",
  serviceArea: "Гронау, Эпе и окрестности",
  officeHours: "Пн–Пт\u00a08:00–16:00",
  officeHoursByDay: [
    { days: "понедельник–пятница", hours: "8:00–16:00" },
    { days: "суббота", hours: "закрыто" },
  ],
  replyBy: "не позднее следующего рабочего дня",
} satisfies Dictionary["siteTexts"];
