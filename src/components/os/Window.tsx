"use client";

import { motion } from "framer-motion";
import { useRef, useState, useCallback, useLayoutEffect } from "react";

const MENUBAR_H = 25;
/** Room kept free on each side for the desktop icons column (right) — mirrored left to stay centered. */
const SIDE_GUTTER = 120;
/** Room kept free at the bottom for the dock. */
const DOCK_H = 84;
const GAP = 12;

type Props = {
  id: string;
  /** Owned by Desktop (single source of truth). */
  maximized: boolean;
  /** Whether this is the front-most window (drives the macOS active/inactive look). */
  focused: boolean;
  title: string;
  icon: React.ReactNode;
  children: React.ReactNode;
  defaultSize?: { w: number; h: number };
  zIndex: number;
  onFocus: () => void;
  onClose: () => void;
  onMinimize: () => void;
  onMaximizeChange: (maximized: boolean) => void;
};

export function Window({
  id,
  maximized,
  focused,
  title,
  icon,
  children,
  defaultSize = { w: 700, h: 500 },
  zIndex,
  onFocus,
  onClose,
  onMinimize,
  onMaximizeChange,
}: Props) {
  const [size, setSize] = useState(defaultSize);
  const [pos, setPos] = useState({ x: 0, y: MENUBAR_H });
  // False until the effect below has measured the viewport: CSS places the window meanwhile
  const [placed, setPlaced] = useState(false);

  // Fit the default size to the viewport (between the menu bar and the dock, clear of the
  // desktop icons), then center. The viewport size is only known on the client, so this
  // can't be the initial state without a server/client hydration mismatch (the first window
  // is server-rendered). `cssPlacement` below is the same computation in CSS, for the server
  // render: keep both in step so the window doesn't move when JavaScript takes over.
  useLayoutEffect(() => {
    const vw = window.innerWidth, vh = window.innerHeight;
    const availH = vh - MENUBAR_H - DOCK_H - 2 * GAP;
    const w = Math.max(520, Math.min(defaultSize.w, vw - 2 * SIDE_GUTTER));
    const h = Math.max(380, Math.min(defaultSize.h, availH));
    // eslint-disable-next-line react-hooks/set-state-in-effect -- measured from the viewport, before paint
    setSize({ w, h });
    setPos({
      x: Math.max(0, (vw - w) / 2),
      y: MENUBAR_H + GAP + Math.max(0, (availH - h) / 2),
    });
    setPlaced(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- run once, on mount only
  }, []);
  const dragStart = useRef({ mx: 0, my: 0, px: 0, py: 0 });
  // Sensible fallback in case the window was never maximized from the desktop (e.g. opened on mobile)
  const preMax = useRef({ pos: { x: 40, y: MENUBAR_H + 20 }, size: defaultSize });

  const onDragStart = useCallback(
    (e: React.PointerEvent) => {
      if (maximized) return;
      e.preventDefault();
      dragStart.current = { mx: e.clientX, my: e.clientY, px: pos.x, py: pos.y };
      const el = (e.target as HTMLElement).closest("[data-window]") as HTMLElement;
      const curW = size.w;
      const clamp = (rawX: number, rawY: number) => {
        const minVis = 100;
        return {
          x: Math.max(-curW + minVis, Math.min(rawX, window.innerWidth - minVis)),
          y: Math.max(MENUBAR_H, Math.min(rawY, window.innerHeight - 40)),
        };
      };
      const compute = (ev: PointerEvent) => clamp(
        dragStart.current.px + (ev.clientX - dragStart.current.mx),
        dragStart.current.py + (ev.clientY - dragStart.current.my),
      );
      // Coalesce pointer events to one DOM write per frame (high-rate mice fire 500-1000 Hz)
      let frame = 0;
      let last: PointerEvent | null = null;
      const onMove = (ev: PointerEvent) => {
        last = ev;
        if (frame || !el) return;
        frame = requestAnimationFrame(() => {
          frame = 0;
          if (!last) return;
          const p = compute(last);
          el.style.left = `${p.x}px`;
          el.style.top = `${p.y}px`;
        });
      };
      const onUp = (ev: PointerEvent) => {
        cancelAnimationFrame(frame);
        const clamped = compute(ev);
        setPos(clamped);
        if (el) { el.style.left = `${clamped.x}px`; el.style.top = `${clamped.y}px`; }
        window.removeEventListener("pointermove", onMove);
        window.removeEventListener("pointerup", onUp);
      };
      window.addEventListener("pointermove", onMove);
      window.addEventListener("pointerup", onUp);
    },
    [maximized, pos, size]
  );

  const onEdgeResize = useCallback(
    (e: React.PointerEvent, edges: { top?: boolean; bottom?: boolean; left?: boolean; right?: boolean }) => {
      e.preventDefault();
      e.stopPropagation();
      const start = { mx: e.clientX, my: e.clientY, w: size.w, h: size.h, x: pos.x, y: pos.y };
      const el = (e.target as HTMLElement).closest("[data-window]") as HTMLElement;
      const compute = (ev: PointerEvent) => {
        const dx = ev.clientX - start.mx;
        const dy = ev.clientY - start.my;
        let w = start.w, h = start.h, x = start.x, y = start.y;
        if (edges.right) w = Math.max(520, start.w + dx);
        if (edges.bottom) h = Math.max(380, start.h + dy);
        if (edges.left) { w = Math.max(520, start.w - dx); x = start.x + start.w - w; }
        if (edges.top) { h = Math.max(380, start.h - dy); y = Math.max(MENUBAR_H, start.y + start.h - h); }
        return { w, h, x, y };
      };
      let frame = 0;
      let last: PointerEvent | null = null;
      const onMove = (ev: PointerEvent) => {
        last = ev;
        if (frame || !el) return;
        frame = requestAnimationFrame(() => {
          frame = 0;
          if (!last) return;
          const r = compute(last);
          el.style.width = `${r.w}px`;
          el.style.height = `${r.h}px`;
          el.style.left = `${r.x}px`;
          el.style.top = `${r.y}px`;
        });
      };
      const onUp = (ev: PointerEvent) => {
        cancelAnimationFrame(frame);
        const r = compute(ev);
        setSize({ w: r.w, h: r.h });
        setPos({ x: r.x, y: r.y });
        window.removeEventListener("pointermove", onMove);
        window.removeEventListener("pointerup", onUp);
      };
      window.addEventListener("pointermove", onMove);
      window.addEventListener("pointerup", onUp);
    },
    [size, pos]
  );

  const toggleMaximize = () => {
    const next = !maximized;
    if (next) {
      preMax.current = { pos, size };
    } else {
      setPos(preMax.current.pos);
      setSize(preMax.current.size);
    }
    onMaximizeChange(next);
  };

  const cssAvailH = `100dvh - ${MENUBAR_H + DOCK_H + 2 * GAP}px`;
  const cssW = `max(520px, min(${defaultSize.w}px, 100vw - ${2 * SIDE_GUTTER}px))`;
  const cssH = `max(380px, min(${defaultSize.h}px, ${cssAvailH}))`;
  const cssPlacement = {
    left: `max(0px, (100vw - ${cssW}) / 2)`,
    top: `calc(${MENUBAR_H + GAP}px + max(0px, (${cssAvailH} - ${cssH}) / 2))`,
    width: cssW,
    height: cssH,
  };

  const style: React.CSSProperties = maximized
    ? { zIndex, position: "absolute", left: 0, top: MENUBAR_H, width: "100vw", height: `calc(100dvh - ${MENUBAR_H}px)`, borderRadius: 0, transition: "left .3s ease, top .3s ease, width .3s ease, height .3s ease, border-radius .2s ease" }
    : { zIndex, position: "absolute", ...(placed ? { left: pos.x, top: pos.y, width: size.w, height: size.h } : cssPlacement), borderRadius: 12, transition: "border-radius .2s ease" };

  return (
    <motion.div
      data-window={id}
      initial={{ opacity: 0, scale: 0.5, y: 200 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.5, y: 200, transition: { duration: 0.2, ease: "easeIn" } }}
      transition={{ type: "spring", damping: 28, stiffness: 300, mass: 0.6 }}
      style={{ ...style, boxShadow: maximized ? "none" : "0 22px 45px rgba(0,0,0,0.40), 0 0 0 0.5px rgba(0,0,0,0.55)" }}
      className="flex flex-col overflow-hidden"
      onPointerDown={onFocus}
    >
      <div
        className="h-[28px] flex items-center shrink-0 select-none"
        style={{ background: focused ? "linear-gradient(to bottom, #3c3c4a, #333342)" : "#2a2a38", borderBottom: "0.5px solid rgba(0,0,0,0.4)", cursor: "default" }}
        onPointerDown={onDragStart}
        onDoubleClick={toggleMaximize}
      >
        <div className="flex items-center ml-[7px] gap-[8px]" onPointerDown={(e) => e.stopPropagation()}>
          <button onClick={onClose} aria-label="Fermer la fenêtre" className="w-[13px] h-[13px] rounded-full flex items-center justify-center group" style={{ background: focused ? "#ed6a5f" : "#ddd", border: `0.5px solid ${focused ? "#e24b41" : "#d1d0d2"}` }}>
            <svg width="6" height="6" viewBox="0 0 6 6" className="opacity-0 group-hover:opacity-100"><path d="M0.5 0.5L5.5 5.5M5.5 0.5L0.5 5.5" stroke={focused ? "#4a0002" : "#666"} strokeWidth="1.1" /></svg>
          </button>
          <button onClick={onMinimize} aria-label="Réduire la fenêtre" className="w-[13px] h-[13px] rounded-full flex items-center justify-center group" style={{ background: focused ? "#f6be50" : "#ddd", border: `0.5px solid ${focused ? "#e1a73e" : "#d1d0d2"}` }}>
            <svg width="6" height="1.5" viewBox="0 0 6 1.5" className="opacity-0 group-hover:opacity-100"><path d="M0.5 0.75H5.5" stroke={focused ? "#995700" : "#666"} strokeWidth="1.1" /></svg>
          </button>
          <button onClick={toggleMaximize} aria-label={maximized ? "Restaurer la fenêtre" : "Agrandir la fenêtre"} className="w-[13px] h-[13px] rounded-full flex items-center justify-center group" style={{ background: focused ? "#61c555" : "#ddd", border: `0.5px solid ${focused ? "#2dac2f" : "#d1d0d2"}` }}>
            <svg width="6" height="6" viewBox="0 0 6 6" className="opacity-0 group-hover:opacity-100"><path d="M0.5 3.5V5.5H2.5M5.5 2.5V0.5H3.5" stroke={focused ? "#006500" : "#666"} strokeWidth="1" fill="none" /></svg>
          </button>
        </div>
        <div className="flex-1 flex items-center justify-center gap-[6px] pointer-events-none -ml-[55px]">
          <span className="text-white/50" style={{ fontSize: 11 }}>{icon}</span>
          <span className="text-[12px] text-white/55 truncate max-w-[250px]" style={{ fontWeight: 500 }}>{title}</span>
        </div>
      </div>

      <div className="flex-1 overflow-hidden bg-[#1e1e2e]">{children}</div>

      {!maximized && <>
        <div className="absolute top-0 left-[6px] right-[6px] h-[4px] cursor-ns-resize z-10" onPointerDown={(e) => onEdgeResize(e, { top: true })} />
        <div className="absolute bottom-0 left-[6px] right-[6px] h-[4px] cursor-ns-resize z-10" onPointerDown={(e) => onEdgeResize(e, { bottom: true })} />
        <div className="absolute left-0 top-[6px] bottom-[6px] w-[4px] cursor-ew-resize z-10" onPointerDown={(e) => onEdgeResize(e, { left: true })} />
        <div className="absolute right-0 top-[6px] bottom-[6px] w-[4px] cursor-ew-resize z-10" onPointerDown={(e) => onEdgeResize(e, { right: true })} />
        <div className="absolute top-0 left-0 w-[6px] h-[6px] cursor-nwse-resize z-10" onPointerDown={(e) => onEdgeResize(e, { top: true, left: true })} />
        <div className="absolute top-0 right-0 w-[6px] h-[6px] cursor-nesw-resize z-10" onPointerDown={(e) => onEdgeResize(e, { top: true, right: true })} />
        <div className="absolute bottom-0 left-0 w-[6px] h-[6px] cursor-nesw-resize z-10" onPointerDown={(e) => onEdgeResize(e, { bottom: true, left: true })} />
        <div className="absolute bottom-0 right-0 w-[6px] h-[6px] cursor-nwse-resize z-10" onPointerDown={(e) => onEdgeResize(e, { bottom: true, right: true })} />
      </>}
    </motion.div>
  );
}
