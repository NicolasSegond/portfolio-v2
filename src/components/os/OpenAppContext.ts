"use client";

import { createContext, useCallback, useContext } from "react";
import type { AppId } from "./Dock";

/** Lets an app open another one (e.g. shortcuts on the profile summary). Provided by Desktop / MobileHome. */
export const OpenAppContext = createContext<(id: AppId) => void>(() => {});

export const useOpenApp = () => useContext(OpenAppContext);

/**
 * Asks the Projects app to (re)start on a given project — or on its list when null.
 * Desktop remounts ProjectsApp with that project, see `projectFocus` there.
 */
export const ProjectRequestContext = createContext<(slug: string | null) => void>(() => {});

/** Opens the Projects app on one project's detail page (or on the list with null). */
export function useOpenProject() {
  const openApp = useOpenApp();
  const request = useContext(ProjectRequestContext);
  return useCallback((slug: string | null) => {
    request(slug);
    openApp("projets");
  }, [openApp, request]);
}
