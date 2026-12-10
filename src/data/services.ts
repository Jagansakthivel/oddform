export type ServiceIconKey = "brand" | "uiux" | "web" | "campaigns";

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  icon: ServiceIconKey;
}

export const SERVICES_HEADER = {
  index: "01",
  label: "Our practice",
  headingLine1: "Different skills.",
  headingLine2: "One creative instinct.",
  supportingCopy: "From shaping an idea to bringing it into the world.",
};

export const SERVICES: ServiceItem[] = [
  {
    id: "brand-strategy",
    index: "01",
    title: "Brand strategy",
    description: "Distinctive positioning, identity and visual systems.",
    image: "/images/services/brand-strategy.webp",
    imageAlt:
      "Brand guidelines, logo explorations, and printed stationery arranged on a dark studio table",
    icon: "brand",
  },
  {
    id: "ui-ux-design",
    index: "02",
    title: "UI/UX design",
    description: "Interfaces that feel intuitive, expressive and human.",
    image: "/images/services/uiux-design.webp",
    imageAlt:
      "Mobile interface prototypes, wireframes, and design specifications on a studio desk",
    icon: "uiux",
  },
  {
    id: "web-development",
    index: "03",
    title: "Web development",
    description: "Accessible, responsive websites built with precision.",
    image: "/images/services/web-development.webp",
    imageAlt:
      "Code editor and corresponding responsive website preview on dual studio displays",
    icon: "web",
  },
  {
    id: "digital-campaigns",
    index: "04",
    title: "Digital campaigns",
    description: "Creative concepts that connect people with brands.",
    image: "/images/services/digital-campaigns.webp",
    imageAlt:
      "Coordinated campaign posters and digital advertising assets across print and tablet",
    icon: "campaigns",
  },
];
