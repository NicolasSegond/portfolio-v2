import { existsSync } from "node:fs";
import { join } from "node:path";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Desktop } from "@/components/os/Desktop";
import { allPaths, routeInfo } from "@/lib/routes";
import { personalInfo, projects, spokenLanguages } from "@/data/portfolio";
import { siteUrl } from "@/lib/site";

/**
 * One page for the whole site: every URL renders the desktop, with the window the URL names
 * in front (see lib/routes.ts). Paths are all known at build time; anything else is a 404.
 */
export const dynamicParams = false;

export function generateStaticParams() {
  return allPaths.map((p) => ({ path: p === "/" ? [] : p.slice(1).split("/") }));
}

/** Structured data for search engines: who this site is about. */
const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: personalInfo.name,
  jobTitle: personalInfo.title,
  url: siteUrl,
  image: `${siteUrl}${personalInfo.photo}`,
  email: `mailto:${personalInfo.email}`,
  sameAs: [personalInfo.linkedin, personalInfo.github],
  alumniOf: { "@type": "CollegeOrUniversity", name: "CESI" },
  knowsAbout: personalInfo.mainStack,
  knowsLanguage: spokenLanguages.map((l) => l.name),
};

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
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c") }}
      />
      <Desktop initialRoute={info.route} />
    </>
  );
}
