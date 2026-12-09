"use client";

import { useEffect, useSyncExternalStore } from "react";

const MOBILE_QUERY = "(max-width: 767px)";

function subscribeMobile(cb: () => void) {
  const mq = window.matchMedia(MOBILE_QUERY);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

/** Tracks the mobile breakpoint via matchMedia (fires only when crossing it, not on every resize). */
export function useIsMobile() {
  return useSyncExternalStore(
    subscribeMobile,
    () => window.matchMedia(MOBILE_QUERY).matches,
    () => false,
  );
}

let liteCache: boolean | null = null;

function detectLite() {
  if (liteCache !== null) return liteCache;
  const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
  const cores = nav.hardwareConcurrency ?? 8;
  const memory = nav.deviceMemory ?? 8; // Chromium only, in GB (capped at 8)
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const saveData = nav.connection?.saveData === true;
  const forced = new URLSearchParams(window.location.search).get("lite"); // ?lite=1 / ?lite=0 to test

  liteCache =
    forced === "1" ||
    (forced !== "0" && (reducedMotion || saveData || cores <= 4 || memory <= 4));
  return liteCache;
}

const noopSubscribe = () => () => {};

/**
 * Heuristic "lite mode" for weak PCs / low-end phones / users asking for less motion.
 * When true, `html.lite` is set (CSS drops blur + transitions) and framer-motion
 * transform animations are disabled through <MotionConfig reducedMotion="always">.
 */
export function useLiteMode() {
  const lite = useSyncExternalStore(noopSubscribe, detectLite, () => false);
  useEffect(() => {
    document.documentElement.classList.toggle("lite", lite);
  }, [lite]);
  return lite;
}
