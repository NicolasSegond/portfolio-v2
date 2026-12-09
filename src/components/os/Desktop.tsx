"use client";

import { useState, useCallback, useRef } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import Image from "next/image";
import { User, FolderGit2, Briefcase, Terminal, Award, Mail } from "lucide-react";
import { MenuBar } from "./MenuBar";
import { Dock, type AppId } from "./Dock";
import { EasterEggs } from "./EasterEggs";
import { Window } from "./Window";
import { Notification } from "./Notification";
import { ProfileApp } from "./apps/ProfileApp";
import { TerminalApp } from "./apps/TerminalApp";
import { ProjectsApp } from "./apps/ProjectsApp";
import { ParcoursApp } from "./apps/ParcoursApp";
import { CertifsApp } from "./apps/CertifsApp";
import { ContactApp } from "./apps/ContactApp";
import { useIsMobile, useLiteMode } from "./usePerf";

type WinState = { id: AppId; zIndex: number; minimized: boolean; maximized: boolean };

const appConfig: Record<AppId, {
  title: string;
  icon: React.ReactNode;
  component: React.ReactNode;
  defaultSize: { w: number; h: number };
}> = {
  profil: { title: "Finder — Nicolas Segond", icon: <User size={11} />, component: <ProfileApp />, defaultSize: { w: 1050, h: 560 } },
  projets: { title: "Safari — Projets", icon: <FolderGit2 size={11} />, component: <ProjectsApp />, defaultSize: { w: 1100, h: 600 } },
  parcours: { title: "Notes — Parcours", icon: <Briefcase size={11} />, component: <ParcoursApp />, defaultSize: { w: 1080, h: 560 } },
  terminal: { title: "Terminal — nicolas@portfolio", icon: <Terminal size={11} />, component: <TerminalApp />, defaultSize: { w: 1080, h: 580 } },
  certifs: { title: "Photos — Certifications", icon: <Award size={11} />, component: <CertifsApp />, defaultSize: { w: 1050, h: 540 } },
  contact: { title: "Messages — Contact", icon: <Mail size={11} />, component: <ContactApp />, defaultSize: { w: 1080, h: 560 } },
};

/** Order used by the mobile swipe gesture to go to the previous / next app. */
const appOrder: AppId[] = ["profil", "projets", "contact", "parcours", "terminal", "certifs"];

export function Desktop() {
  const [windows, setWindows] = useState<WinState[]>([
    { id: "profil", zIndex: 1, minimized: false, maximized: false },
  ]);
  // z-index counter kept in a ref: bumping it must not trigger a re-render by itself
  const topZ = useRef(2);
  const [aboutOpen, setAboutOpen] = useState(false);
  const isMobile = useIsMobile();
  const lite = useLiteMode();

  const openApp = useCallback((id: AppId) => {
    const z = topZ.current++;
    if (isMobile) {
      // Full-screen on mobile comes from isMax(); the stored state stays "not maximized"
      // so the window is normal again if the viewport grows back to desktop size.
      setWindows([{ id, zIndex: z, minimized: false, maximized: false }]);
    } else {
      setWindows((prev) => {
        const existing = prev.find((w) => w.id === id);
        if (existing) return prev.map((w) => w.id === id ? { ...w, minimized: false, zIndex: z } : w);
        return [...prev, { id, zIndex: z, minimized: false, maximized: false }];
      });
    }
  }, [isMobile]);

  const focusApp = useCallback((id: AppId) => {
    setWindows((prev) => {
      const target = prev.find((w) => w.id === id);
      // Already on top → keep the same array so React skips the re-render
      if (!target || prev.every((w) => w.zIndex <= target.zIndex)) return prev;
      const z = topZ.current++;
      return prev.map((w) => w.id === id ? { ...w, zIndex: z } : w);
    });
  }, []);

  const closeApp = useCallback((id: AppId) => {
    setWindows((prev) => prev.filter((w) => w.id !== id));
  }, []);

  const minimizeApp = useCallback((id: AppId) => {
    setWindows((prev) => prev.map((w) => w.id === id ? { ...w, minimized: true } : w));
  }, []);

  const onMaxChange = useCallback((id: AppId, max: boolean) => {
    setWindows((prev) => prev.map((w) => w.id === id ? { ...w, maximized: max } : w));
  }, []);

  const touchStart = useRef<{ x: number; y: number } | null>(null);

  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    touchStart.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  }, []);

  const handleTouchEnd = useCallback((e: React.TouchEvent) => {
    if (!touchStart.current || !isMobile) return;
    const dx = e.changedTouches[0].clientX - touchStart.current.x;
    const dy = e.changedTouches[0].clientY - touchStart.current.y;
    touchStart.current = null;
    if (Math.abs(dx) < 80 || Math.abs(dy) > Math.abs(dx)) return;
    const current = windows[0]?.id;
    if (!current) return;
    const idx = appOrder.indexOf(current);
    const next = dx < 0 ? appOrder[(idx + 1) % appOrder.length] : appOrder[(idx - 1 + appOrder.length) % appOrder.length];
    openApp(next);
  }, [isMobile, windows, openApp]);

  const visibleApps = windows.filter((w) => !w.minimized);
  // On mobile every window is full-screen, whatever its stored state
  const isMax = (w: WinState) => isMobile || w.maximized;
  const anyMaximized = visibleApps.some(isMax);
  const activeApp = visibleApps.length > 0 ? visibleApps.reduce((a, b) => a.zIndex > b.zIndex ? a : b).id : undefined;

  return (
    <MotionConfig reducedMotion={lite ? "always" : "user"}>
    <div className="h-screen w-screen overflow-hidden relative" onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd}>
      <Image src="/wallpaper.webp" alt="" fill preload sizes="100vw" className="object-cover pointer-events-none select-none" />

      <MenuBar onAppleClick={() => setAboutOpen(true)} />
      <EasterEggs aboutOpen={aboutOpen} onAboutClose={() => setAboutOpen(false)} />
      <Notification />

      <AnimatePresence>
        {visibleApps.map((w) => {
          const cfg = appConfig[w.id];
          return (
            <Window
              key={w.id}
              id={w.id}
              isMobile={isMobile}
              maximized={isMax(w)}
              focused={w.id === activeApp}
              title={cfg.title}
              icon={cfg.icon}
              defaultSize={cfg.defaultSize}
              zIndex={w.zIndex}
              onFocus={() => focusApp(w.id)}
              onClose={() => closeApp(w.id)}
              onMinimize={() => minimizeApp(w.id)}
              onMaximizeChange={(max) => onMaxChange(w.id, max)}
            >
              {cfg.component}
            </Window>
          );
        })}
      </AnimatePresence>

      {isMobile ? (
        <Dock openApps={visibleApps.map((w) => w.id)} onOpen={openApp} isMobile activeApp={activeApp} />
      ) : (
        <motion.div
          initial={false}
          animate={{ y: anyMaximized ? 100 : 0, opacity: anyMaximized ? 0 : 1 }}
          whileHover={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
          className="fixed bottom-0 left-0 right-0 h-[80px] flex items-end justify-center z-[200] pointer-events-none"
        >
          <Dock openApps={visibleApps.map((w) => w.id)} onOpen={openApp} />
        </motion.div>
      )}
    </div>
    </MotionConfig>
  );
}
