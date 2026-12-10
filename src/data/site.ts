export const SITE_META = {
  name: "oddform.",
  description:
    "ODDFORM is an independent creative studio building brand identities, UI/UX design, web development, and digital campaigns with a distinct point of view.",
};

export const NAV_LINKS = [
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "Studio", href: "#contact" },
] as const;

export const HERO_CONTENT = {
  eyebrow: "Independent design studio",
  headlineLine1: "Make the familiar",
  headlineLine2: "feel unexpected.",
  supportingCopy:
    "We build identities and digital experiences with a point of view.",
  ctaLabel: "Explore selected work",
  ctaHref: "#work",
  bottomLeft: "Design with intent. Built with care.",
  bottomRight: "Brand, digital & culture",
};

export const CONTACT_CONTENT = {
  index: "03",
  label: "Get in touch",
  headingLine1: "Have an idea?",
  headingLine2: "Let’s make it real.",
  supportingCopy:
    "Tell us a little about what you have in mind. We partner closely with founders and creative teams from early positioning to launch.",
  highlights: [
    "Senior-led craft from strategy through production code",
    "Intentional, low-volume partnerships each quarter",
    "Direct collaboration with zero handoff layers",
  ],
  availability: "Currently taking projects for Q1 2027",
  email: "studio@oddform.design",
  scopeOptions: [
    "Brand strategy",
    "UI/UX design",
    "Web development",
    "Digital campaign",
  ] as const,
  submitLabel: "Start the conversation",
  demoDisclosure: "Demo enquiry — no server submission.",
  confirmation: {
    label: "Demo confirmation",
    heading: "Enquiry prepared.",
    body: "This is a frontend demonstration only — your message has not been sent to a server.",
    resetLabel: "Send another enquiry",
  },
};

export const FOOTER_CONTENT = {
  eyebrow: "Independent by design.",
  headlineLine1: "Made with intent.",
  headlineLine2: "Never ordinary.",
  links: [
    { label: "Selected work", href: "#work" },
    { label: "Our practice", href: "#services" },
    { label: "Get in touch", href: "#contact" },
  ] as const,
  wordmarkBase: "oddform",
  copyright: "© 2026 Oddform. Independent creative studio.",
  disciplines: "Brand strategy, UI/UX design, web development & digital campaigns.",
  backToTop: "Back to top",
};
