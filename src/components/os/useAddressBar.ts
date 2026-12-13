"use client";

import { useEffect } from "react";
import { routeInfo } from "@/lib/routes";

/**
 * Shows `path` in the address bar (and its title in the tab) without navigating: the page
 * stays the same desktop, only the shareable URL changes. Null leaves both as they are.
 * Keeps history.state, which holds Next.js' router state and MobileHome's back-stack marker.
 */
export function useAddressBar(path: string | null) {
  useEffect(() => {
    if (!path) return;
    if (window.location.pathname !== path) window.history.replaceState(window.history.state, "", path);
    const title = routeInfo(path)?.title;
    if (title) document.title = title;
  }, [path]);
}
