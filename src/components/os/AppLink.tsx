"use client";

import type { ComponentProps, MouseEvent } from "react";
import { pathFor, type AppRoute } from "@/lib/routes";
import { useNavigate } from "./OpenAppContext";

/** A plain click is handled by the desktop; ctrl / cmd / shift / middle clicks keep their browser meaning. */
export function isPlainClick(e: MouseEvent) {
  return e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey;
}

/**
 * Link to a page of the site. A real <a href>, so search engines can follow it and visitors can open it
 * in a new tab, but a plain click only opens the window: next/link would navigate to a new page.
 */
export function AppLink({ route, ...props }: { route: AppRoute } & Omit<ComponentProps<"a">, "href" | "onClick">) {
  const navigate = useNavigate();
  return (
    <a
      {...props}
      href={pathFor(route) ?? undefined}
      onClick={(e) => {
        if (!isPlainClick(e)) return;
        e.preventDefault();
        navigate(route);
      }}
    />
  );
}
