"use client";

import Image from "next/image";
import { certifications, timeline } from "@/data/portfolio";
import { Award, GraduationCap, Languages, X } from "lucide-react";
import { useEffect, useState } from "react";
import { useContainerWidth } from "@/components/os/useContainerWidth";

const filters = [
  { id: "all", label: "Tout", icon: "🏷️" },
  { id: "degrees", label: "Diplômes", icon: "🎓" },
  { id: "courses", label: "Certifications", icon: "📜" },
] as const;

type Filter = (typeof filters)[number]["id"];
type Cert = { name: string; source: string; image: string };

/** Degrees after the bac, highest first. */
const degrees = timeline.filter((t) => t.level).reverse();

/** Degrees first and large; certifications and short online courses below, as a complement. */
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
                <ul className="space-y-3">
                  {degrees.map((d) => (
                    <li key={d.title} className="flex gap-4 p-4 rounded-2xl bg-[#232338] border border-white/[0.06]">
                      <span className="shrink-0 w-[68px] h-[68px] rounded-xl bg-gradient-to-br from-[#3B82F6] to-[#7C3AED] text-white text-[15px] font-black flex items-center justify-center">{d.level}</span>
                      <div className="min-w-0">
                        <h3 className="text-[16px] font-bold text-white leading-snug">{d.title}</h3>
                        <p className="text-[12px] text-white/60 mt-0.5">{d.year} · {d.location}</p>
                        <p className="text-[13px] text-white/70 leading-relaxed mt-1.5">{d.description}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {filter !== "degrees" && (
              <section>
                <h2 className="flex items-center gap-2 text-[15px] font-bold text-white/80 mb-2">
                  <Award size={16} className="text-white/50" aria-hidden="true" /> Certifications et formations courtes
                </h2>
                <ul className="grid sm:grid-cols-2 gap-2">
                  {certifications.map(({ image, ...c }) => !image ? (
                    <li key={c.name} className="sm:col-span-2 flex items-center gap-3 p-3 rounded-lg bg-[#3B82F6]/10 border border-[#3B82F6]/25">
                      <span className="w-14 h-10 rounded-md shrink-0 bg-[#3B82F6]/20 text-[#93C5FD] flex items-center justify-center"><Languages size={18} aria-hidden="true" /></span>
                      <span className="min-w-0">
                        <span className="block text-[14px] font-bold text-white">{c.name}</span>
                        <span className="block text-[12px] text-white/65">{c.source}</span>
                      </span>
                    </li>
                  ) : (
                    <li key={c.name}>
                      {/* Opens the full certificate */}
                      <button onClick={() => setOpened({ ...c, image })} className="w-full text-left flex items-center gap-3 p-2 rounded-lg bg-white/[0.03] border border-white/[0.06] hover:bg-white/[0.06] transition-colors">
                        <span className="relative w-14 h-10 rounded-md overflow-hidden shrink-0 bg-white">
                          <Image src={image} alt="" fill className="object-contain" sizes="80px" />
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
