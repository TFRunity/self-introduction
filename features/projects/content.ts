import type { Locale } from "@/features/portfolio/locale";

type ProjectCopy = {
  title: string;
  description: string;
  tags: string[];
};

type Project = {
  id: string;
} & (
  | { href: string; copy: Record<Locale, ProjectCopy & { linkLabel: string }> }
  | { href?: never; copy: Record<Locale, ProjectCopy & { linkLabel?: never }> }
);

export const projects: Project[] = [
  {
    id: "alkona",
    href: "https://github.com/TFRunity/clojure-demo",
    copy: {
      en: {
        title: "Alkona Healthcare System",
        description: "A regional healthcare information system. I worked on business logic and integrations.",
        tags: ["Healthcare", "Business Logic", "Integrations"],
        linkLabel: "View Clojure demo repository",
      },
      ru: {
        title: "Медицинская система Alkona",
        description: "Информационная система для регионального здравоохранения. Я работал над бизнес-логикой и интеграциями.",
        tags: ["Здравоохранение", "Бизнес-логика", "Интеграции"],
        linkLabel: "Репозиторий демопроекта на Clojure",
      },
    },
  },
  {
    id: "sto",
    href: "https://github.com/TFRunity/sto",
    copy: {
      en: {
        title: "STO Service Management",
        description: "A university project for managing automotive services, built with Go microservices.",
        tags: ["Go", "Microservices"],
        linkLabel: "View STO repository",
      },
      ru: {
        title: "Управление автосервисом STO",
        description: "Учебный проект для управления автосервисом на базе микросервисов на Go.",
        tags: ["Go", "Микросервисы"],
        linkLabel: "Репозиторий STO",
      },
    },
  },
  {
    id: "faq",
    href: "https://github.com/TFRunity/faq",
    copy: {
      en: {
        title: "FAQ Knowledge Platform",
        description: "An employee onboarding and knowledge platform with search and structured content.",
        tags: ["React", "Next.js", "Elasticsearch"],
        linkLabel: "View FAQ repository",
      },
      ru: {
        title: "База знаний FAQ",
        description: "Платформа для адаптации новых сотрудников с поиском и структурированными материалами.",
        tags: ["React", "Next.js", "Elasticsearch"],
        linkLabel: "Репозиторий FAQ",
      },
    },
  },
];
