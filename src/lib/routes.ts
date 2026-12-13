import type { AppId } from "@/components/os/Dock";
import { personalInfo, projects } from "@/data/portfolio";

/**
 * Every shareable URL of the site. The site is one page (the desktop): a URL only says which
 * window is in front, on which tab or project. Desktop / MobileHome keep the address bar in
 * sync with the window in front, and `app/[[...path]]` opens the right one from a shared link.
 */

export type ProfileTab = "profil" | "skills" | "stats";

/** What a URL opens. */
export type AppRoute = { app: AppId; tab?: ProfileTab; slug?: string };

type RouteInfo = { route: AppRoute; title: string; description: string; inSitemap: boolean };

const fullName = personalInfo.name;

const staticRoutes: Record<string, RouteInfo> = {
  "/": {
    route: { app: "profil", tab: "profil" },
    title: `${fullName} — ${personalInfo.title}`,
    description: `Portfolio interactif de ${fullName}, développeur fullstack (React, Next.js, Symfony, microservices). Projets, parcours, certifications et contact.`,
    inSitemap: true,
  },
  "/competences": {
    route: { app: "profil", tab: "skills" },
    title: `Compétences — ${fullName}`,
    description: `Les compétences techniques de ${fullName} : ${personalInfo.mainStack.join(", ")}, microservices, DevOps et monitoring.`,
    inSitemap: true,
  },
  "/statistiques": {
    route: { app: "profil", tab: "stats" },
    title: `Statistiques GitHub — ${fullName}`,
    description: `Activité GitHub de ${fullName} : contributions, dépôts et langages utilisés.`,
    inSitemap: true,
  },
  "/projets": {
    route: { app: "projets" },
    title: `Projets — ${fullName}`,
    description: `Les projets de ${fullName} présentés en études de cas : contexte, architecture, rôle et apprentissages.`,
    inSitemap: true,
  },
  "/parcours": {
    route: { app: "parcours" },
    title: `Parcours — ${fullName}`,
    description: `Formations et expériences de ${fullName}, du BTS SIO au Mastère MAALSI en alternance.`,
    inSitemap: true,
  },
  "/certifications": {
    route: { app: "certifs" },
    title: `Certifications — ${fullName}`,
    description: `Les certifications obtenues par ${fullName}.`,
    inSitemap: true,
  },
  "/contact": {
    route: { app: "contact" },
    title: `Contact — ${fullName}`,
    description: `Contacter ${fullName} : ${personalInfo.availability.toLowerCase()}, ${personalInfo.contract}, ${personalInfo.location}.`,
    inSitemap: true,
  },
  "/terminal": {
    route: { app: "terminal" },
    title: `Terminal — ${fullName}`,
    description: `Le terminal interactif du portfolio de ${fullName}.`,
    inSitemap: false,
  },
};

const projectRoutes: Record<string, RouteInfo> = Object.fromEntries(
  projects.map((p) => [
    `/projets/${p.slug}`,
    {
      route: { app: "projets", slug: p.slug },
      title: `${p.title} — ${p.subtitle} · ${fullName}`,
      description: p.description,
      inSitemap: true,
    },
  ]),
);

const allRoutes: Record<string, RouteInfo> = { ...staticRoutes, ...projectRoutes };

/** Every path the site serves, "/" included. */
export const allPaths = Object.keys(allRoutes);

export const sitemapPaths = allPaths.filter((p) => allRoutes[p].inSitemap);

export function routeInfo(path: string): RouteInfo | undefined {
  return allRoutes[path];
}

/**
 * The URL of a window. Null for windows that have none (the "Lisez-moi" note):
 * the address bar then keeps the previous URL.
 */
export function pathFor(route: AppRoute): string | null {
  switch (route.app) {
    case "profil":
      return route.tab === "skills" ? "/competences" : route.tab === "stats" ? "/statistiques" : "/";
    case "projets":
      return route.slug ? `/projets/${route.slug}` : "/projets";
    case "parcours":
      return "/parcours";
    case "certifs":
      return "/certifications";
    case "contact":
      return "/contact";
    case "terminal":
      return "/terminal";
    default:
      return null;
  }
}
