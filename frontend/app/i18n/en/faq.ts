// English draft of the questions in de/faq.ts (docs/glossar/en.md).
import type { Dictionary } from "../dictionary";

export const faq = {
  title: "Frequently asked questions",
  intro: "Answers to questions that relatives often ask us on the phone.",
  sourceLabel: "Source:",
  items: [
    {
      question: "What does care cost with care level 2?",
      answer: [
        "From care level 2 ({de:Pflegegrad 2}), the long-term care insurance ({de:Pflegekasse}) pays up to €796 a month for a home care service. These are the care services in kind ({de:Pflegesachleistung}). We bill this amount directly to the long-term care insurance.",
        "You pay anything above it yourself. Before care starts, you receive a cost estimate from us. Medical care prescribed by your doctor is paid for separately by your health insurance ({de:Krankenkasse}).",
      ],
      source: "Federal Ministry of Health (Bundesgesundheitsministerium), Ambulante Pflegesachleistungen, as of 14 September 2026",
    },
    {
      question: "How soon can you start?",
      answer: [
        "Call us or write to us. We reply to messages by the next working day at the latest.",
        "[[INHALT FEHLT: Wie schnell kann Aram nach dem Beratungsgespräch mit der Pflege beginnen?]]",
        "Benefits from the long-term care insurance start from the month in which you apply for the care level.",
      ],
    },
    {
      question: "Do I need a care level?",
      answer: [
        "Not for medical care ({de:Behandlungspflege}). A doctor's prescription is enough, and your health insurance pays.",
        "For basic care, household help and companionship, the long-term care insurance pays from care level 2. With care level 1 you can use the relief allowance ({de:Entlastungsbetrag}). Without a care level you can pay for our help yourself.",
      ],
    },
    {
      question: "How do I apply for a care level?",
      answer: [
        "Call your long-term care insurance. You can reach it through your health insurance. The Medical Service ({de:Medizinischer Dienst}) then visits you at home and assesses how independent you are in everyday life.",
        "We help you with the application and prepare you for the visit.",
      ],
    },
    {
      question: "Can I combine the care allowance with a home care service?",
      answer: [
        "Yes. If you use only part of the care services in kind for our service, the long-term care insurance pays the rest as a proportional care allowance ({de:Pflegegeld}). This way relatives can keep providing part of the care themselves.",
      ],
    },
    {
      question: "Who pays for changing dressings, injections or giving medication?",
      answer: [
        "This is medical care ({de:Behandlungspflege}). Your doctor prescribes it and your health insurance pays. You do not need a care level for it. Usually a statutory co-payment ({de:Zuzahlung}) applies.",
      ],
    },
    {
      question: "Do you also help in the household?",
      answer: [
        "Yes. We do the shopping, clean the home, cook, do the laundry and change the beds. You need a care level for this.",
        "From care level 2, the long-term care insurance pays for it as care services in kind. With any care level you can also use the relief allowance for it.",
      ],
    },
    {
      question: "Who takes over the care when relatives cannot?",
      answer: [
        "This is respite care ({de:Verhinderungspflege}). We provide care for a few hours, for days or for several weeks, for example during a holiday or an illness.",
        "The long-term care insurance pays for respite care from care level 2, for up to eight weeks per calendar year. You apply for it at your long-term care insurance, also at short notice.",
      ],
    },
    {
      question: "I receive the care allowance. What is the advisory visit?",
      answer: [
        "Anyone who receives the care allowance must regularly show proof of an advisory visit ({de:Beratungsbesuch}). How often depends on the care level. Without this proof, the long-term care insurance can reduce the care allowance.",
        "We carry out this visit in your home, and the long-term care insurance pays for it. We send the proof to your long-term care insurance.",
      ],
    },
  ],
} satisfies Dictionary["faq"];
