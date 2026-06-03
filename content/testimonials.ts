export type Testimonial = {
  quote: string;
  name: string;
  title: string;
  // True when the quote is real and client-approved. False = TODO slot to fill.
  approved: boolean;
};

export const testimonialsContent = {
  eyebrow: "Client Stories",
  heading: "What Our Partners",
  italicTail: "Say",
};

// 8 slots total — 1 confirmed, 7 TODO. Do NOT fabricate quotes; clearly
// marked placeholders allow the client to drop in their own.
export const testimonials: Testimonial[] = [
  {
    quote:
      "From the minute we were introduced to Amy, Melanie and the Efficiency Media team — one thing was immediately clear, Efficiency Media is putting their clients first. Egos & agendas are checked at the door, and a genuine interest in their clients' success shines through. Thoughtful, informed and responsive, they have created a supremely unique and open environment for communication and collaboration.",
    name: "Rosemary Bowers",
    title: "Senior Account Manager, Orlando Magazine",
    approved: true,
  },
  // TODO: [FILL] testimonial slot 2 — replace placeholder with client quote.
  {
    quote: "[FILL] Replace with a real client quote.",
    name: "[FILL] Client name",
    title: "[FILL] Title, Company",
    approved: false,
  },
  // TODO: [FILL] testimonial slot 3
  {
    quote: "[FILL] Replace with a real client quote.",
    name: "[FILL] Client name",
    title: "[FILL] Title, Company",
    approved: false,
  },
  // TODO: [FILL] testimonial slot 4
  {
    quote: "[FILL] Replace with a real client quote.",
    name: "[FILL] Client name",
    title: "[FILL] Title, Company",
    approved: false,
  },
  // TODO: [FILL] testimonial slot 5
  {
    quote: "[FILL] Replace with a real client quote.",
    name: "[FILL] Client name",
    title: "[FILL] Title, Company",
    approved: false,
  },
  // TODO: [FILL] testimonial slot 6
  {
    quote: "[FILL] Replace with a real client quote.",
    name: "[FILL] Client name",
    title: "[FILL] Title, Company",
    approved: false,
  },
  // TODO: [FILL] testimonial slot 7
  {
    quote: "[FILL] Replace with a real client quote.",
    name: "[FILL] Client name",
    title: "[FILL] Title, Company",
    approved: false,
  },
  // TODO: [FILL] testimonial slot 8
  {
    quote: "[FILL] Replace with a real client quote.",
    name: "[FILL] Client name",
    title: "[FILL] Title, Company",
    approved: false,
  },
];
