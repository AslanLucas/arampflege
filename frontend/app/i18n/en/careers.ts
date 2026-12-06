import type { EmployerPromise, Qualification } from "../../content/careers";

// The career pages speak to applicants informally, as the German "du" does (docs/CONTENT.md).
export const qualificationOptions: { value: Qualification; label: string }[] = [
  { value: "pflegefachkraft", label: "Registered nurse (Pflegefachkraft)" },
  { value: "pflegehilfskraft", label: "Care assistant or nursing assistant (Pflegehilfskraft, Pflegeassistenz)" },
  { value: "hauswirtschaft-betreuung", label: "Household helper or companion (Hauswirtschafts- oder Betreuungskraft)" },
  { value: "ausbildung", label: "In training" },
  { value: "andere", label: "Other qualification" },
];

export const careersIntro =
  "We care for people at home in Gronau, Epe and the surrounding area. We are building our team right now and we are looking for you: as a registered nurse, care assistant, household helper or companion. Join us from the start and help shape what good care looks like here.";

export const employerPromises = {
  eyebrow: "Working at Aram Pflege GmbH",
  title: "What you can expect",
  intro:
    "Care is a matter of the heart. Anyone who is there for other people every day gives a lot, and deserves a team that is just as much there for them. This is what you can rely on with us:",
  featured: {
    icon: "heart",
    title: "Time for the people you care for",
    text: "Your visits are planned so that you have enough time for your patients. For a conversation, a smile and whatever matters to them right now.",
  },
  items: [
    {
      icon: "clock",
      title: "Rosters that fit your life",
      text: "Reliable rosters that take your wishes into account. We plan with your family, studies and hobbies in mind.",
    },
    {
      icon: "euro",
      title: "Pay based on the collective agreement",
      text: "An attractive salary based on the collective agreement, plus bonuses. We discuss the details with you in person.",
    },
    {
      icon: "car",
      title: "Company car, phone and tablet",
      text: "You drive to your visits in a company car. For the digital care records you get a work phone and a tablet.",
    },
    {
      icon: "training",
      title: "Training that takes you further",
      text: "We pay for your training, including the qualification as nursing service manager ({de:Pflegedienstleitung}). We are glad when you grow with us.",
    },
    {
      icon: "team",
      title: "Short paths within the team",
      text: "A small, warm team with flat hierarchies, a direct line to management and a real say.",
    },
  ],
} satisfies { eyebrow: string; title: string; intro: string; featured: EmployerPromise; items: EmployerPromise[] };
