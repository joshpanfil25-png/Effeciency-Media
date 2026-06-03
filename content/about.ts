export const about = {
  eyebrow: "About Us",
  heading: "About Efficiency Media",
  italicTail: "the agency behind the plan.",

  paragraphs: [
    "At Efficiency Media, our omnichannel approach brings together specialists across all media disciplines — digital and traditional — to collaborate on developing the most effective media plans to meet our clients' needs.",
    "Our team of experienced media planners and buyers, each with 10+ years of expertise in their core competencies, combines strategic insight with agile execution to deliver integrated solutions.",
    "As an employee-owned agency, we're more invested than ever in delivering innovative solutions and measurable results for our clients through the rapidly changing media landscape.",
  ],

  // Founding story — adds heritage the original site under-used.
  story: {
    eyebrow: "Our Story",
    year: "2007",
    title: "Founded by an insider.",
    body:
      "Efficiency Media was launched in April 2007 by Amy Abrahams — a radio sales account executive with 12+ years of combined experience selling media and managing radio sales teams. Having worked on both sides of the agency negotiating table, her insider knowledge of the media world became the foundation of the firm.",
  },

  // Female-owned callout.
  femaleOwnedCallout: {
    eyebrow: "Proudly Female Owned",
    // TODO: [FILL] confirm or extend this sentence with the client.
    body:
      "We are a female-owned agency that fosters an empowering and flexible environment.",
  },

  // Quiet stat row that frames the firm at a glance.
  stats: [
    { value: "2007",   label: "Founded"                },
    { value: "10+",    label: "Years avg. team tenure" },
    { value: "100%",   label: "Employee-owned"         },
    // TODO: [FILL] optional — replace with a real, defensible client number
    // (active accounts, total billings, etc.) or remove this fourth stat.
    { value: "—",      label: "Active client accounts" },
  ],
} as const;
