export type TeamMember = {
  slug: string;
  name: string;
  // Display title appears under the name. Use verbatim from the client.
  title: string;
  // Short blurb shown on the card before "Read more".
  blurb: string;
  // Long bio shown in the modal. [FILL] until client supplies full bio.
  bio: string;
  photo?: string;   // optional /team/xxx.jpg path
  linkedin?: string;
};

// Seed roster — titles verbatim per client brief. Photos left empty so the
// monogram avatars render until the client supplies real headshots.
//
// TODO: [FILL] full bios for every member below. Each `bio` field begins
// with [FILL] until the client provides it. `blurb` can be tightened by
// the client; for now it's a one-line professional summary that the modal
// expands into the full bio.

export const team: TeamMember[] = [
  {
    slug: "amy-abrahams",
    name: "Amy Abrahams",
    // TODO: [FILL] confirm Amy's exact title (Founder + President / CEO / etc.)
    title: "Founder",
    blurb:
      "Founded Efficiency Media in 2007 after a career on the sales side of the radio business — bringing insider knowledge of how media is bought and sold to every plan the firm builds.",
    bio:
      "[FILL] Full bio for Amy Abrahams — including pre-Efficiency Media career, philosophy on agency-client relationships, leadership of the firm, and any board, industry, or community roles.",
    linkedin: "", // TODO: [FILL] optional LinkedIn URL
  },
  {
    slug: "trista",
    // TODO: [FILL] confirm Trista's last name.
    name: "Trista [LASTNAME]",
    title: "Chief Financial & Operations Officer",
    blurb:
      "Runs the financial and operational backbone of the agency so the planning and buying teams can focus on the work.",
    bio:
      "[FILL] Full bio for Trista — finance and operations background, years with the firm, areas of responsibility, and any relevant credentials.",
    linkedin: "",
  },
  {
    slug: "roz-linn-finn",
    name: "Roz-Linn Finn",
    title: "Executive, Digital Marketing Strategy & Technology",
    blurb:
      "Leads digital strategy and the technology stack behind Efficiency Media's planning, buying, and measurement work.",
    bio:
      "[FILL] Full bio for Roz-Linn Finn — digital strategy background, platforms and ad-tech specialization, prior roles, and approach to integrating data with creative work.",
    linkedin: "",
  },
  {
    slug: "melanie-ivanov",
    name: "Melanie Ivanov",
    title: "VP, Director of Media Planning",
    blurb:
      "Oversees the planning practice — translating client objectives into integrated, multi-channel media strategies.",
    bio:
      "[FILL] Full bio for Melanie Ivanov — planning philosophy, categories of expertise, prior agency experience, and the work she's most proud of at Efficiency Media.",
    linkedin: "",
  },
  {
    slug: "christina-swanson",
    name: "Christina Swanson",
    title: "Digital Operations & Social Manager",
    blurb:
      "Runs day-to-day digital operations and leads paid social execution across client accounts.",
    bio:
      "[FILL] Full bio for Christina Swanson — digital ops background, platforms she manages, certifications, and time with the firm.",
    linkedin: "",
  },
  {
    slug: "josh-swanson",
    name: "Josh Swanson",
    title: "Data Analytics & Paid Media Specialist (Social & Programmatic)",
    blurb:
      "Builds the analytics, attribution, and reporting layer under Efficiency Media's social and programmatic buys.",
    bio:
      "[FILL] Full bio for Josh Swanson — analytics tooling, programmatic stack expertise, prior experience, and approach to measurement.",
    linkedin: "",
  },
  {
    slug: "jordan-louis",
    name: "Jordan Louis",
    title: "Paid Search Manager",
    blurb:
      "Owns paid search strategy and execution across client accounts — bidding, structure, and performance.",
    bio:
      "[FILL] Full bio for Jordan Louis — SEM background, platform certifications, accounts led, and approach to search.",
    linkedin: "",
  },
  {
    slug: "jessica-rhea",
    name: "Jessica Rhea",
    title: "Manager of Media Planning & Buying",
    blurb:
      "Manages planning and buying execution for a portfolio of accounts across both traditional and digital channels.",
    bio:
      "[FILL] Full bio for Jessica Rhea — accounts managed, areas of focus, planning and buying philosophy, and prior experience.",
    linkedin: "",
  },
  // TODO: [FILL] add any additional team members the client provides — copy
  // the object structure above. Optional: photo (place file in /public/team/),
  // linkedin URL.
];
