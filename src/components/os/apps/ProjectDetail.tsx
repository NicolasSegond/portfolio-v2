"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  Activity, ArrowLeft, ArrowRight, Boxes, CalendarDays, CheckCircle2, Code2, Container, GitBranch, Globe, Mail, MessageSquareReply,
  Briefcase, GraduationCap, LayoutDashboard, Layers, Maximize2, Server, ShieldCheck, Smartphone, Sparkles, SquareTerminal,
  Lightbulb, PlayCircle, Target, UserRound, Users, Workflow, X,
} from "lucide-react";
import { projects, type Project } from "@/data/portfolio";
import { AppLink } from "@/components/os/AppLink";
import { ProjectCover } from "@/components/os/ProjectCover";
import { catColors, groupTech } from "@/data/tech";

/** Picks an icon for a feature line from its wording (first match wins). */
const featureIcons: [RegExp, React.ReactNode][] = [
  [/assisté par ia/i, <Sparkles key="ai" size={18} />],
  [/epic|user stor|refinement/i, <Users key="u" size={18} />],
  [/e-mail/i, <Mail key="e" size={18} />],
  [/réponse aux avis/i, <MessageSquareReply key="r" size={18} />],
  [/kafka|event|asynchrone|synchronisation/i, <Workflow key="w" size={18} />],
  [/auth|oauth|keycloak|jwt|token|rôle|sécuris/i, <ShieldCheck key="s" size={18} />],
  [/monitoring|prometheus|grafana/i, <Activity key="a" size={18} />],
  [/ci\/cd|github actions|tests/i, <GitBranch key="g" size={18} />],
  [/kubernetes|docker|déploiement/i, <Container key="c" size={18} />],
  [/mobile|android|flutter|déplacement/i, <Smartphone key="m" size={18} />],
  [/terminal/i, <SquareTerminal key="t" size={18} />],
  [/api|gateway|traefik/i, <Server key="v" size={18} />],
  [/dashboard|statistique|comptable|admin/i, <LayoutDashboard key="d" size={18} />],
  [/animation|interface|design|fenêtre|navigation/i, <Sparkles key="k" size={18} />],
];
const iconFor = (text: string) => featureIcons.find(([re]) => re.test(text))?.[1] ?? <CheckCircle2 size={18} />;

/** How many features get a highlight card; the rest go to a compact "Et aussi" list. */
const HIGHLIGHTS = 4;

/**
 * A project as a short case study: key facts, the stake, what I did, the architecture,
 * the stack by category, then previous / next project.
 */
export function ProjectDetail({ project }: { project: Project }) {
  const [zoom, setZoom] = useState(false);
  const idx = projects.findIndex((p) => p.slug === project.slug);
  const prev = projects[(idx - 1 + projects.length) % projects.length];
  const next = projects[(idx + 1) % projects.length];
  // "Développeur fullstack — conception de …": short title for the facts bar, the rest as prose
  const [roleTitle, ...roleRest] = project.details.role.split(" — ");
  const roleText = roleRest.join(" — ");
  const highlights = project.details.features.slice(0, HIGHLIGHTS);
  const more = project.details.features.slice(HIGHLIGHTS);
  const arch = project.architecture;

  const sectionTitle = (icon: React.ReactNode, text: string) => (
    <h2 className="flex items-center gap-2 text-[18px] font-bold text-white mb-3">
      <span className="text-[#A78BFA]">{icon}</span>{text}
    </h2>
  );

  return (
    <article className="pb-10">
      {/* Hero: big image, opens full screen */}
      <div className="group relative w-full aspect-video sm:aspect-[21/9] max-h-[320px] overflow-hidden">
        <ProjectCover project={project} alt={project.title} sizes="(max-width: 1280px) 100vw, 1280px" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#12121f] via-[#12121f]/40 to-transparent" />
        {project.image && (
          <button onClick={() => setZoom(true)} aria-label="Agrandir l'image" className="absolute inset-0 w-full cursor-pointer">
            <span className="absolute top-3 right-3 p-2 rounded-full bg-black/50 text-white/80 opacity-0 group-hover:opacity-100 max-md:opacity-100 transition-opacity">
              <Maximize2 size={14} />
            </span>
          </button>
        )}
      </div>

      <div className="max-w-4xl mx-auto px-5 sm:px-8 -mt-16 relative space-y-7">
        {/* Title + actions */}
        <header>
          <p className="text-[12px] font-bold text-[#A78BFA] uppercase tracking-widest">{project.subtitle}</p>
          <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-white mt-1">{project.title}</h1>
          <p className="text-white/75 text-[15px] leading-relaxed mt-2 max-w-3xl">{project.description}</p>
          <div className="flex flex-wrap gap-2 mt-4">
            {project.repo && (
              <a href={project.repo} target="_blank" rel="noopener noreferrer" className="max-sm:flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg bg-white/[0.08] border border-white/[0.1] text-[13px] font-semibold text-white/85 hover:text-white hover:bg-white/[0.14] transition-all">
                <Code2 size={15} /> Code source
              </a>
            )}
            {project.demo && (
              <a href={project.demo} target="_blank" rel="noopener noreferrer" className="max-sm:flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-lg bg-accent text-[13px] font-semibold text-white hover:bg-accent/85 transition-all">
                <Globe size={15} /> Voir le site
              </a>
            )}
            {!project.repo && !project.demo && <span className="text-[12px] text-white/50 italic">Code non publié ({project.category === "pro" ? "projet d'entreprise" : "projet scolaire"})</span>}
          </div>
        </header>

        {/* Key facts */}
        <dl className="grid grid-cols-2 lg:grid-flow-col lg:auto-cols-fr lg:grid-cols-none gap-px rounded-xl overflow-hidden border border-white/[0.08] bg-white/[0.08]">
          {[
            ...(project.year ? [{ icon: <CalendarDays size={16} />, label: "Année", value: project.year }] : []),
            { icon: project.category === "pro" ? <Briefcase size={16} /> : <GraduationCap size={16} />, label: "Cadre", value: project.frame },
            { icon: <Users size={16} />, label: "Équipe", value: project.team },
            { icon: <UserRound size={16} />, label: "Mon rôle", value: roleTitle },
          ].map((f) => (
            <div key={f.label} className="bg-[#181828] px-4 py-3 flex items-center gap-3">
              <span className="text-white/45 shrink-0">{f.icon}</span>
              <div className="min-w-0">
                <dt className="text-[11px] uppercase tracking-wider text-white/50 font-semibold">{f.label}</dt>
                <dd className="text-[14px] font-semibold text-white/90 first-letter:uppercase">{f.value}</dd>
              </div>
            </div>
          ))}
        </dl>

        {project.video && (
          <section>
            {sectionTitle(<PlayCircle size={18} />, "Démo en vidéo")}
            {/* Nothing is downloaded before the visitor presses play. No audio track, so no captions. */}
            <video controls muted playsInline preload="none" poster={project.image} className="w-full aspect-video rounded-xl border border-white/[0.08] bg-black" aria-label={`Démonstration de ${project.title}, sans son`}>
              <source src={project.video} type="video/mp4" />
            </video>
          </section>
        )}

        {/* The stake */}
        <section>
          {sectionTitle(<Target size={18} />, "L'enjeu")}
          <p className="text-white/75 text-[15px] leading-relaxed">{project.details.context}</p>
        </section>

        {/* What I did: role in prose, then highlight cards, then the remaining features */}
        <section>
          {sectionTitle(<Layers size={18} />, "Ce que j'ai fait")}
          {roleText && <p className="text-white/75 text-[15px] leading-relaxed mb-4 first-letter:uppercase">{roleText}</p>}
          <div className="grid sm:grid-cols-2 gap-3">
            {highlights.map((f) => (
              <div key={f} className="flex items-start gap-3 p-4 rounded-xl bg-white/[0.04] border border-white/[0.07]">
                <span className="w-9 h-9 rounded-lg bg-accent/15 text-[#C4B5FD] flex items-center justify-center shrink-0">{iconFor(f)}</span>
                <p className="text-[14px] text-white/85 leading-snug pt-0.5">{f}</p>
              </div>
            ))}
          </div>
          {more.length > 0 && (
            <>
              <p className="text-[12px] font-bold uppercase tracking-wider text-white/50 mt-5 mb-2">Et aussi</p>
              <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-2">
                {more.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-[13px] text-white/70 leading-snug">
                    <CheckCircle2 size={14} className="text-[#22C55E] mt-0.5 shrink-0" aria-hidden="true" />{f}
                  </li>
                ))}
              </ul>
            </>
          )}
        </section>

        {/* Architecture: request path, left → right (top → bottom on phones) */}
        {arch && (
          <section>
            {sectionTitle(<Boxes size={18} />, "Architecture")}
            <div className="rounded-2xl border border-white/[0.08] bg-[#151524] p-4">
              <ol className="flex flex-col sm:flex-row sm:items-stretch gap-2">
                {arch.flow.map((step, i) => (
                  <li key={step.title} className="contents">
                    {i > 0 && !arch.independent && (
                      <span aria-hidden="true" className="self-center text-white/35 sm:rotate-0 rotate-90">
                        <ArrowRight size={18} />
                      </span>
                    )}
                    <div className="flex-1 min-w-0 rounded-xl bg-white/[0.04] border border-white/[0.08] p-3">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-[#A78BFA] mb-1.5">{step.title}</p>
                      <ul className="space-y-1">
                        {step.items.map((it) => <li key={it} className="text-[13px] text-white/85 leading-snug">{it}</li>)}
                      </ul>
                    </div>
                  </li>
                ))}
              </ol>
              {arch.cross && (
                <div className="mt-3 rounded-xl border border-dashed border-white/[0.15] px-3 py-2.5 flex flex-wrap items-center gap-x-3 gap-y-1">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-white/55">{arch.cross.title}</span>
                  {arch.cross.items.map((it) => <span key={it} className="text-[13px] text-white/75">{it}</span>)}
                </div>
              )}
            </div>
          </section>
        )}

        {/* What the project taught me */}
        <section>
          {sectionTitle(<Lightbulb size={18} />, "Ce que j'en retiens")}
          <ul className="space-y-2">
            {project.learnings.map((l) => (
              <li key={l} className="flex items-start gap-3 p-3 rounded-xl bg-[#EAB308]/[0.06] border border-[#EAB308]/15">
                <Lightbulb size={16} className="text-[#FACC15] mt-0.5 shrink-0" aria-hidden="true" />
                <span className="text-[14px] text-white/85 leading-snug">{l}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Stack by category, same colors as the Skills tab */}
        <section>
          {sectionTitle(<Code2 size={18} />, "Stack")}
          <div className="space-y-2">
            {groupTech(project.tech).map(([cat, items]) => (
              <div key={cat} className="flex flex-wrap items-center gap-2">
                <span className="w-24 shrink-0 text-[12px] font-semibold text-white/55">{cat === "Languages" ? "Langages" : cat}</span>
                {items.map((t) => (
                  <span key={t} className={`text-[12px] font-semibold px-2.5 py-1 rounded-md ${catColors[cat] ?? "bg-white/[0.07] text-white/75"}`}>{t}</span>
                ))}
              </div>
            ))}
          </div>
        </section>

        {/* Previous / next */}
        <nav aria-label="Autres projets" className="grid grid-cols-2 gap-3 pt-2">
          {[{ p: prev, dir: "prev" as const }, { p: next, dir: "next" as const }].map(({ p, dir }) => (
            <AppLink
              key={dir}
              route={{ app: "projets", slug: p.slug }}
              className={`group flex items-center gap-3 p-3 rounded-xl bg-white/[0.04] border border-white/[0.07] hover:border-accent/40 hover:bg-white/[0.07] transition-all ${dir === "next" ? "flex-row-reverse text-right" : "text-left"}`}
            >
              {dir === "prev" ? <ArrowLeft size={16} className="shrink-0 text-white/50" /> : <ArrowRight size={16} className="shrink-0 text-white/50" />}
              <div className="min-w-0">
                <p className="text-[11px] text-white/50">{dir === "prev" ? "Projet précédent" : "Projet suivant"}</p>
                <p className="text-[14px] font-semibold text-white/90 truncate">{p.title}</p>
              </div>
            </AppLink>
          ))}
        </nav>
      </div>

      {zoom && project.image && <ImageZoom src={project.image} alt={project.title} onClose={() => setZoom(false)} />}
    </article>
  );
}

/** Project image over the whole app, uncropped. Closes on ✕, click or Escape. */
function ImageZoom({ src, alt, onClose }: { src: string; alt: string; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div role="dialog" aria-modal="true" aria-label={alt} onClick={onClose} className="fixed inset-0 z-[400] bg-black/90 flex items-center justify-center p-4">
      <button onClick={onClose} aria-label="Fermer" className="absolute top-4 right-4 p-2 rounded-full bg-white/10 text-white hover:bg-white/20 z-10">
        <X size={20} />
      </button>
      <div className="relative w-full h-full max-w-6xl">
        <Image src={src} alt={alt} fill className="object-contain" sizes="100vw" />
      </div>
    </div>
  );
}
