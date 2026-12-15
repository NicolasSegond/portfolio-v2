"use client";

import { personalInfo } from "@/data/portfolio";
import { LinkedInIcon } from "@/components/icons";
import type { AppId } from "./Dock";
import { isPlainClick } from "./AppLink";
import { pathFor } from "@/lib/routes";

/* macOS-style folder: tab + body, light blue */
function FolderIcon() {
  return (
    <svg viewBox="0 0 64 52" className="w-full h-full" aria-hidden="true">
      <path d="M4 8a4 4 0 014-4h16l5 5h27a4 4 0 014 4v3H4z" fill="#4FA3E3" />
      <rect x="4" y="13" width="56" height="35" rx="4" fill="#6CBBF2" />
      <rect x="4" y="13" width="56" height="3" fill="#8DCCF6" />
    </svg>
  );
}

/* Sheet of paper with a folded corner; `badge` is printed on it (PDF / TXT / VCF) */
function DocIcon({ badge, color }: { badge: string; color: string }) {
  return (
    <svg viewBox="0 0 52 64" className="w-full h-full" aria-hidden="true">
      <path d="M8 2h26l14 14v42a4 4 0 01-4 4H8a4 4 0 01-4-4V6a4 4 0 014-4z" fill="#FFFFFF" />
      <path d="M34 2v10a4 4 0 004 4h10z" fill="#D9D9DE" />
      <rect x="11" y="24" width="24" height="2.5" rx="1" fill="#D4D4DA" />
      <rect x="11" y="30" width="30" height="2.5" rx="1" fill="#D4D4DA" />
      <rect x="8" y="42" width="36" height="13" rx="3" fill={color} />
      <text x="26" y="51.5" textAnchor="middle" fill="white" fontSize="9" fontWeight="800" fontFamily="system-ui">{badge}</text>
    </svg>
  );
}

function LinkIcon() {
  return (
    <div className="w-full h-full flex items-center justify-center">
      <div className="w-[44px] h-[44px] rounded-[11px] bg-[#0A66C2] text-white flex items-center justify-center shadow-md">
        <LinkedInIcon size={24} />
      </div>
    </div>
  );
}

type Item =
  | { kind: "app"; id: AppId; label: string; icon: React.ReactNode }
  | { kind: "link"; href: string; label: string; icon: React.ReactNode; external: boolean };

const items: Item[] = [
  { kind: "app", id: "projets", label: "Projets", icon: <FolderIcon /> },
  { kind: "app", id: "parcours", label: "Parcours", icon: <FolderIcon /> },
  { kind: "app", id: "certifs", label: "Certifications", icon: <FolderIcon /> },
  { kind: "link", href: "/CV.pdf", label: "CV_Nicolas_Segond.pdf", icon: <DocIcon badge="PDF" color="#E5484D" />, external: true },
  { kind: "app", id: "contact", label: "Me contacter.vcf", icon: <DocIcon badge="VCF" color="#30A46C" /> },
  { kind: "link", href: personalInfo.linkedin, label: "LinkedIn", icon: <LinkIcon />, external: true },
  { kind: "app", id: "readme", label: "Lisez-moi.txt", icon: <DocIcon badge="TXT" color="#6E6E78" /> },
];

/**
 * Labelled icons on the right of the desktop, like files on a Mac — readable without
 * knowing the macOS app icons. Single click opens (a double-click is not obvious on the web).
 * Wraps into a second column (leftwards) on short screens.
 */
export function DesktopIcons({ onOpen }: { onOpen: (id: AppId) => void }) {
  const cls = "group w-[96px] flex flex-col items-center gap-1 p-1 rounded-md focus-visible:outline-2 focus-visible:outline-[#60A5FA]";
  const label = (text: string) => (
    <span
      className="max-w-full text-[12px] leading-tight font-medium text-white text-center break-words px-1 py-px rounded group-hover:bg-[#2563EB] line-clamp-2"
      style={{ textShadow: "0 1px 3px rgba(0,0,0,0.8)" }}
    >
      {/* zero-width spaces: lets a long file name wrap after an underscore */}
      {text.replaceAll("_", "_\u200b")}
    </span>
  );

  return (
    <nav
      aria-label="Bureau"
      className="fixed right-3 top-[37px] bottom-[96px] flex flex-col flex-wrap-reverse content-start gap-x-1 gap-y-2"
    >
      {items.map((it) =>
        it.kind === "app" ? (
          <a
            key={it.label}
            href={pathFor({ app: it.id }) ?? "#"}
            onClick={(e) => { if (isPlainClick(e)) { e.preventDefault(); onOpen(it.id); } }}
            className={cls}
          >
            <span className="w-[52px] h-[48px] dock-icon">{it.icon}</span>
            {label(it.label)}
          </a>
        ) : (
          <a key={it.label} href={it.href} target={it.external ? "_blank" : undefined} rel="noopener noreferrer" className={cls}>
            <span className="w-[52px] h-[48px] dock-icon">{it.icon}</span>
            {label(it.label)}
          </a>
        ),
      )}
    </nav>
  );
}
