"use client";

import { createContext, useCallback, useContext, useEffect } from "react";
import type { AppId } from "./Dock";
import type { AppRoute } from "@/lib/routes";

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

/**
 * Apps with inner pages (profile tabs, project detail) report where they are, so the address
 * bar can follow (see lib/routes.ts). Provided by Desktop.
 */
export const ReportRouteContext = createContext<(route: AppRoute) => void>(() => {});

/** Reports the app's current page; call it with the values that make up the route. */
export function useReportRoute(app: AppId, extra: Omit<AppRoute, "app"> = {}) {
  const report = useContext(ReportRouteContext);
  const { tab, slug } = extra;
  useEffect(() => { report({ app, tab, slug }); }, [report, app, tab, slug]);
}
