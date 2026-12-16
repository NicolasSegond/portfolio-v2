"use client";

import Image from "next/image";
import { personalInfo, skills, spokenLanguages, projects, timeline, featuredProjects, type Project } from "@/data/portfolio";
import { AppLink } from "@/components/os/AppLink";
import { CopyEmailButton } from "@/components/os/CopyEmailButton";
import type { ProfileTab } from "@/lib/routes";
import { ProjectCover } from "@/components/os/ProjectCover";
import { useContainerWidth } from "@/components/os/useContainerWidth";
import { GitHubIcon, LinkedInIcon } from "@/components/icons";
import { ChevronRight, Clock, Tag, HardDrive, User, Code, BarChart3, FolderGit2, Zap, Languages, Briefcase, MapPin, FileDown, Mail, ArrowRight, GraduationCap } from "lucide-react";
import { GitHubStats, useGitHubStats } from "@/components/os/GitHubStats";
import { catColors } from "@/data/tech";


/** Degrees (with their level) and real jobs — internships and the bac are left to the Parcours app.
 *  Chronological: reads as a story on the horizontal timeline, ending at Bac+5 + experience. */
const careerSummary = timeline
  .filter((t) => t.level || (t.type === "experience" && !t.year.includes("semaines")))
  .sort((x, y) => parseInt(x.year) - parseInt(y.year));

const mainProjects = featuredProjects
  .map((slug) => projects.find((p) => p.slug === slug))
  .filter((p): p is Project => Boolean(p));

const tabLabels: Record<ProfileTab, string> = { profil: "À propos", skills: "Compétences", stats: "Statistiques" };

/** `tab` is held by Desktop, which keeps it in step with the URL (/competences, /statistiques). */
export function ProfileApp({ tab = "profil" }: { tab?: ProfileTab }) {
  const { ref: containerRef, compact, width } = useContainerWidth();
  const wide = width >= 900;
  const github = useGitHubStats();

  const sidebarItems = [
    { section: "Favoris", items: [
      { id: "profil", label: "À propos", icon: <User size={14} className="text-[#3B82F6]" /> },
      { id: "skills", label: "Compétences", icon: <Code size={14} className="text-[#8B5CF6]" /> },
      { id: "stats", label: "Statistiques", icon: <BarChart3 size={14} className="text-[#22C55E]" /> },
    ]},
    { section: "Tags", items: [
      { id: "link-gh", label: "GitHub", icon: <Tag size={14} className="text-[#F97316]" />, href: personalInfo.github },
      { id: "link-li", label: "LinkedIn", icon: <Tag size={14} className="text-[#0284C7]" />, href: personalInfo.linkedin },
    ]},
  ];

  return (
    <div ref={containerRef} className="h-full flex">
      {/* Finder sidebar — hidden when compact */}
      {!compact && <div className="w-[180px] shrink-0 bg-[#1a1a28]/80 border-r border-white/[0.06] py-2 flex flex-col overflow-y-auto">
        {sidebarItems.map((group) => (
          <div key={group.section} className="mb-3">
            <p className="text-[10px] font-bold uppercase tracking-widest text-white/50 px-4 mb-1">{group.section}</p>
            {group.items.map((item) => {
              const isActive = tab === item.id;
              const className = `w-full flex items-center gap-2 px-4 py-[5px] text-[12px] transition-all ${isActive ? "bg-[#3B82F6]/20 text-white font-medium" : "text-white/50 hover:bg-white/[0.04]"}`;
              const content = (<>{item.icon}<span className="truncate">{item.label}</span></>);
              return "href" in item && item.href ? (
                <a key={item.id} href={item.href} target="_blank" rel="noopener noreferrer" className={className}>{content}</a>
              ) : (
                <AppLink key={item.id} route={{ app: "profil", tab: item.id as ProfileTab }} aria-current={isActive ? "page" : undefined} className={className}>{content}</AppLink>
              );
            })}
          </div>
        ))}
        {/* Disk info — Finder style */}
        <div className="mt-auto px-4 py-3 border-t border-white/[0.04]">
          <div className="flex items-center gap-2 text-white/50">
            <HardDrive size={12} />
            <span className="text-[10px]">Macintosh HD</span>
          </div>
        </div>
      </div>}

      {/* Toolbar */}
      <div className="flex-1 flex flex-col min-w-0">
        <div className="flex items-center gap-1 px-4 py-[6px] bg-[#28283c]/50 border-b border-white/[0.06] shrink-0 text-white/60 text-[12px]">
          <ChevronRight size={12} />
          {/* The "À propos" tab has its own h1: the name */}
          {tab === "profil" ? <span className="font-medium">{tabLabels[tab]}</span> : <h1 className="font-medium">{tabLabels[tab]}</h1>}
        </div>

        {compact && (
          <div className="flex gap-1 px-4 py-2 bg-[#1e1e2e] border-b border-white/[0.06] shrink-0">
            {(Object.keys(tabLabels) as ProfileTab[]).map((id) => (
              <AppLink key={id} route={{ app: "profil", tab: id }} aria-current={tab === id ? "page" : undefined} className={`px-3 py-1.5 rounded-lg text-[13px] font-medium transition-all ${tab === id ? "bg-[#3B82F6]/20 text-white" : "text-white/60"}`}>
                {tabLabels[id]}
              </AppLink>
            ))}
          </div>
        )}

        {/* Content */}
        <div className={`flex-1 overflow-y-auto win-scroll bg-[#1e1e2e] ${compact ? "p-4" : "p-6"}`}>
          {tab === "profil" && (
            <div className="max-w-5xl mx-auto space-y-5">
              {/* Hero — who, what, availability, CV: everything a recruiter needs at a glance */}
              <div className="bg-[#232338] rounded-2xl border border-white/[0.06] p-5 flex flex-col sm:flex-row items-center gap-4 sm:gap-6">
                <div className="relative shrink-0">
                  <div className="absolute -inset-1.5 bg-gradient-to-br from-accent via-[#EC4899] to-[#EA580C] rounded-full blur-md opacity-30" />
                  <Image src={personalInfo.photo} alt={personalInfo.name} width={112} height={112} className="relative rounded-full w-24 h-24 sm:w-28 sm:h-28 object-cover border-2 border-white/10" />
                </div>
                <div className="min-w-0 flex-1 text-center sm:text-left">
                  <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white">{personalInfo.name}</h1>
                  <p className="text-white/85 font-semibold text-base sm:text-lg">{personalInfo.headline}</p>
                  <p className="text-white/65 text-[13px] sm:text-[14px] mt-0.5">Bac+5 · {personalInfo.yearsExperience} ans d&apos;expérience en entreprise</p>
                  <p className="text-white/65 text-[13px] sm:text-[14px]">{personalInfo.openTo}</p>
                  <div className="flex items-center gap-1.5 mt-3 flex-wrap justify-center sm:justify-start">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#22C55E]/15 text-[#4ADE80] text-[12px] font-semibold">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#4ADE80]" aria-hidden="true" />{personalInfo.availability}
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/[0.07] text-white/80 text-[12px] font-medium">
                      <Briefcase size={12} aria-hidden="true" />{personalInfo.contract}
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/[0.07] text-white/80 text-[12px] font-medium">
                      <MapPin size={12} aria-hidden="true" />{personalInfo.location} · {personalInfo.relocation} · {personalInfo.remote}
                    </span>
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/[0.07] text-white/80 text-[12px] font-medium">
                      <Languages size={12} aria-hidden="true" />Anglais B2 · TOEIC 845
                    </span>
                  </div>
                  <div className="flex items-center gap-2 mt-4 flex-wrap justify-center sm:justify-start">
                    <a href="/CV.pdf" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#3B82F6] text-white text-[13px] font-semibold hover:bg-[#2563EB] transition-colors">
                      <FileDown size={14} aria-hidden="true" /> Télécharger mon CV
                    </a>
                    <a href={`mailto:${personalInfo.email}`} className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-white/[0.08] border border-white/[0.08] text-white/85 text-[13px] font-medium hover:bg-white/[0.14] transition-colors">
                      <Mail size={14} aria-hidden="true" /> Me contacter
                    </a>
                    <CopyEmailButton className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-white/[0.08] border border-white/[0.08] text-white/85 text-[13px] font-medium hover:bg-white/[0.14] transition-colors" />
                    <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-white/[0.08] border border-white/[0.08] text-white/85 text-[13px] font-medium hover:bg-white/[0.14] transition-colors">
                      <LinkedInIcon size={14} />{!compact && " LinkedIn"}
                    </a>
                    <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-white/[0.08] border border-white/[0.08] text-white/85 text-[13px] font-medium hover:bg-white/[0.14] transition-colors">
                      <GitHubIcon size={14} />{!compact && " GitHub"}
                    </a>
                  </div>
                  <div className="flex flex-wrap gap-1.5 mt-4 justify-center sm:justify-start" aria-label="Stack principale">
                    {personalInfo.mainStack.map((t) => (
                      <span key={t} className="text-[12px] font-semibold px-2.5 py-1 rounded-md bg-accent/15 text-[#C4B5FD]">{t}</span>
                    ))}
                    <AppLink route={{ app: "profil", tab: "skills" }} className="self-center text-[12px] text-[#60A5FA] hover:text-[#93C5FD] px-1.5 transition-colors">+ toutes mes compétences</AppLink>
                  </div>
                </div>
              </div>

              {/* Career: horizontal timeline when there is room, vertical list otherwise */}
              <section className="bg-white/[0.03] rounded-2xl border border-white/[0.06] p-5">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="flex items-center gap-2 text-[18px] font-bold text-white">
                    <GraduationCap size={18} className="text-[#60A5FA]" aria-hidden="true" /> Parcours
                  </h2>
                  <AppLink route={{ app: "parcours" }} className="text-[13px] text-[#60A5FA] hover:text-[#93C5FD] transition-colors">Parcours détaillé →</AppLink>
                </div>
                <ol className={wide ? "relative grid grid-cols-4 gap-4" : "relative space-y-4 pl-5"}>
                  {/* the line the dots sit on */}
                  <span aria-hidden="true" className={wide ? "absolute left-0 right-0 top-[7px] h-px bg-white/15" : "absolute left-[6px] top-1 bottom-1 w-px bg-white/15"} />
                  {careerSummary.map((t) => (
                    <li key={t.title} className="relative">
                      <span
                        aria-hidden="true"
                        className={`block w-[14px] h-[14px] rounded-full border-[3px] border-[#1e1e2e] ${t.type === "experience" ? "bg-[#F97316]" : "bg-[#3B82F6]"} ${wide ? "mb-3" : "absolute -left-5 top-1"}`}
                      />
                      <p className="text-[13px] font-semibold text-white/60">{t.year}</p>
                      <p className="text-[15px] font-bold text-white leading-snug mt-0.5">{t.title}</p>
                      <div className="flex items-center flex-wrap gap-1.5 mt-1.5">
                        {t.level ? (
                          <span className="text-[12px] font-bold px-2 py-0.5 rounded-md bg-[#3B82F6]/20 text-[#93C5FD]">{t.level}</span>
                        ) : (
                          <span className="text-[12px] font-bold px-2 py-0.5 rounded-md bg-[#F97316]/20 text-[#FDBA74]">{personalInfo.yearsExperience} ans · Alternance puis CDD</span>
                        )}
                        <span className="text-[13px] text-white/60">{t.location.split(" — ")[0]}</span>
                      </div>
                    </li>
                  ))}
                </ol>
              </section>

              {/* Main projects: big cards, click → Projects app straight on the detail page */}
              <section>
                <div className="flex items-center justify-between mb-3 px-1">
                  <h2 className="flex items-center gap-2 text-[18px] font-bold text-white">
                    <FolderGit2 size={18} className="text-[#A78BFA]" aria-hidden="true" /> Projets principaux
                  </h2>
                  <AppLink route={{ app: "projets" }} className="text-[13px] text-[#60A5FA] hover:text-[#93C5FD] transition-colors">Tous les projets ({projects.length}) →</AppLink>
                </div>
                <div className={`grid gap-4 ${wide ? "grid-cols-3" : compact ? "grid-cols-1" : "grid-cols-2"}`}>
                  {mainProjects.map((p) => (
                    <AppLink
                      key={p.slug}
                      route={{ app: "projets", slug: p.slug }}
                      className="group flex flex-col text-left rounded-2xl overflow-hidden bg-[#232338] border border-white/[0.06] hover:border-accent/50 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/30 transition-all duration-200"
                    >
                      <div className="relative aspect-video w-full overflow-hidden">
                        <ProjectCover project={p} alt="" sizes="(max-width: 768px) 100vw, 380px" className="group-hover:scale-[1.04] transition-transform duration-500" />
                      </div>
                      <div className="flex-1 flex flex-col p-4">
                        <p className="text-[11px] font-bold uppercase tracking-wider text-[#A78BFA]">{p.subtitle} <span className="text-white/45">· {p.team}</span></p>
                        <h3 className="text-[17px] font-bold text-white mt-0.5">{p.title}</h3>
                        <p className="text-[13px] text-white/65 leading-relaxed line-clamp-3 mt-1.5">{p.description}</p>
                        <div className="flex flex-wrap gap-1.5 mt-3">
                          {p.tech.slice(0, 4).map((t) => (
                            <span key={t} className="text-[11px] font-semibold px-2 py-0.5 rounded-md bg-white/[0.07] text-white/75">{t}</span>
                          ))}
                        </div>
                        <span className="mt-auto pt-3 inline-flex items-center gap-1 text-[13px] font-semibold text-[#60A5FA] group-hover:text-[#93C5FD]">
                          Voir le projet <ArrowRight size={14} aria-hidden="true" />
                        </span>
                      </div>
                    </AppLink>
                  ))}
                </div>
              </section>
            </div>
          )}

          {tab === "skills" && (
            <div className="space-y-6">
              <div className="bg-white/[0.03] rounded-xl border border-white/[0.06] overflow-hidden">
                <h2 className="px-4 py-2.5 bg-white/[0.02] border-b border-white/[0.04] text-[11px] font-bold uppercase tracking-[0.12em] text-white/55">Langues</h2>
                <ul className="p-3 flex flex-wrap gap-2">
                  {spokenLanguages.map((l) => (
                    <li key={l.name} className="text-[12px] px-3 py-1.5 rounded-lg bg-white/[0.06] text-white/65"><strong className="font-semibold text-white/90">{l.name}</strong> · {l.level}</li>
                  ))}
                </ul>
              </div>
              {Object.entries(skills).map(([cat, items]) => (
                <div key={cat} className="bg-white/[0.03] rounded-xl border border-white/[0.06] overflow-hidden">
                  <div className="px-4 py-2.5 bg-white/[0.02] border-b border-white/[0.04]">
                    <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-white/55">{cat}</p>
                  </div>
                  <div className="p-3 flex flex-wrap gap-2">
                    {items.map((s) => (
                      <span key={s} className={`text-[12px] font-semibold px-3 py-1.5 rounded-lg ${catColors[cat] ?? "bg-white/5 text-white/50"} hover:scale-105 transition-transform cursor-default`}>{s}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {tab === "stats" && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3 mb-6">
                {(() => {
                  const fmt = (n?: number) => (typeof n === "number" ? String(n) : "—");
                  return [
                    { val: fmt(github?.stats.publicRepos), label: "Repositories", icon: <FolderGit2 size={18} />, color: "text-accent bg-accent/10" },
                    { val: fmt(github?.stats.languageCount), label: "Langages utilisés", icon: <Code size={18} />, color: "text-[#EAB308] bg-[#EAB308]/10" },
                    { val: fmt(github?.totalContributions), label: "Contributions (an)", icon: <Zap size={18} />, color: "text-[#22C55E] bg-[#22C55E]/10" },
                    { val: `${personalInfo.yearsExperience} ans`, label: "Expérience", icon: <Clock size={18} />, color: "text-[#EA580C] bg-[#EA580C]/10" },
                  ];
                })().map((s) => (
                  <div key={s.label} className="bg-white/[0.03] rounded-xl border border-white/[0.06] p-5 text-center">
                    <div className={`w-10 h-10 rounded-xl ${s.color} flex items-center justify-center mx-auto mb-3`}>{s.icon}</div>
                    <p className="text-3xl font-black text-white tabular-nums">{s.val}</p>
                    <p className="text-[11px] text-white/55 font-medium mt-1">{s.label}</p>
                  </div>
                ))}
              </div>
              <GitHubStats data={github} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
