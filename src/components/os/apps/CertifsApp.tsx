"use client";

import Image from "next/image";
import { certifications, timeline, toeic } from "@/data/portfolio";
import { Award, BookOpen, GraduationCap, Headphones, Languages, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useContainerWidth } from "@/components/os/useContainerWidth";

const filters = [
  { id: "all", label: "Tout", icon: "🏷️" },
  { id: "degrees", label: "Diplômes", icon: "🎓" },
  { id: "courses", label: "Certifications", icon: "📜" },
] as const;

type Filter = (typeof filters)[number]["id"];
type Cert = (typeof certifications)[number];

/** Degrees after the bac, highest first. */
const degrees = timeline.filter((t) => t.level).reverse();

/** Degrees first and large, then the TOEIC score; short online courses below, as a complement. */
export function CertifsApp() {
  const [filter, setFilter] = useState<Filter>("all");
  const [opened, setOpened] = useState<Cert | null>(null);
  const { ref: containerRef, compact } = useContainerWidth();

  return (
    <div ref={containerRef} className="relative h-full flex bg-[#1e1e2e]">
      {/* Photos sidebar */}
      {!compact && <div className="w-[180px] shrink-0 bg-[#1a1a28] border-r border-white/[0.06] flex flex-col py-2">
        <p className="text-[10px] font-bold uppercase tracking-widest text-white/50 px-4 mb-1">Photothèque</p>
        {filters.map((f) => (
          <button
            key={f.id}
            onClick={() => setFilter(f.id)}
            aria-pressed={filter === f.id}
            className={`w-full flex items-center gap-2.5 px-4 py-[5px] text-[12px] font-medium transition-all ${filter === f.id ? "bg-[#3B82F6]/15 text-white" : "text-white/55 hover:bg-white/[0.04]"}`}
          >
            <span className="text-[13px]" aria-hidden="true">{f.icon}</span> {f.label}
          </button>
        ))}
      </div>}

      <div className="flex-1 min-w-0 flex flex-col">
        <div className="px-4 py-[9px] bg-[#28283c]/50 border-b border-white/[0.06] shrink-0">
          <h1 className="text-[12px] font-semibold text-white/60">Diplômes et certifications</h1>
        </div>

        {/* Filter: in the sidebar on desktop, as pills when compact (phones) */}
        {compact && (
          <div className="flex gap-1.5 px-4 py-2 border-b border-white/[0.06] shrink-0 overflow-x-auto">
            {filters.map((f) => (
              <button
                key={f.id}
                onClick={() => setFilter(f.id)}
                aria-pressed={filter === f.id}
                className={`shrink-0 px-3 py-1.5 rounded-full text-[13px] font-medium transition-all ${filter === f.id ? "bg-[#3B82F6] text-white" : "bg-white/[0.06] text-white/65"}`}
              >
                {f.label}
              </button>
            ))}
          </div>
        )}

        <div className="flex-1 min-h-0 overflow-y-auto win-scroll p-5">
          <div className="max-w-3xl mx-auto space-y-7">
            {filter !== "courses" && (
              <section>
                <h2 className="flex items-center gap-2 text-[18px] font-bold text-white mb-3">
                  <GraduationCap size={18} className="text-[#60A5FA]" aria-hidden="true" /> Diplômes
                </h2>
                {/* Highest degree on its own row, the others side by side when there is room, without
                    their description (it is in Parcours): the TOEIC card then shows without scrolling */}
                <ul className={`grid gap-3 ${compact ? "" : "grid-cols-2"}`}>
                  {degrees.map((d, i) => (
                    <li key={d.title} className={`${i === 0 && !compact ? "col-span-2" : ""} flex gap-4 p-4 rounded-2xl bg-[#232338] border border-white/[0.06]`}>
                      <span className="shrink-0 w-[68px] h-[68px] rounded-xl bg-gradient-to-br from-[#3B82F6] to-[#7C3AED] text-white text-[15px] font-black flex items-center justify-center">{d.level}</span>
                      <div className="min-w-0">
                        <h3 className="text-[16px] font-bold text-white leading-snug">{d.title}</h3>
                        <p className="text-[12px] text-white/60 mt-0.5">{d.year} · {d.location}</p>
                        {(i === 0 || compact) && <p className="text-[13px] text-white/70 leading-relaxed mt-1.5">{d.description}</p>}
                      </div>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {filter !== "degrees" && <ToeicCard compact={compact} />}

            {filter !== "degrees" && (
              <section>
                <h2 className="flex items-center gap-2 text-[15px] font-bold text-white/80 mb-2">
                  <Award size={16} className="text-white/50" aria-hidden="true" /> Formations courtes complémentaires
                </h2>
                <ul className="grid sm:grid-cols-2 gap-2">
                  {certifications.map((c) => (
                    <li key={c.name}>
                      {/* Opens the full certificate */}
                      <button onClick={() => setOpened(c)} className="w-full text-left flex items-center gap-3 p-2 rounded-lg bg-white/[0.03] border border-white/[0.06] hover:bg-white/[0.06] transition-colors">
                        <span className="relative w-14 h-10 rounded-md overflow-hidden shrink-0 bg-white">
                          <Image src={c.image} alt="" fill className="object-contain" sizes="80px" />
                        </span>
                        <span className="min-w-0">
                          <span className="block text-[13px] font-semibold text-white/85 truncate">{c.name}</span>
                          <span className="block text-[11px] text-white/55">{c.source}</span>
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>
        </div>
      </div>

      {opened && <CertViewer cert={opened} onClose={() => setOpened(null)} />}
    </div>
  );
}

const cefrLevels = ["A1", "A2", "B1", "B2", "C1", "C2"];
const partIcons = [Headphones, BookOpen];

/** The TOEIC result as a score card: gauge, detail by part, place on the European scale. */
function ToeicCard({ compact }: { compact: boolean }) {
  const reached = cefrLevels.indexOf(toeic.level);
  return (
    <section>
      <h2 className="flex items-center gap-2 text-[18px] font-bold text-white mb-3">
        <Languages size={18} className="text-[#22D3EE]" aria-hidden="true" /> Anglais certifié
      </h2>
      <div className={`relative overflow-hidden rounded-2xl border border-[#22D3EE]/25 bg-gradient-to-br from-[#0C4A6E]/70 via-[#1E1B4B] to-[#4C1D95]/60 p-5 flex gap-6 ${compact ? "flex-col items-center" : "items-center"}`}>
        {/* Gauge: the score is also the text in its center */}
        <div className="relative shrink-0 w-[132px] h-[132px]">
          <svg viewBox="0 0 120 120" className="w-full h-full -rotate-90" aria-hidden="true">
            <defs>
              <linearGradient id="toeic-gauge" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#22D3EE" /><stop offset="1" stopColor="#A78BFA" />
              </linearGradient>
            </defs>
            <circle cx="60" cy="60" r="52" fill="none" stroke="white" strokeOpacity="0.1" strokeWidth="10" />
            <circle cx="60" cy="60" r="52" fill="none" stroke="url(#toeic-gauge)" strokeWidth="10" strokeLinecap="round" pathLength={toeic.max} strokeDasharray={`${toeic.score} ${toeic.max}`} className="score-gauge" />
          </svg>
          <p className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-[34px] leading-none font-black text-white tabular-nums">{toeic.score}</span>
            <span className="text-[12px] font-semibold text-white/65 mt-1">/ {toeic.max}</span>
          </p>
        </div>

        <div className="min-w-0 flex-1 w-full">
          <h3 className="text-[17px] font-bold text-white leading-snug">TOEIC Listening &amp; Reading</h3>
          <p className="text-[12px] text-white/65 mt-0.5">Passé en {toeic.date} · valable jusqu&apos;en {toeic.validUntil}</p>

          <dl className="mt-3 space-y-2.5">
            {toeic.parts.map((p, i) => {
              const Icon = partIcons[i];
              return (
                <div key={p.label}>
                  <div className="flex items-center gap-1.5 text-[12px]">
                    <Icon size={13} className="text-[#67E8F9]" aria-hidden="true" />
                    <dt className="text-white/80">{p.label}</dt>
                    <dd className="ml-auto font-semibold text-white tabular-nums">{p.score} <span className="text-white/60 font-normal">/ {p.max}</span></dd>
                  </div>
                  <div aria-hidden="true" className="mt-1 h-1.5 rounded-full bg-white/10 overflow-hidden">
                    <div className="score-bar h-full rounded-full bg-gradient-to-r from-[#22D3EE] to-[#A78BFA]" style={{ width: `${(p.score / p.max) * 100}%` }} />
                  </div>
                </div>
              );
            })}
          </dl>

          <div role="img" aria-label={`Niveau européen : ${toeic.level}`} className="mt-4 flex gap-1">
            {cefrLevels.map((l, i) => (
              <span key={l} className={`flex-1 text-center text-[11px] font-bold py-1 rounded-md ${i === reached ? "bg-[#22D3EE] text-[#0f172a]" : i < reached ? "bg-[#22D3EE]/20 text-[#A5F3FC]" : "bg-white/[0.06] text-white/50"}`}>{l}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/** Full certificate, uncropped, over the app. Closes on ✕, backdrop click or Escape. */
function CertViewer({ cert, onClose }: { cert: Cert; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div role="dialog" aria-modal="true" aria-label={cert.name} className="absolute inset-0 z-20 bg-black/85 flex flex-col p-4" onClick={onClose}>
      <div className="flex items-center justify-between gap-3 mb-3 shrink-0">
        <div className="min-w-0">
          <p className="text-[15px] font-bold text-white truncate">{cert.name}</p>
          <p className="text-[12px] text-white/60">{cert.source}</p>
        </div>
        <button onClick={onClose} aria-label="Fermer" className="shrink-0 p-2 rounded-full bg-white/10 text-white hover:bg-white/20">
          <X size={18} />
        </button>
      </div>
      <div className="relative flex-1 min-h-0">
        <Image src={cert.image} alt={`Certificat ${cert.name}`} fill className="object-contain" sizes="(max-width: 768px) 100vw, 900px" />
      </div>
    </div>
  );
}
