export type ContactDetail = {
  label: "Phone" | "Email" | "Location" | "LinkedIn";
  value: string;
  href?: string;
};

export const contact = {
  eyebrow: "Get in Touch",
  heading: "Let's build a smarter",
  italicTail: "media plan together.",
  body:
    "Tell us about the brand, the budget, and the business problem. We'll come back with a perspective on how to plan it.",

  details: [
    { label: "Phone",    value: "773.463.8800",                 href: "tel:7734638800" },
    { label: "Email",    value: "info@efficiencymedia.com",     href: "mailto:info@efficiencymedia.com" },
    { label: "Location", value: "Chicago, IL"                   },
    // TODO: [FILL] confirm LinkedIn URL.
    { label: "LinkedIn", value: "Efficiency Media on LinkedIn", href: "https://www.linkedin.com/company/efficiency-media/" },
  ] satisfies ContactDetail[],

  // Contact form copy.
  form: {
    submitLabel: "Send message",
    successTitle: "Thanks — we'll be in touch.",
    successBody:
      "Your message has been queued for our team. We respond to new inquiries within one business day.",
    // The form falls back to mailto: when no formEndpoint is set in site.ts.
    fallbackNote:
      "Prefer email? Reach us directly at info@efficiencymedia.com.",
  },
} as const;
