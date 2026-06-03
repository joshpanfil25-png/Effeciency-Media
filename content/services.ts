export type ServiceCard = {
  number: string;
  title: string;
  body: string;
};

export const services = {
  eyebrow: "What We Do",
  heading: "Our Omnichannel",
  italicTail: "Approach",
  intro:
    "We build media strategies the way audiences consume media today — connected, flexible, and performance-driven.",

  cards: [
    {
      number: "01",
      title: "Integrated from the Start",
      body: "Digital and traditional channels are planned together — not added on later.",
    },
    {
      number: "02",
      title: "Strategy-Led Planning",
      body: "Every channel has a defined role tied to business objectives and audience behavior.",
    },
    {
      number: "03",
      title: "Agile Execution",
      body: "Plans are built to adapt, allowing for real-time optimization and smarter budget shifts.",
    },
    {
      number: "04",
      title: "Built for a Changing Landscape",
      body: "Our approach evolves as platforms, audiences, and media opportunities change.",
    },
  ] satisfies ServiceCard[],

  // "The Result" closing band.
  result: {
    eyebrow: "The Result",
    headlineLines: [
      "Clearer strategy.",
      "Better integration.",
      "Smarter media performance.",
    ],
    body:
      "We believe that the partners you choose can directly affect your success. Work with the best. Work with Efficiency Media.",
    cta: { label: "Start a conversation", href: "#contact" },
  },

  // Quiet capability strip (used in the marquee under the cards).
  capabilities: [
    "Strategy",
    "Planning",
    "Buying",
    "Programmatic",
    "Paid Search",
    "Paid Social",
    "Broadcast",
    "OOH",
    "Audio",
    "OTT / CTV",
    "Analytics",
    "Attribution",
  ],
} as const;
