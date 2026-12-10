export interface ProjectItem {
  id: string;
  index: string;
  year: string;
  title: string;
  tagline: string;
  category: string;
  image: string;
  imageAlt: string;
  accentHex: string;
  conceptNote: string;
  summary: string;
  challenge: string;
  solution: string;
  deliverables: string[];
}

export const PORTFOLIO_HEADER = {
  index: "02",
  label: "Selected work",
  headingLine1: "Work with",
  headingLine2: "its own voice.",
  supportingCopy:
    "Four independent concepts, each showing one of our creative disciplines in practice.",
};

export const PROJECTS: ProjectItem[] = [
  {
    id: "object",
    index: "01",
    year: "2026",
    title: "OBJECT",
    tagline: "A brand for considered living.",
    category: "Brand strategy / Visual identity",
    image: "/images/portfolio/object.webp",
    imageAlt:
      "OBJECT brand identity system featuring packaging, editorial lookbook, and tactile material swatches",
    accentHex: "#C9B99F",
    conceptNote: "Fictional self-initiated concept",
    summary:
      "A considered brand identity and packaging system for an independent homeware label, balancing tactile print craft with warm editorial restraint.",
    challenge:
      "Unify ceramics, lighting, and textiles under one recognizable identity system without overpowering the quiet materiality of the objects.",
    solution:
      "Developed a modular typographic grid, custom geometric insect mark, and warm terracotta-to-stone palette applied across packaging and lookbooks.",
    deliverables: [
      "Brand positioning",
      "Visual identity & mark",
      "Packaging system",
      "Editorial lookbook",
    ],
  },
  {
    id: "pace",
    index: "02",
    year: "2026",
    title: "PACE",
    tagline: "Every mile, thoughtfully designed.",
    category: "UI/UX design / Mobile app",
    image: "/images/portfolio/pace.webp",
    imageAlt:
      "PACE mobile running application showing dashboard metrics, live route map, and split analysis",
    accentHex: "#7549E8",
    conceptNote: "Fictional self-initiated concept",
    summary:
      "A focused mobile running companion designed around glanceable telemetry, crisp route mapping, and calm post-run split analysis.",
    challenge:
      "Keep pace, elevation, and heart-rate data legible mid-stride without overwhelming runners with noisy charts.",
    solution:
      "Crafted a high-contrast dark interface with tabular numerals, focused map contours, and one-handed workout controls.",
    deliverables: [
      "iOS product design",
      "Telemetry visualization",
      "Interactive workout flows",
      "Component design system",
    ],
  },
  {
    id: "axis",
    index: "03",
    year: "2026",
    title: "AXIS",
    tagline: "Architecture, built for the web.",
    category: "Web development / Responsive website",
    image: "/images/portfolio/axis.webp",
    imageAlt:
      "AXIS architectural studio responsive website displayed across desktop browser and smartphone",
    accentHex: "#B8B5AA",
    conceptNote: "Fictional self-initiated concept",
    summary:
      "A responsive architectural showcase engineered for spatial clarity, smooth transitions, and crisp monochrome photography across desktop and mobile.",
    challenge:
      "Deliver large-format architectural imagery and structured project monographs with fast load times and zero layout shift.",
    solution:
      "Built an adaptive 12-column web architecture with responsive image sizing, keyboard-accessible navigation, and restrained motion.",
    deliverables: [
      "Responsive web engineering",
      "Performance optimization",
      "Editorial grid architecture",
      "Accessible navigation",
    ],
  },
  {
    id: "synth",
    index: "04",
    year: "2026",
    title: "SYNTH",
    tagline: "Sound, amplified across channels.",
    category: "Digital campaigns / Launch campaign",
    image: "/images/portfolio/synth.webp",
    imageAlt:
      "SYNTH electronic music festival multi-channel campaign featuring cobalt and orange wave posters and mobile story ads",
    accentHex: "#FF5E2B",
    conceptNote: "Fictional self-initiated concept",
    summary:
      "A multi-channel launch campaign for an experimental electronic music festival, spanning street posters, social carousels, and mobile story ads.",
    challenge:
      "Translate kinetic audio energy into a cohesive visual campaign that scales from large-format print to vertical mobile stories.",
    solution:
      "Created an optical wave-interference motif in cobalt blue and hot orange, paired with condensed display typography and modular social templates.",
    deliverables: [
      "Campaign art direction",
      "Print & outdoor posters",
      "Social & story ad system",
      "Motion guidelines",
    ],
  },
];
