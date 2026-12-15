import { personalInfo, projects } from "./portfolio";

/**
 * Title and description of each page, for the browser tab, search engines and share previews.
 * Which window each page opens, and its URL, is in lib/routes.ts.
 */

export type PageText = { title: string; description: string };

const name = personalInfo.name;

export const pageTexts = {
  accueil: {
    title: `${name} — ${personalInfo.title}`,
    description: `Portfolio interactif de ${name}, développeur fullstack (React, Next.js, Symfony, microservices). Projets, parcours, certifications et contact.`,
  },
  competences: {
    title: `Compétences — ${name}`,
    description: `Les compétences techniques de ${name} : ${personalInfo.mainStack.join(", ")}, microservices, DevOps et monitoring.`,
  },
  statistiques: {
    title: `Statistiques GitHub — ${name}`,
    description: `Activité GitHub de ${name} : contributions, dépôts et langages utilisés.`,
  },
  projets: {
    title: `Projets — ${name}`,
    description: `Les projets de ${name} présentés en études de cas : contexte, architecture, rôle et apprentissages.`,
  },
  parcours: {
    title: `Parcours — ${name}`,
    description: `Formations et expériences de ${name}, du BTS SIO au Mastère MAALSI en alternance.`,
  },
  certifications: {
    title: `Diplômes et certifications — ${name}`,
    description: `Les diplômes de ${name}, du BTS SIO au Mastère MAALSI (Bac+5), et ses formations complémentaires.`,
  },
  contact: {
    title: `Contact — ${name}`,
    description: `Contacter ${name} : ${personalInfo.availability.toLowerCase()}, ${personalInfo.contract}, ${personalInfo.location}.`,
  },
  terminal: {
    title: `Terminal — ${name}`,
    description: `Le terminal interactif du portfolio de ${name}.`,
  },
} satisfies Record<string, PageText>;

export type PageId = keyof typeof pageTexts;

/** A project's page: its own title and description. */
export function projectPageText(project: (typeof projects)[number]): PageText {
  return { title: `${project.title} — ${project.subtitle} · ${name}`, description: project.description };
}
