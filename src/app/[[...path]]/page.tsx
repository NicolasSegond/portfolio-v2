import { existsSync } from "node:fs";
import { join } from "node:path";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Desktop } from "@/components/os/Desktop";
import { allPaths, routeInfo } from "@/lib/routes";
import { projects } from "@/data/portfolio";

/**
 * One page for the whole site: every URL renders the desktop, with the window the URL names
 * in front (see lib/routes.ts). Paths are all known at build time; anything else is a 404.
 */
export const dynamicParams = false;

export function generateStaticParams() {
  return allPaths.map((p) => ({ path: p === "/" ? [] : p.slice(1).split("/") }));
}

function toPath(segments: string[] | undefined) {
  return "/" + (segments ?? []).join("/");
}

export async function generateMetadata({ params }: PageProps<"/[[...path]]">): Promise<Metadata> {
  const path = toPath((await params).path);
  const info = routeInfo(path);
  if (!info) return {};
  const { title, description } = info;
  // A project shares its screenshot, 1200×630 JPG in public/og/projets/<slug>.jpg (LinkedIn and
  // others don't take WebP); every other page, or a project without one, shares the desktop.
  const project = info.route.slug ? projects.find((p) => p.slug === info.route.slug) : undefined;
  const hasShot = project && existsSync(join(process.cwd(), "public/og/projets", `${project.slug}.jpg`));
  const images = [project && hasShot
    ? { url: `/og/projets/${project.slug}.jpg`, width: 1200, height: 630, alt: `${project.title} — ${project.subtitle}` }
    : { url: "/og/portfolio.png", width: 1200, height: 630, alt: "Portfolio interactif de Nicolas Segond, développeur fullstack, présenté comme un bureau macOS" }];

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", locale: "fr_FR", siteName: "Nicolas Segond", url: path, title, description, images },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

export default async function Page({ params }: PageProps<"/[[...path]]">) {
  const info = routeInfo(toPath((await params).path));
  if (!info) notFound();
  return <Desktop initialRoute={info.route} />;
}
