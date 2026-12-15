"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, animate, motion, useMotionValue, useTransform } from "framer-motion";
import { ChevronLeft } from "lucide-react";
import { personalInfo } from "@/data/portfolio";
import { GitHubIcon, LinkedInIcon } from "@/components/icons";
import { apps, squircle, type AppId } from "./Dock";
import { OpenAppContext } from "./OpenAppContext";
import { useAddressBar } from "./useAddressBar";
import { pathFor, type AppRoute } from "@/lib/routes";

type HomeItem =
  | { kind: "app"; id: AppId }
  | { kind: "link"; href: string; label: string; icon: React.ReactNode; external?: boolean };

const appMeta = Object.fromEntries(apps.map((a) => [a.id, a])) as Record<string, (typeof apps)[number]>;

/** iOS-style icon: a squircle with a glyph in the middle. */
function GlyphIcon({ bg, children }: { bg: string; children: React.ReactNode }) {
  return (
    <span className="relative block w-full h-full">
      <svg viewBox="0 0 120 120" className="absolute inset-0 w-full h-full" aria-hidden="true"><path d={squircle} fill={bg} /></svg>
      <span className="absolute inset-0 flex items-center justify-center text-white">{children}</span>
    </span>
  );
}

function MailGlyph() {
  return (
    <svg width="34" height="26" viewBox="0 0 34 26" aria-hidden="true">
      <rect x="1" y="1" width="32" height="24" rx="3" fill="white" />
      <path d="M2 3l15 11L32 3" stroke="#1E7CF2" strokeWidth="2.4" fill="none" strokeLinejoin="round" />
    </svg>
  );
}

/** Next to the 2×2 widget, then on the next row. All labelled. */
const GRID: HomeItem[] = [
  { kind: "app", id: "parcours" },
  { kind: "app", id: "certifs" },
  { kind: "app", id: "terminal" },
  { kind: "link", href: "/CV.pdf", label: "CV", icon: appMeta.cv.icon, external: true },
  { kind: "link", href: personalInfo.linkedin, label: "LinkedIn", icon: <GlyphIcon bg="#0A66C2"><LinkedInIcon size={30} /></GlyphIcon>, external: true },
  { kind: "link", href: personalInfo.github, label: "GitHub", icon: <GlyphIcon bg="#24292F"><GitHubIcon size={32} /></GlyphIcon>, external: true },
];
/** iOS dock: 4 icons, no labels (each keeps an aria-label). */
const DOCK: HomeItem[] = [
  { kind: "app", id: "profil" },
  { kind: "app", id: "projets" },
  { kind: "app", id: "contact" },
  { kind: "link", href: `mailto:${personalInfo.email}`, label: "Email", icon: <GlyphIcon bg="#1E7CF2"><MailGlyph /></GlyphIcon> },
];

function readHistoryApp(): AppId | null {
  return (window.history.state?.mobileApp as AppId | undefined) ?? null;
}

/**
 * iPhone-style mobile UI. Like on desktop, the app the URL names (the profile on "/") is open on arrival.
 * Back to the home screen: "‹ Accueil", swiping the home bar up, or the phone's back gesture
 * (each opened app is a history entry).
 */
export function MobileHome({ appViews, routes, initialApp, onLaunchProjects }: {
  appViews: Record<AppId, React.ReactNode>;
  /** Where each app is (tab, project), see Desktop. */
  routes: Partial<Record<AppId, AppRoute>>;
  initialApp: AppId;
  onLaunchProjects: () => void;
}) {
  const [current, setCurrent] = useState<AppId | null>(initialApp);
  // The open app's URL; the home screen is "/". Apps without a URL keep the previous one.
  useAddressBar(current ? pathFor(routes[current] ?? { app: current }) : "/");

  useEffect(() => {
    // History: [home] → [app], so "back" from the first app lands on the home screen, not off-site.
    window.history.replaceState({ mobileApp: null }, "");
    window.history.pushState({ mobileApp: initialApp }, "");
    const onPop = () => setCurrent(readHistoryApp());
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, [initialApp]);

  const open = useCallback((id: AppId) => {
    // Jumping app → app (e.g. profile → a project) replaces the entry: back still means home.
    if (readHistoryApp()) window.history.replaceState({ mobileApp: id }, "");
    else window.history.pushState({ mobileApp: id }, "");
    setCurrent(id);
  }, []);

  const goHome = useCallback(() => {
    if (readHistoryApp()) window.history.back(); // popstate sets current back to null
    else setCurrent(null);
  }, []);

  const launch = (id: AppId) => {
    if (id === "projets") onLaunchProjects(); // from an icon: land on the list, not a past project
    open(id);
  };

  return (
    <OpenAppContext.Provider value={open}>
      {/* ── Home screen ── */}
      <div
        className="fixed inset-0 flex flex-col"
        style={{ paddingBottom: "max(env(safe-area-inset-bottom), 8px)" }}
        aria-hidden={current !== null}
        inert={current !== null}
      >
        <StatusBar />
        <div className="flex-1 min-h-0 overflow-y-auto px-5 pt-3">
          <div className="grid grid-cols-4 gap-x-3 gap-y-5 items-start">
            <StatusWidget onOpen={() => open("profil")} />
            {GRID.map((it) => <HomeIcon key={it.kind === "app" ? it.id : it.label} item={it} onLaunch={launch} />)}
          </div>
        </div>

        {/* Page indicator + dock, as on an iPhone */}
        <div className="flex justify-center py-3" aria-hidden="true">
          <span className="w-[7px] h-[7px] rounded-full bg-white" />
        </div>
        <div className="px-2.5 shrink-0">
          <div className="ios-dock rounded-[34px] flex justify-around px-3 py-[14px]">
            {DOCK.map((it) => <HomeIcon key={it.kind === "app" ? it.id : it.label} item={it} onLaunch={launch} hideLabel />)}
          </div>
        </div>
      </div>

      {/* ── Opened app, full screen ── */}
      <AnimatePresence initial={false}>
        {current && (
          <AppSheet key={current} title={appMeta[current]?.shortLabel ?? ""} onHome={goHome}>
            {appViews[current]}
          </AppSheet>
        )}
      </AnimatePresence>
    </OpenAppContext.Provider>
  );
}

/**
 * A full-screen app. Dragging the home bar up shrinks the app with the finger (like iOS);
 * released high enough or fast enough, it closes to the home screen, otherwise it springs back.
 */
function AppSheet({ title, onHome, children }: { title: string; onHome: () => void; children: React.ReactNode }) {
  const y = useMotionValue(0);
  const scale = useTransform(y, [-400, 0], [0.7, 1]);
  const radius = useTransform(y, [-120, 0], [44, 0]);
  // A short drag that springs back must not count as a tap on the home bar.
  const panned = useRef(false);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.85 }}
      transition={{ duration: 0.25, ease: [0.32, 0.72, 0, 1] }}
      className="fixed inset-0 z-[300]"
      role="dialog"
      aria-label={title}
    >
      <motion.div style={{ y, scale, borderRadius: radius }} className="h-full flex flex-col overflow-hidden bg-[#1e1e2e] origin-bottom">
        <div className="bg-[#1a1a28] shrink-0">
          <StatusBar />
          {/* iOS navigation bar */}
          <div className="relative h-11 flex items-center px-1 border-b border-white/[0.08]">
            <button onClick={onHome} className="flex items-center text-[#0A84FF] text-[17px] pr-2 py-2 active:opacity-50">
              <ChevronLeft size={26} strokeWidth={2.5} aria-hidden="true" />Accueil
            </button>
            {/* Not a heading: each app has its own h1 */}
            <p className="absolute left-1/2 -translate-x-1/2 text-[17px] font-semibold text-white pointer-events-none">{title}</p>
          </div>
        </div>
        <div className="flex-1 min-h-0 overflow-hidden">{children}</div>
        {/* Home bar: swipe it up (or tap it) to go back to the home screen */}
        <motion.button
          onClick={() => { if (!panned.current) onHome(); }}
          onPanStart={() => { panned.current = true; }}
          onPan={(_, info) => y.set(Math.min(0, info.offset.y))}
          onPanEnd={(_, info) => {
            setTimeout(() => { panned.current = false; }, 0); // after the click that may follow
            if (info.offset.y < -70 || info.velocity.y < -500) onHome();
            else animate(y, 0, { type: "spring", stiffness: 500, damping: 40 });
          }}
          aria-label="Retour à l'écran d'accueil"
          className="shrink-0 h-[30px] flex items-center justify-center bg-[#1e1e2e]"
          style={{ touchAction: "none", paddingBottom: "env(safe-area-inset-bottom)", boxSizing: "content-box" }}
        >
          <span className="w-[134px] h-[5px] rounded-full bg-white/80" />
        </motion.button>
      </motion.div>
    </motion.div>
  );
}

/** iOS status bar: clock on the left; signal, Wi-Fi and battery on the right. Decorative. */
function StatusBar() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const update = () => setTime(new Date().toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" }));
    update();
    const i = setInterval(update, 10_000);
    return () => clearInterval(i);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="shrink-0 flex items-end justify-between px-7 pb-1.5 text-white"
      style={{ height: "calc(env(safe-area-inset-top) + 44px)" }}
    >
      <span className="text-[16px] font-semibold tabular-nums w-[54px] text-center">{time}</span>
      <span className="flex items-center gap-[6px]">
        <svg width="18" height="12" viewBox="0 0 18 12" fill="white">
          <rect x="0" y="8" width="3" height="4" rx="1" /><rect x="5" y="5.5" width="3" height="6.5" rx="1" />
          <rect x="10" y="3" width="3" height="9" rx="1" /><rect x="15" y="0" width="3" height="12" rx="1" />
        </svg>
        <svg width="16" height="12" viewBox="0 0 16 12" fill="white">
          <path d="M8 2.2c2.3 0 4.4.9 6 2.4l1.3-1.3A10.4 10.4 0 008 .3 10.4 10.4 0 00.7 3.3L2 4.6a8.5 8.5 0 016-2.4z" />
          <path d="M8 5.9c1.3 0 2.5.5 3.4 1.3l1.3-1.3A6.6 6.6 0 008 4a6.6 6.6 0 00-4.7 1.9l1.3 1.3c.9-.8 2.1-1.3 3.4-1.3z" />
          <path d="M8 9.6c.4 0 .7.1 1 .4L8 11.7 7 10c.3-.3.6-.4 1-.4z" /><circle cx="8" cy="10" r="1.6" />
        </svg>
        <svg width="27" height="13" viewBox="0 0 27 13">
          <rect x="0.5" y="0.5" width="23" height="12" rx="3.5" stroke="white" strokeOpacity="0.4" fill="none" />
          <rect x="2" y="2" width="20" height="9" rx="2" fill="white" />
          <path d="M25 4.5v4c.8-.3 1.3-1.1 1.3-2s-.5-1.7-1.3-2z" fill="white" fillOpacity="0.4" />
        </svg>
      </span>
    </div>
  );
}

function HomeIcon({ item, onLaunch, hideLabel }: { item: HomeItem; onLaunch: (id: AppId) => void; hideLabel?: boolean }) {
  const label = item.kind === "app" ? appMeta[item.id].shortLabel : item.label;
  const icon = item.kind === "app" ? appMeta[item.id].icon : item.icon;
  const inner = (
    <>
      <span className="w-[60px] h-[60px] dock-icon">{icon}</span>
      {!hideLabel && (
        <span className="text-[12px] font-medium text-white leading-tight" style={{ textShadow: "0 1px 3px rgba(0,0,0,0.6)" }}>{label}</span>
      )}
    </>
  );
  const cls = "flex flex-col items-center gap-1.5 active:scale-90 active:brightness-75 transition";
  return item.kind === "app" ? (
    <button onClick={() => onLaunch(item.id)} aria-label={label} className={cls}>{inner}</button>
  ) : (
    <a href={item.href} target={item.external ? "_blank" : undefined} rel="noopener noreferrer" aria-label={label} className={cls}>{inner}</a>
  );
}

/** iOS 2×2 widget: availability at a glance; tap opens the full profile. */
function StatusWidget({ onOpen }: { onOpen: () => void }) {
  return (
    <button
      onClick={onOpen}
      aria-label={`${personalInfo.availability}, ${personalInfo.contract}, ${personalInfo.location} — ouvrir le profil`}
      className="col-span-2 row-span-2 aspect-square self-center rounded-[22px] bg-[#1c1c28]/90 border border-white/[0.08] p-3 flex flex-col items-center justify-center text-center gap-1 shadow-lg shadow-black/30 active:scale-95 transition"
    >
      <span className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wide text-[#30D158]">
        <span className="w-2 h-2 rounded-full bg-[#30D158]" aria-hidden="true" /> Statut
      </span>
      <span className="text-[19px] font-bold text-white leading-tight mt-1">{personalInfo.availability}</span>
      <span className="text-[13px] text-white/70 leading-snug mt-1">{personalInfo.contract}</span>
      <span className="text-[13px] text-white/70 leading-snug">{personalInfo.location} · remote</span>
    </button>
  );
}
