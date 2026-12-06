import type { Job } from "../../content/jobs";

// Same positions and slugs as the German source; "(m/f/d)" is the English form of "(m/w/d)".
export const jobs: Job[] = [
  {
    slug: "pflegefachkraft",
    title: "Registered nurse (m/f/d)",
    subtitle: "also welcome as deputy nursing service manager",
    intro:
      "You care with your heart and want to be more than “one of many”? We are building a new home care service in Gronau. With us you help shape things from the start, and if you like, you take on responsibility as deputy nursing service manager ({de:stellvertretende Pflegedienstleitung}).",
    scope: "Full-time or part-time",
    location: "Gronau and the surrounding area",
    tasks: [
      "Basic care ({de:Grundpflege}) for our patients at home",
      "Medical care ({de:Behandlungspflege}) as prescribed by a doctor, for example giving medication, injections, wound care and compression stockings",
      "Advisory visits ({de:Beratungseinsätze}) under § 37(3) SGB XI",
      "Advising people in need of care and their relatives",
      "Care planning and care records",
      "As deputy nursing service manager: standing in for the manager, helping with rosters and quality",
    ],
    requirements: [
      "Completed training as a registered nurse ({de:Pflegefachfrau, Pflegefachmann}), general nurse ({de:Gesundheits- und Krankenpfleger}) or geriatric nurse ({de:Altenpfleger})",
      "Driving licence category B",
      "Enjoy supporting people in their own homes",
      "For the deputy manager role: professional experience, ideally in home care. You can also complete the further training with us.",
    ],
    offer: [
      "Full-time or part-time, starting now or by arrangement",
      "Attractive salary based on the collective agreement, plus bonuses",
      "Company car for your visits",
      "Work phone and tablet for the digital care records",
      "Reliable rosters that take your wishes into account",
      "Paid training, including the qualification as nursing service manager",
      "A small, warm team with short paths and a real say",
    ],
    draft: false,
  },
  {
    slug: "pflegehilfskraft",
    title: "Care assistant or nursing assistant (m/f/d)",
    intro:
      "You have a big heart and like to lend a hand? Then support our nurses and give our patients security and closeness in their own homes.",
    scope: "Part-time or mini-job",
    location: "Gronau and the surrounding area",
    tasks: [
      "Basic care ({de:Grundpflege}): help with personal hygiene, eating and drinking, and moving",
      "Support in our patients’ everyday lives",
      "Letting the nurses know when something changes",
    ],
    requirements: [
      "Experience in care, a basic care course or training as a nursing assistant ({de:Pflegeassistenz})",
      "Career changers with a heart for people are also welcome",
      "Driving licence category B is an advantage",
      "Reliability and enjoyment of working with older people",
    ],
    offer: [
      "Part-time or mini-job",
      "Pay based on the collective agreement, plus bonuses",
      "Thorough induction and fixed contacts in the team",
      "Reliable rosters that take your wishes into account",
      "Paid training",
      "A small, warm team with short paths",
    ],
    draft: false,
  },
  {
    slug: "hauswirtschaft-und-betreuung",
    title: "Household helper and companion (m/f/d)",
    intro:
      "Sometimes it is the small things that make a day better: shopping together, a walk or a good conversation. That is exactly what we are looking for you for.",
    scope: "Part-time or mini-job",
    location: "Gronau and the surrounding area",
    tasks: [
      "Help in the household: shopping, cleaning, laundry and meals",
      "Companionship: conversations, walks and going along to appointments",
      "Giving family carers a break",
    ],
    requirements: [
      "Enjoy spending time with older people and a feel for their needs",
      "For companionship: a qualification as a care companion ({de:Betreuungskraft}) under § 53b SGB XI is desirable, or one you are planning",
      "No special training is needed for household help",
      "Driving licence category B is an advantage",
    ],
    offer: [
      "Part-time or mini-job",
      "Fair pay based on the collective agreement",
      "Thorough induction",
      "Working hours that fit your life",
      "A small, warm team with short paths",
    ],
    draft: false,
  },
];
