"use client";

import { useState, useMemo, useRef } from "react";
import { Lock, Plus, ChevronLeft, ChevronRight, RotateCw, ExternalLink, ArrowRight } from "lucide-react";
import Image from "next/image";
import { projects, projectCategories } from "@/data/portfolio";
import { motion, AnimatePresence } from "framer-motion";
import { ProjectDetail } from "./ProjectDetail";
import { useReportRoute } from "@/components/os/OpenAppContext";

const tagColors = ["bg-accent/15 text-accent", "bg-[#E11D48]/15 text-[#E11D48]", "bg-[#0284C7]/15 text-[#0284C7]", "bg-[#EA580C]/15 text-[#EA580C]", "bg-[#059669]/15 text-[#059669]"];

type Project = (typeof projects)[0];

const ITEMS_PER_PAGE = 6;

/** `initialSlug`: open straight on that project's detail page (e.g. from the profile summary). */
export function ProjectsApp({ initialSlug }: { initialSlug?: string | null }) {
  const [filter, setFilter] = useState("all");
  const [selected, setSelected] = useState<Project | null>(() => projects.find((p) => p.slug === initialSlug) ?? null);
  const [page, setPage] = useState(0);
  const [slideDir, setSlideDir] = useState(1);
  const scrollRef = useRef<HTMLDivElement>(null);
  useReportRoute("projets", { slug: selected?.slug });
  // Previous / next project from a detail page: start the new one at its top
  const showProject = (p: Project) => {
    setSelected(p);
    scrollRef.current?.scrollTo({ top: 0 });
  };

  const filtered = useMemo(() => filter === "all" ? projects : projects.filter((p) => p.category === filter), [filter]);
  const rest = filtered.slice(1); // first one is featured
  const totalPages = Math.ceil(rest.length / ITEMS_PER_PAGE);
  const pageItems = rest.slice(page * ITEMS_PER_PAGE, (page + 1) * ITEMS_PER_PAGE);

  const goPage = (p: number) => {
    setSlideDir(p > page ? 1 : -1);
    setPage(p);
  };
  const prev = () => { if (page > 0) goPage(page - 1); };
  const next = () => { if (page < totalPages - 1) goPage(page + 1); };

  // Reset page when filter changes
  const handleFilter = (v: string) => { setFilter(v); setPage(0); };

  return (
    <div className="h-full flex flex-col bg-[#12121f]">
      {/* Tab bar */}
      <div className="max-md:hidden flex items-center gap-1 px-2 py-[4px] bg-[#28283c] border-b border-white/[0.04] shrink-0">
        <div className="flex-1 flex items-center bg-[#1e1e30] rounded-lg px-3 py-[4px] text-[11px] text-white/50 border border-white/[0.06] gap-2">
          <div className="w-3 h-3 rounded-full bg-accent/30 shrink-0" />
          <span className="truncate">Portfolio — Projets</span>
          <span aria-hidden="true" className="ml-auto text-white/20 text-[10px]">✕</span>
        </div>
        <span aria-hidden="true" className="p-1 text-white/20"><Plus size={13} /></span>
      </div>
      {/* URL bar */}
      <div className="flex items-center gap-2 px-3 py-[5px] bg-[#232336] border-b border-white/[0.06] shrink-0 relative z-10">
        <button onClick={() => selected && setSelected(null)} disabled={!selected} aria-label="Retour à la liste des projets" className={`p-1 rounded-md ${selected ? "text-white/50 hover:bg-white/[0.06]" : "text-white/15"} transition-all`}>
          <ChevronLeft size={16} strokeWidth={2.5} />
        </button>
        <span aria-hidden="true" className="max-md:hidden p-1 rounded-md text-white/15"><ChevronRight size={16} strokeWidth={2.5} /></span>
        <div className="flex-1 max-w-2xl mx-auto flex items-center justify-center gap-2 bg-[#181828] rounded-lg px-4 py-[6px] border border-white/[0.06]">
          <Lock size={11} className="text-[#4ADE80]/60" />
          <span className="text-[12px] text-white/55 truncate font-medium">nicolassegond.fr{selected ? `/projets/${selected.slug}` : "/projets"}</span>
        </div>
        <span aria-hidden="true" className="max-md:hidden p-1 rounded-md text-white/25"><RotateCw size={14} /></span>
      </div>

      {/* Content */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto win-scroll">
        <AnimatePresence mode="wait">
          {selected ? (
            /* ── DETAIL ── */
            <motion.div key={`detail-${selected.slug}`} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }} transition={{ duration: 0.25 }} className="bg-[#12121f]">
              <ProjectDetail project={selected} onNavigate={showProject} />
            </motion.div>
          ) : (
            /* ── HOMEPAGE ── */
            <motion.div key="home" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              {/* Hero — featured project */}
              {filtered.length > 0 && (
                <button onClick={() => setSelected(filtered[0])} className="group w-full text-left relative block">
                  <div className="relative aspect-video sm:aspect-[21/9] max-h-[240px] w-full overflow-hidden">
                    <Image src={filtered[0].image} alt={filtered[0].title} fill className="object-cover group-hover:scale-[1.03] transition-transform duration-1000" sizes="(max-width: 1280px) 100vw, 1280px" />
                    <div className="absolute inset-0 bg-gradient-to-r from-[#12121f]/95 via-[#12121f]/70 to-transparent" />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#12121f] via-transparent to-transparent" />
                    <div className="absolute bottom-0 left-0 p-5 sm:p-8 max-w-md">
                      <p className="text-[10px] font-bold text-accent uppercase tracking-[0.2em] mb-2">Projet à la une</p>
                      <h2 className="text-2xl font-black text-white tracking-tight leading-tight mb-2">{filtered[0].title}</h2>
                      <p className="max-sm:hidden text-white/50 text-[13px] leading-relaxed line-clamp-2 mb-3">{filtered[0].description}</p>
                      <div className="flex flex-wrap gap-1.5 max-sm:mt-2">
                        {filtered[0].tech.slice(0, 4).map((t, i) => (<span key={t} className={`text-[10px] font-semibold px-2.5 py-0.5 rounded-full ${tagColors[i % tagColors.length]}`}>{t}</span>))}
                      </div>
                    </div>
                    <div className="absolute bottom-6 right-6 opacity-0 group-hover:opacity-100 transition-all max-md:hidden">
                      <div className="flex items-center gap-2 bg-accent text-white text-[12px] font-semibold px-4 py-2 rounded-full shadow-lg shadow-accent/30">
                        Voir le projet <ArrowRight size={14} />
                      </div>
                    </div>
                  </div>
                </button>
              )}

              {/* Section header + filters */}
              <div className="flex items-center justify-between px-4 sm:px-6 pt-5 pb-4">
                <div className="flex gap-1.5">
                  {projectCategories.map((c) => (
                    <button key={c.value} onClick={() => handleFilter(c.value)}
                      className={`px-3.5 py-1.5 rounded-full text-[11px] font-semibold transition-all ${filter === c.value ? "bg-accent text-white" : "bg-white/[0.04] text-white/55 hover:text-white/60 hover:bg-white/[0.07]"}`}
                    >{c.label}</button>
                  ))}
                </div>
                {totalPages > 1 && (
                  <span className="text-[11px] text-white/50">{page + 1} / {totalPages}</span>
                )}
              </div>

              {/* Paginated carousel */}
              <div className="relative px-4 sm:px-6 pb-6">
                {/* Cards grid — 2x2 */}
                <div className="relative overflow-hidden min-h-[300px]">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={page}
                      initial={{ opacity: 0, x: slideDir * 80 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: slideDir * -80 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3"
                    >
                      {pageItems.map((p) => (
                        <button
                          key={p.slug}
                          onClick={() => setSelected(p)}
                          className="group text-left rounded-2xl overflow-hidden border border-white/[0.06] hover:border-accent/30 transition-all duration-300 bg-[#181828]"
                        >
                          <div className="relative aspect-video overflow-hidden">
                            <Image src={p.image} alt={p.title} fill className="object-cover group-hover:scale-[1.05] transition-transform duration-700" sizes="400px" />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#181828] via-transparent to-transparent opacity-80" />
                            {/* Badge */}
                            <div className="absolute top-2 left-2">
                              <span className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-black/60 text-white/70 uppercase tracking-wider">{p.subtitle}</span>
                            </div>
                            {/* Hover CTA */}
                            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all">
                              <div className="bg-accent rounded-full p-2.5 scale-75 group-hover:scale-100 transition-transform shadow-lg shadow-accent/30">
                                <ExternalLink size={14} className="text-white" />
                              </div>
                            </div>
                          </div>
                          <div className="p-4">
                            <div className="flex items-center justify-between mb-1">
                              <h3 className="text-[14px] font-bold text-white/90 group-hover:text-accent transition-colors truncate">{p.title}</h3>
                              <span className="text-[10px] text-white/50 font-medium shrink-0 ml-2">{p.year}</span>
                            </div>
                            <p className="text-[12px] text-white/55 line-clamp-2 leading-relaxed mb-3">{p.description}</p>
                            <div className="flex flex-wrap gap-1">
                              {p.tech.slice(0, 3).map((t, ti) => (
                                <span key={t} className={`text-[10px] font-semibold px-2 py-0.5 rounded-md ${tagColors[ti % tagColors.length]}`}>{t}</span>
                              ))}
                              {p.tech.length > 3 && <span className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-white/[0.04] text-white/55">+{p.tech.length - 3}</span>}
                            </div>
                          </div>
                        </button>
                      ))}
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Navigation — arrows + dots */}
                {totalPages > 1 && (
                  <div className="flex items-center justify-center gap-3 mt-5">
                    <button
                      onClick={prev}
                      disabled={page === 0}
                      aria-label="Page précédente"
                      className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${page === 0 ? "text-white/10" : "text-white/50 hover:text-white bg-white/[0.04] hover:bg-white/[0.08]"}`}
                    >
                      <ChevronLeft size={16} />
                    </button>

                    <div className="flex items-center gap-1.5">
                      {Array.from({ length: totalPages }).map((_, i) => (
                        <button
                          key={i}
                          onClick={() => goPage(i)}
                          aria-label={`Page ${i + 1}`}
                          aria-current={i === page ? "page" : undefined}
                          className={`rounded-full transition-all duration-300 ${
                            i === page
                              ? "w-6 h-2 bg-accent"
                              : "w-2 h-2 bg-white/15 hover:bg-white/30"
                          }`}
                        />
                      ))}
                    </div>

                    <button
                      onClick={next}
                      disabled={page === totalPages - 1}
                      aria-label="Page suivante"
                      className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${page === totalPages - 1 ? "text-white/10" : "text-white/50 hover:text-white bg-white/[0.04] hover:bg-white/[0.08]"}`}
                    >
                      <ChevronRight size={16} />
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
