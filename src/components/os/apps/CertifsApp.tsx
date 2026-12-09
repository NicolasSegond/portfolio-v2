"use client";

import Image from "next/image";
import { certifications } from "@/data/portfolio";
import { Search, SlidersHorizontal, Grid3x3, LayoutList, Heart, Award } from "lucide-react";
import { useState } from "react";
import { useContainerWidth } from "@/components/os/useContainerWidth";

const sourceFilters = [
  { id: "all", label: "Toutes", emoji: "🏷️" },
  { id: "LinkedIn", label: "LinkedIn", emoji: "🎓" },
  { id: "Pix", label: "Pix", emoji: "🔐" },
] as const;

type SourceFilter = (typeof sourceFilters)[number]["id"];

export function CertifsApp() {
  const [view, setView] = useState<"grid" | "list">("grid");
  const [source, setSource] = useState<SourceFilter>("all");
  const shown = source === "all" ? certifications : certifications.filter((c) => c.source.startsWith(source));
  const { ref: containerRef, compact } = useContainerWidth();

  return (
    <div ref={containerRef} className="h-full flex bg-[#1e1e2e]">
      {/* Photos sidebar */}
      {!compact && <div className="w-[170px] shrink-0 bg-[#1a1a28] border-r border-white/[0.06] flex flex-col py-2">
        <p className="text-[10px] font-bold uppercase tracking-widest text-white/50 px-4 mb-1">Photothèque</p>
        {sourceFilters.map((f) => (
          <button
            key={f.id}
            onClick={() => setSource(f.id)}
            aria-pressed={source === f.id}
            className={`w-full flex items-center gap-2.5 px-4 py-[5px] text-[12px] font-medium transition-all ${source === f.id ? "bg-[#3B82F6]/15 text-white" : "text-white/55 hover:bg-white/[0.04]"}`}
          >
            <span className="text-[13px]" aria-hidden="true">{f.emoji}</span> {f.label}
          </button>
        ))}

        <p className="text-[10px] font-bold uppercase tracking-widest text-white/50 px-4 mb-1 mt-6">Albums</p>
        <span className="w-full flex items-center gap-2.5 px-4 py-[5px] text-[12px] font-medium text-white/55">
          <Heart size={13} className="text-[#EF4444]" aria-hidden="true" /> Favoris
        </span>
      </div>}

      {/* Content */}
      <div className="flex-1 flex flex-col">
        {/* Photos toolbar */}
        <div className="flex items-center justify-between px-4 py-[6px] bg-[#28283c]/50 border-b border-white/[0.06] shrink-0">
          <div className="flex items-center gap-2">
            <button onClick={() => setView("grid")} aria-label="Affichage en grille" aria-pressed={view === "grid"} className={`p-1.5 rounded-md transition-all ${view === "grid" ? "bg-white/10 text-white/70" : "text-white/50 hover:text-white/75"}`}>
              <Grid3x3 size={14} />
            </button>
            <button onClick={() => setView("list")} aria-label="Affichage en liste" aria-pressed={view === "list"} className={`p-1.5 rounded-md transition-all ${view === "list" ? "bg-white/10 text-white/70" : "text-white/50 hover:text-white/75"}`}>
              <LayoutList size={14} />
            </button>
          </div>
          <h2 className="text-[12px] font-semibold text-white/50">
            {shown.length} certification{shown.length > 1 ? "s" : ""}
          </h2>
          <div className="flex items-center gap-2">
            <span aria-hidden="true" className="p-1.5 rounded-md text-white/25"><SlidersHorizontal size={14} /></span>
            <div aria-hidden="true" className="flex items-center gap-1.5 bg-white/[0.05] rounded-lg px-2.5 py-[4px]">
              <Search size={11} className="text-white/50" />
              <span className="text-[11px] text-white/50">Rechercher</span>
            </div>
          </div>
        </div>

        {/* Photos grid / list */}
        <div className="flex-1 overflow-y-auto win-scroll p-4">
          {view === "grid" ? (
            <div className="max-w-3xl mx-auto grid gap-4 p-1" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))" }}>
              {shown.map((c) => (
                <div key={c.name} className="group cursor-pointer bg-white/[0.03] rounded-2xl border border-white/[0.06] overflow-hidden hover:border-[#3B82F6]/40 hover:bg-white/[0.05] transition-all">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image src={c.image} alt={c.name} fill className="object-cover group-hover:scale-105 transition-transform duration-500" sizes="280px" />
                    {/* Source badge */}
                    <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-full bg-black/60 text-[10px] font-medium text-white/80 border border-white/10">
                      {c.source}
                    </span>
                    {/* Hover overlay */}
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/25 transition-colors flex items-center justify-center">
                      <div className="opacity-0 group-hover:opacity-100 transition-opacity bg-black/60 rounded-lg px-3.5 py-1.5 text-[11px] text-white font-medium border border-white/10">
                        Voir
                      </div>
                    </div>
                  </div>
                  <div className="px-3.5 py-3 flex items-center gap-2.5">
                    <span className="w-7 h-7 rounded-lg bg-[#3B82F6]/15 flex items-center justify-center shrink-0">
                      <Award size={14} className="text-[#60A5FA]" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[13px] font-semibold text-white/80 truncate">{c.name}</p>
                      <p className="text-[10px] text-white/55 truncate">{c.source}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-1">
              {shown.map((c) => (
                <div key={c.name} className="flex items-center gap-4 p-2 rounded-lg hover:bg-white/[0.04] transition-colors">
                  <div className="relative w-16 h-12 rounded-md overflow-hidden shrink-0 border border-white/[0.06]">
                    <Image src={c.image} alt={c.name} fill className="object-cover" sizes="80px" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[13px] font-semibold text-white/80 truncate">{c.name}</p>
                    <p className="text-[11px] text-white/55">{c.source}</p>
                  </div>
                  <span className="text-[10px] text-white/50 shrink-0">Certification</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
