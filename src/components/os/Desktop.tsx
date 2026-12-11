"use client";

import { useState, useCallback, useRef } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import Image from "next/image";
import { User, FolderGit2, Briefcase, Terminal, Award, Mail, FileText } from "lucide-react";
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
import { ReadmeApp } from "./apps/ReadmeApp";
import { DesktopIcons } from "./DesktopIcons";
import { useIsMobile, useLiteMode } from "./usePerf";
import { MobileHome } from "./MobileHome";
import { OpenAppContext, ProjectRequestContext } from "./OpenAppContext";

type WinState = { id: AppId; zIndex: number; minimized: boolean; maximized: boolean };

// Window titles say what is inside (not the macOS app name). Default sizes are maxima:
// Window shrinks them to fit the viewport. ProjectsApp is built in Desktop (it takes props).
const appConfig: Record<AppId, {
  title: string;
  icon: React.ReactNode;
  component: React.ReactNode;
  defaultSize: { w: number; h: number };
}> = {
  profil: { title: "Nicolas Segond — Profil", icon: <User size={11} />, component: <ProfileApp />, defaultSize: { w: 1180, h: 860 } },
  projets: { title: "Projets", icon: <FolderGit2 size={11} />, component: null, defaultSize: { w: 1100, h: 680 } },
  parcours: { title: "Parcours", icon: <Briefcase size={11} />, component: <ParcoursApp />, defaultSize: { w: 1080, h: 620 } },
  terminal: { title: "Terminal — nicolas@portfolio", icon: <Terminal size={11} />, component: <TerminalApp />, defaultSize: { w: 1000, h: 580 } },
  certifs: { title: "Certifications", icon: <Award size={11} />, component: <CertifsApp />, defaultSize: { w: 1050, h: 580 } },
  contact: { title: "Contact", icon: <Mail size={11} />, component: <ContactApp />, defaultSize: { w: 1000, h: 580 } },
  readme: { title: "Lisez-moi.txt", icon: <FileText size={11} />, component: <ReadmeApp />, defaultSize: { w: 480, h: 430 } },
};

export function Desktop() {
  const [windows, setWindows] = useState<WinState[]>([
    { id: "profil", zIndex: 1, minimized: false, maximized: false },
  ]);
  // z-index counter kept in a ref: bumping it must not trigger a re-render by itself
  const topZ = useRef(2);
  const [aboutOpen, setAboutOpen] = useState(false);
  const isMobile = useIsMobile();
  // Which project the Projects app should start on. A new nonce remounts it (see `views`);
  // launchers (dock, desktop icons, home screen) reset it so they always land on the list.
  const [projectFocus, setProjectFocus] = useState<{ slug: string | null; nonce: number }>({ slug: null, nonce: 0 });
  const requestProject = useCallback((slug: string | null) => setProjectFocus((f) => ({ slug, nonce: f.nonce + 1 })), []);
  const clearProjectFocus = useCallback(() => setProjectFocus((f) => (f.slug ? { ...f, slug: null } : f)), []);
  const lite = useLiteMode();

  const openApp = useCallback((id: AppId) => {
    const z = topZ.current++;
    setWindows((prev) => {
      const existing = prev.find((w) => w.id === id);
      if (existing) return prev.map((w) => w.id === id ? { ...w, minimized: false, zIndex: z } : w);
      return [...prev, { id, zIndex: z, minimized: false, maximized: false }];
    });
  }, []);

  const launchApp = useCallback((id: AppId) => {
    if (id === "projets") clearProjectFocus();
    openApp(id);
  }, [openApp, clearProjectFocus]);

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

  const visibleApps = windows.filter((w) => !w.minimized);
  const views: Record<AppId, React.ReactNode> = {
    ...Object.fromEntries(Object.entries(appConfig).map(([id, cfg]) => [id, cfg.component])) as Record<AppId, React.ReactNode>,
    projets: <ProjectsApp key={projectFocus.nonce} initialSlug={projectFocus.slug} />,
  };
  const anyMaximized = visibleApps.some((w) => w.maximized);
  const activeApp = visibleApps.length > 0 ? visibleApps.reduce((a, b) => a.zIndex > b.zIndex ? a : b).id : undefined;

  return (
    <MotionConfig reducedMotion={lite ? "always" : "user"}>
    <ProjectRequestContext.Provider value={requestProject}>
    <OpenAppContext.Provider value={openApp}>
    <div className="h-dvh w-screen overflow-hidden relative">
      <Image src="/wallpaper.webp" alt="" fill preload sizes="100vw" className="object-cover pointer-events-none select-none" />

      {isMobile ? (
        <MobileHome appViews={views} onLaunchProjects={clearProjectFocus} />
      ) : (
        // Server render always takes this branch (viewport unknown): hide it on small screens
        // until hydration swaps in the mobile home, so phones never flash the desktop UI.
        <div className="contents max-md:hidden">
          <MenuBar onAppleClick={() => setAboutOpen(true)} />
          <DesktopIcons onOpen={launchApp} />
          <EasterEggs aboutOpen={aboutOpen} onAboutClose={() => setAboutOpen(false)} />
          <Notification />

          <AnimatePresence>
            {visibleApps.map((w) => {
              const cfg = appConfig[w.id];
              return (
                <Window
                  key={w.id}
                  id={w.id}
                  maximized={w.maximized}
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
                  {views[w.id]}
                </Window>
              );
            })}
          </AnimatePresence>

          <motion.div
            initial={false}
            animate={{ y: anyMaximized ? 100 : 0, opacity: anyMaximized ? 0 : 1 }}
            whileHover={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="fixed bottom-0 left-0 right-0 h-[80px] flex items-end justify-center z-[200] pointer-events-none"
          >
            <Dock openApps={visibleApps.map((w) => w.id)} onOpen={launchApp} />
          </motion.div>
        </div>
      )}
    </div>
    </OpenAppContext.Provider>
    </ProjectRequestContext.Provider>
    </MotionConfig>
  );
}
