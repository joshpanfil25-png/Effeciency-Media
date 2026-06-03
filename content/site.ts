// ─────────────────────────────────────────────────────────────────────────────
// Efficiency Media — site-wide content.
// All copy here, never inside components. Search [FILL] for client-supplied
// items still needed.
// ─────────────────────────────────────────────────────────────────────────────

export const site = {
  name: "Efficiency Media",
  // TODO: [FILL] confirm legal name for footer copyright line.
  legalName: "Efficiency Media",
  domain: "efficiencymedia.com",
  url: "https://efficiencymedia.com",
  description:
    "Efficiency Media is an employee-owned, female-owned media planning and buying agency in Chicago. We build integrated omnichannel media strategies for clients who place real budgets.",
  city: "Chicago",
  state: "IL",
  founded: 2007,

  // Contact essentials. Update once and they update everywhere.
  phone: "773.463.8800",
  phoneHref: "tel:7734638800",
  email: "info@efficiencymedia.com",
  emailHref: "mailto:info@efficiencymedia.com",

  // TODO: [FILL] confirm LinkedIn company page URL.
  linkedin: "https://www.linkedin.com/company/efficiency-media/",

  // Form handling: the contact form is wired to mailto: as a no-backend
  // fallback. To connect a real handler later, set this to a Formspree /
  // Resend / API endpoint and update components/sections/Contact.tsx.
  // TODO: [FILL] decide on contact form provider when ready.
  formEndpoint: "",
} as const;

export const nav = [
  { href: "#home",         label: "Home"         },
  { href: "#about",        label: "About Us"     },
  { href: "#services",     label: "Services"     },
  { href: "#testimonials", label: "Testimonials" },
  { href: "#team",         label: "Team"         },
  { href: "#contact",      label: "Contact"      },
] as const;

export type NavItem = (typeof nav)[number];
