import type { AppId } from "@/components/os/Dock";
import { projects } from "@/data/portfolio";
import { pageTexts, projectPageText, type PageId, type PageText } from "@/data/pages";

/**
 * Every shareable URL of the site. The site is one page (the desktop): a URL only says which
 * window is in front, on which tab or project. Desktop / MobileHome keep the address bar in
 * sync with the window in front, and `app/[[...path]]` opens the right one from a shared link.
 *
 * The table below is the only place a URL is written: `routeInfo` reads it from URL to window,
 * `pathFor` from window to URL. Page titles and descriptions are in data/pages.ts.
 */

export type ProfileTab = "profil" | "skills" | "stats";

/** What a URL opens. No tab means the window's first page (the profile's "À propos"). */
export type AppRoute = { app: AppId; tab?: ProfileTab; slug?: string };

type RouteEntry = { path: string; route: AppRoute; inSitemap: boolean };

/** One entry per page of data/pages.ts: TypeScript flags a page missing on either side. */
const staticRoutes = {
  accueil: { path: "/", route: { app: "profil" }, inSitemap: true },
  competences: { path: "/competences", route: { app: "profil", tab: "skills" }, inSitemap: true },
  statistiques: { path: "/statistiques", route: { app: "profil", tab: "stats" }, inSitemap: true },
  projets: { path: "/projets", route: { app: "projets" }, inSitemap: true },
  parcours: { path: "/parcours", route: { app: "parcours" }, inSitemap: true },
  certifications: { path: "/certifications", route: { app: "certifs" }, inSitemap: true },
  contact: { path: "/contact", route: { app: "contact" }, inSitemap: true },
  terminal: { path: "/terminal", route: { app: "terminal" }, inSitemap: false },
} satisfies Record<PageId, RouteEntry>;

const entries: (RouteEntry & PageText)[] = [
  ...(Object.keys(staticRoutes) as PageId[]).map((id) => ({ ...staticRoutes[id], ...pageTexts[id] })),
  ...projects.map((p) => ({
    path: `/projets/${p.slug}`,
    route: { app: "projets" as const, slug: p.slug },
    inSitemap: true,
    ...projectPageText(p),
  })),
];

/** Every path the site serves, "/" included. */
export const allPaths = entries.map((e) => e.path);

export const sitemapPaths = entries.filter((e) => e.inSitemap).map((e) => e.path);

/** What a URL opens, with its title and description. Undefined for an unknown URL. */
export function routeInfo(path: string) {
  return entries.find((e) => e.path === path);
}

/** The profile's first tab is its default page: it has no tab in the table. */
const tabOf = (r: AppRoute) => (r.tab === "profil" ? undefined : r.tab);

/**
 * The URL of a window. Null for windows that have none (the "Lisez-moi" note):
 * the address bar then keeps the previous URL.
 */
export function pathFor(route: AppRoute): string | null {
  const match = entries.find(
    (e) => e.route.app === route.app && tabOf(e.route) === tabOf(route) && e.route.slug === route.slug,
  );
  return match?.path ?? null;
}
