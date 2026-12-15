"use client";

import { createContext, useCallback, useContext } from "react";
import type { AppId } from "./Dock";
import type { AppRoute } from "@/lib/routes";

/** Brings an app's window to the front (desktop) or full screen (mobile). Provided by Desktop / MobileHome. */
export const OpenAppContext = createContext<(id: AppId) => void>(() => {});

/** Sets where an app is (profile tab, project). Desktop holds it for every app: it drives the address bar. */
export const SetRouteContext = createContext<(route: AppRoute) => void>(() => {});

/** Goes to any page of the site: opens its window, on the right tab or project. */
export function useNavigate() {
  const openApp = useContext(OpenAppContext);
  const setRoute = useContext(SetRouteContext);
  return useCallback((route: AppRoute) => {
    setRoute(route);
    openApp(route.app);
  }, [openApp, setRoute]);
}
