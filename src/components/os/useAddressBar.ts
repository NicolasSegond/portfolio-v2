"use client";

import { useEffect } from "react";
import { routeInfo, type AppRoute } from "@/lib/routes";

/**
 * Shows `path` in the address bar (and its title in the tab) without navigating: the page
 * stays the same desktop, only the shareable URL changes. Null leaves both as they are.
 *
 * With `onBack` (desktop), each new path is a history entry, and the browser's back / forward
 * buttons call it with the page to show again. Without it (MobileHome, which has its own
 * back stack) the current entry is replaced, keeping the history.state it relies on.
 */
export function useAddressBar(path: string | null, onBack?: (route: AppRoute) => void) {
  const push = onBack !== undefined;

  useEffect(() => {
    if (!path) return;
    // After back / forward the URL is already the right one: nothing to add
    if (window.location.pathname !== path) {
      if (push) window.history.pushState(null, "", path);
      else window.history.replaceState(window.history.state, "", path);
    }
    const title = routeInfo(path)?.title;
    if (title) document.title = title;
  }, [path, push]);

  useEffect(() => {
    if (!onBack) return;
    const onPop = () => {
      const route = routeInfo(window.location.pathname)?.route;
      if (route) onBack(route);
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, [onBack]);
}
