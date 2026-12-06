type Project = {
  title: string;
  description: string;
  id: string;
  tags: string[];
  link?: { href: string; label: string };
};

export const projects: Project[] = [
  {
    id: "alkona",
    title: "Alkona Healthcare System",
    description: "A regional healthcare information system. I worked on business logic and integrations.",
    tags: ["Healthcare", "Business Logic", "Integrations"],
    link: { href: "https://github.com/TFRunity/clojure-demo", label: "View Clojure demo repository" },
  },
  {
    id: "sto",
    title: "STO Service Management",
    description: "A university project for managing automotive services, built with Go microservices.",
    tags: ["Go", "Microservices"],
    link: { href: "https://github.com/TFRunity/sto", label: "View STO repository" },
  },
  {
    id: "faq",
    title: "FAQ Knowledge Platform",
    description: "An employee onboarding and knowledge platform with search and structured content.",
    tags: ["React", "Next.js", "Elasticsearch"],
    link: { href: "https://github.com/TFRunity/faq", label: "View FAQ repository" },
  },
];
