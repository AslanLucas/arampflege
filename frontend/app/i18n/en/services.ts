// Translation of app/i18n/de/services.ts. The German source is a draft that still needs
// professional review; so is this translation (docs/OFFENE-PUNKTE.md). No amounts.
// German terms that relatives meet in letters from their insurance stay visible in brackets.
import type { Payer, Service } from "../../content/services";

export const services: Service[] = [
  {
    slug: "grundpflege",
    name: "Basic care ({de:Grundpflege})",
    summary: "Help with daily personal hygiene, eating and moving, calmly and at your own pace.",
    photoAlt: "A female and a male carer help an older man get up from the bed",
    facts: [
      { label: "Who pays", value: "Long-term care insurance ({de:Pflegekasse})" },
      { label: "Requirement", value: "Care level ({de:Pflegegrad})" },
      { label: "Legal basis", value: "§ 36 SGB XI" },
    ],
    draft: true,
    audience:
      "For people who can no longer wash, dress or move on their own, and for relatives who can no longer manage this care alone.",
    scope: [
      "Washing, showering and bathing",
      "Dressing and undressing",
      "Oral and dental care, shaving, hair care",
      "Help with getting up and going to bed",
      "Positioning and moving, so that no pressure sores develop",
      "Help with eating and drinking",
      "Help with going to the toilet and care for incontinence",
      "Skin care and prevention, for example of falls or bedsores",
    ],
    costs: {
      text: [
        "From care level 2, the long-term care insurance ({de:Pflegekasse}) pays for basic care as care services in kind ({de:Pflegesachleistung}), up to a fixed monthly amount per care level ({de:Pflegegrad}). We bill this amount directly to the long-term care insurance.",
        "With care level 1 you can use the relief allowance ({de:Entlastungsbetrag}) for it.",
        "You can also combine care services in kind with the care allowance ({de:Pflegegeld}). You pay anything above the insurance amount yourself. You receive a cost estimate from us beforehand.",
      ],
      source: "§§ 36, 38 and 45b SGB XI",
      checkedOn: null,
    },
    application: [
      "You apply for a care level at your long-term care insurance. A phone call there is enough.",
      "The Medical Service ({de:Medizinischer Dienst}) visits you at home and assesses how much help you need.",
      "With the decision from the long-term care insurance, we discuss with you which visits you need and sign a care contract.",
    ],
  },
  {
    slug: "behandlungspflege",
    name: "Medical care ({de:Behandlungspflege})",
    summary: "Care prescribed by your doctor, for example changing dressings, injections or medication.",
    photoAlt: "A carer takes an older woman's blood pressure on the living room sofa",
    facts: [
      { label: "Who pays", value: "Health insurance ({de:Krankenkasse})" },
      { label: "Requirement", value: "Doctor’s prescription" },
      { label: "Legal basis", value: "§ 37 SGB V" },
    ],
    draft: true,
    audience:
      "For people whose doctor has prescribed care at home, for example after a stay in hospital. You do not need a care level ({de:Pflegegrad}) for this.",
    scope: [
      "Wound care and changing dressings, including for chronic wounds",
      "Preparing and giving medication",
      "Injections, for example insulin or heparin",
      "Putting on and taking off compression stockings, applying compression bandages",
      "Measuring blood sugar, blood pressure and pulse",
      "Catheter and stoma care",
      "Feeding through a stomach tube (PEG)",
      "Inhalation and giving oxygen",
    ],
    costs: {
      text: [
        "Your health insurance ({de:Krankenkasse}) pays for medical care as home nursing care ({de:häusliche Krankenpflege}) if a doctor has prescribed it and the health insurance approves it. This applies whether or not you have a care level.",
        "Adults usually pay a statutory co-payment ({de:Zuzahlung}). Anyone exempt from co-payments pays nothing extra. For people with private insurance, the terms of their policy apply.",
      ],
      source: "§§ 37 and 61 SGB V",
      checkedOn: null,
    },
    application: [
      "Your doctor issues a prescription for home nursing care.",
      "You give us the prescription. We submit it to your health insurance.",
      "We start the care. The health insurance pays us directly.",
    ],
  },
  {
    slug: "hauswirtschaft",
    name: "Household help ({de:Hauswirtschaftliche Versorgung})",
    summary: "Help in the household when shopping, cleaning or laundry have become too much.",
    photoAlt: "An older and a younger woman in aprons prepare a pumpkin together in the kitchen",
    facts: [
      { label: "Who pays", value: "Long-term care insurance ({de:Pflegekasse})" },
      { label: "Requirement", value: "Care level ({de:Pflegegrad})" },
      { label: "Legal basis", value: "§§ 36, 45b SGB XI" },
    ],
    draft: true,
    audience:
      "For people with a care level who find the household difficult, and for relatives who cannot manage everything on the side.",
    scope: [
      "Shopping and errands",
      "Cleaning the home, keeping the bathroom and toilet clean",
      "Preparing meals, washing up",
      "Washing, ironing and putting away laundry",
      "Changing the bed linen",
      "Taking out the rubbish",
      "Watering the plants",
    ],
    costs: {
      text: [
        "From care level 2, household help is part of the care services in kind ({de:Pflegesachleistung}) of the long-term care insurance.",
        "With any care level, including care level 1, you can also use the relief allowance ({de:Entlastungsbetrag}) for it. Both can be combined.",
      ],
      source: "§§ 36 and 45b SGB XI",
      checkedOn: null,
    },
    application: [
      "You need a care level. If you do not have one yet, apply for it at your long-term care insurance.",
      "We discuss with you what help you need in the household and how often.",
      "[[INHALT FEHLT: Rechnet Aram den Entlastungsbetrag direkt mit der Pflegekasse ab?]]",
    ],
  },
  {
    slug: "betreuung-und-entlastung",
    name: "Companionship and relief ({de:Betreuung und Entlastung})",
    summary: "Time for conversations, walks and company, so that everyday life has structure and relatives can take a breath.",
    photoAlt: "An older man and a young woman play cards on the sofa",
    facts: [
      { label: "Who pays", value: "Long-term care insurance ({de:Pflegekasse})" },
      { label: "Requirement", value: "Care level ({de:Pflegegrad})" },
      { label: "Legal basis", value: "§ 45b SGB XI" },
    ],
    draft: true,
    audience:
      "For people with a care level who are often alone, live with dementia or need company in everyday life. And for relatives who regularly need time for themselves.",
    scope: [
      "Conversations, reading aloud, games and music together",
      "Walks and short outings",
      "Going along to doctor’s appointments, public offices and errands",
      "Memory training",
      "Care for people with dementia",
      "Help with a regular daily routine",
      "Hours in which family carers have time off",
    ],
    costs: {
      text: [
        "With any care level you can use the relief allowance ({de:Entlastungsbetrag}) of the long-term care insurance for companionship. It is meant to relieve you in everyday life. Anything you do not use in one year can be used until 30 June of the following year.",
        "From care level 2, companionship can also be part of the care services in kind ({de:Pflegesachleistung}).",
      ],
      source: "§§ 36, 45a and 45b SGB XI",
      checkedOn: null,
    },
    application: [
      "You need a care level. If you do not have one yet, apply for it at your long-term care insurance.",
      "We get to know you and agree when and how often we come.",
      "[[INHALT FEHLT: Rechnet Aram den Entlastungsbetrag direkt mit der Pflegekasse ab?]]",
    ],
  },
  {
    slug: "verhinderungspflege",
    name: "Respite care ({de:Verhinderungspflege})",
    summary: "We provide care when relatives are on holiday, ill or need a break.",
    photoAlt: "An older man waves; a carer stands behind him with a hand on his shoulder",
    facts: [
      { label: "Who pays", value: "Long-term care insurance ({de:Pflegekasse})" },
      { label: "Requirement", value: "Care level 2 to 5 ({de:Pflegegrad})" },
      { label: "Legal basis", value: "§ 39 SGB XI" },
    ],
    draft: true,
    audience:
      "For people with care level 2 or higher who are cared for at home by relatives or other private carers, when these carers are temporarily unable to do so.",
    scope: [
      "We take over the care that your relatives otherwise provide.",
      "For a few hours, for days or for several weeks",
      "Planned, for example for a holiday, or at short notice, for example in case of illness",
      "[[INHALT FEHLT: Ab wie vielen Stunden und zu welchen Zeiten ist Verhinderungspflege bei Aram möglich?]]",
    ],
    costs: {
      text: [
        "The long-term care insurance ({de:Pflegekasse}) pays for respite care from care level 2, for up to eight weeks per calendar year. Since July 2025 there has been a joint annual amount for respite care and short-term care ({de:Kurzzeitpflege}). A minimum period of care at home beforehand is no longer required.",
        "During respite care, the long-term care insurance continues to pay half of the care allowance ({de:Pflegegeld}).",
      ],
      source: "§§ 39 and 42a SGB XI",
      checkedOn: null,
    },
    application: [
      "You apply for respite care at your long-term care insurance. This is also possible at short notice.",
      "We discuss with you on which days and at what times we come.",
      "After the visits you receive an invoice from us, which you submit to the long-term care insurance. [[INHALT FEHLT: Oder rechnet Aram direkt mit der Pflegekasse ab?]]",
    ],
  },
  {
    slug: "pflegeberatung",
    name: "Care advice ({de:Pflegeberatung})",
    summary: "We advise people in need of care and their relatives at home, help with the care level and applications, and carry out the mandatory advisory visit for the care allowance.",
    photoAlt: "An adviser goes through papers with an older couple at the dining table",
    heroAnimation: { src: "/animations/beratung.json", width: 500, height: 500 },
    facts: [
      { label: "Who pays", value: "Long-term care insurance ({de:Pflegekasse}), for the advisory visit" },
      { label: "Requirement", value: "For everyone who needs care" },
      { label: "Legal basis", value: "§ 37(3) SGB XI" },
    ],
    draft: true,
    audience:
      "For people who want to apply for a care level ({de:Pflegegrad}) or already have one, and for relatives. Anyone who receives the care allowance ({de:Pflegegeld}) must regularly prove an advisory visit ({de:Beratungsbesuch}). We carry out this visit.",
    scope: [
      "Advisory visit under § 37(3) SGB XI, the mandatory advice for people who receive the care allowance",
      "Advice for people in need of care and their relatives",
      "Help with applying for a care level",
      "Preparing for the assessment by the Medical Service ({de:Medizinischer Dienst})",
      "Support with an objection ({de:Widerspruch})",
      "An overview of the services you are entitled to",
      "Help with applications for aids and equipment ({de:Hilfsmittel})",
      "Contact with social services and advice centres",
    ],
    costs: {
      text: [
        "The long-term care insurance ({de:Pflegekasse}) pays for the advisory visit for people who receive the care allowance. How often it is needed depends on the care level. If it is not proven, the long-term care insurance may reduce the care allowance.",
        "[[INHALT FEHLT: Ist die übrige Beratung, zum Beispiel beim Antrag auf einen Pflegegrad, bei Aram kostenlos?]]",
      ],
      source: "§ 37(3) SGB XI",
      checkedOn: null,
    },
    application: [
      "Call or write to us. We arrange an appointment at your home.",
      "For the advisory visit we need the name of your long-term care insurance and your insurance number.",
      "After the advisory visit we send the confirmation to your long-term care insurance.",
    ],
  },
];

export const payers: Payer[] = [
  {
    name: "Long-term care insurance ({de:Pflegekasse})",
    basis: "SGB XI",
    text: "From care level 2 ({de:Pflegegrad}), pays for basic care, household help and companionship up to a fixed monthly amount per care level, as well as respite care and the advisory visit for the care allowance.",
  },
  {
    name: "Health insurance ({de:Krankenkasse})",
    basis: "SGB V",
    text: "Pays for medical care if your doctor prescribes it. You do not need a care level for this. Usually there is a statutory co-payment.",
  },
  {
    name: "Relief allowance ({de:Entlastungsbetrag})",
    basis: "§ 45b SGB XI",
    text: "Available to everyone with a care level, including care level 1. You can use it for companionship and household help.",
  },
  {
    name: "Paying yourself",
    basis: "Private",
    text: "For help without a care level or beyond the insurance amount. If your money is not enough, the social welfare office ({de:Sozialamt}) can pay care assistance ({de:Hilfe zur Pflege}).",
  },
];

export const careGradeSteps = [
  {
    title: "Apply",
    text: "Call your long-term care insurance ({de:Pflegekasse}). You will find it at your health insurance. Benefits are paid from the month in which you apply.",
  },
  {
    title: "Assessment",
    text: "The Medical Service ({de:Medizinischer Dienst}) visits you at home and assesses how independent you are in everyday life. People with private insurance are visited by Medicproof.",
  },
  {
    title: "Decision",
    text: "The long-term care insurance tells you your care level ({de:Pflegegrad}) in writing. If you do not agree, you can lodge an objection ({de:Widerspruch}).",
  },
  {
    title: "Start care",
    text: "We discuss with you which services suit you and sign a care contract. Medical care is also possible without a care level.",
  },
];
