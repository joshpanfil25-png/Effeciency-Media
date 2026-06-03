export const hero = {
  eyebrow: "Employee-Owned Media Agency",
  // Headline is split so we can italicize the second half.
  headlineLead: "Strategic Media",
  headlineTail: "Planning & Buying",
  subhead:
    "Our omnichannel approach brings together specialists across all media disciplines to deliver integrated solutions and measurable results.",
  primaryCta: { label: "Our Services", href: "#services" },
  secondaryCta: { label: "Contact Us", href: "#contact" },

  // Right-rail meta. These read as a quiet credibility frame next to the
  // headline — keep them factual and short.
  meta: [
    { label: "Founded",  value: "2007"      },
    { label: "Based in", value: "Chicago"   },
    { label: "Owned by", value: "Employees" },
  ],
} as const;
