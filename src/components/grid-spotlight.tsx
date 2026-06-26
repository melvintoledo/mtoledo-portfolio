"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { GRID_CELL, GRID_LINE, gridBackgroundImage } from "@/lib/grid";
import { cn } from "@/lib/utils";

type GridSpotlightProps = {
  /** Cell size in px (shared source of truth so every instance is in phase). */
  cellSize?: number;
  /** Spotlight radius in px. */
  radius?: number;
  /** Accent color the revealed lines/dots tint toward. Pulled from theme by default. */
  accent?: string;
  /** Opacity of the always-on faint base grid (0–1). */
  baseOpacity?: number;
  /** Opacity of the revealed grid at the cursor (0–1). */
  spotOpacity?: number;
  /** Lerp factor per frame (0–1). Lower = the reveal trails the cursor more. */
  ease?: number;
  /** Ms of no movement before the spotlight fades out. */
  idleTimeout?: number;
  /** false = static base grid only (no cursor follow). Use for the hero baseline. */
  interactive?: boolean;
  /** true = absolute (fills nearest positioned parent) instead of fixed full-viewport. */
  contained?: boolean;
  /** Optional mask on the base layer, e.g. a hero vignette. */
  baseMask?: string;
  className?: string;
};

export function GridSpotlight({
  cellSize = GRID_CELL,
  radius = 220,
  accent = "var(--brand)",
  baseOpacity = 0.5,
  spotOpacity = 1,
  ease = 0.16,
  idleTimeout = 1800,
  interactive = true,
  contained = false,
  baseMask,
  className,
}: GridSpotlightProps) {
  const spotRef = useRef<HTMLDivElement>(null);
  // Cursor target + lerped current both live in refs: mouse moves NEVER re-render.
  const target = useRef({ x: 0, y: 0 });
  const current = useRef({ x: 0, y: 0 });

  // Only enable the cursor effect on a fine pointer with motion allowed —
  // touch + prefers-reduced-motion fall back to the static base grid.
  const [enabled, setEnabled] = useState(false);
  useEffect(() => {
    if (!interactive) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const fine = window.matchMedia("(pointer: fine)");
    const sync = () => setEnabled(!reduce.matches && fine.matches);
    sync();
    reduce.addEventListener("change", sync);
    fine.addEventListener("change", sync);
    return () => {
      reduce.removeEventListener("change", sync);
      fine.removeEventListener("change", sync);
    };
  }, [interactive]);

  useEffect(() => {
    if (!enabled) return;
    const el = spotRef.current;
    if (!el) return;

    let raf = 0;
    let running = false;
    let seeded = false;
    let idleId: ReturnType<typeof setTimeout>;

    const write = () => {
      el.style.setProperty("--mx", `${current.current.x}px`);
      el.style.setProperty("--my", `${current.current.y}px`);
    };

    // The rAF runs ONLY while the spotlight is catching up to the cursor. It
    // pauses itself the instant it settles (idle) and resumes on the next move,
    // so we never render frames for a stationary pointer.
    const tick = () => {
      const dx = target.current.x - current.current.x;
      const dy = target.current.y - current.current.y;
      current.current.x += dx * ease;
      current.current.y += dy * ease;
      write();
      if (Math.abs(dx) < 0.1 && Math.abs(dy) < 0.1) {
        running = false; // settled → stop the loop
        raf = 0;
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    const ensureLoop = () => {
      if (!running) {
        running = true;
        raf = requestAnimationFrame(tick);
      }
    };
    const stopLoop = () => {
      running = false;
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
    };

    const onMove = (e: MouseEvent) => {
      target.current.x = e.clientX;
      target.current.y = e.clientY;
      // First sample (mount or re-entry): snap so it doesn't sweep in.
      if (!seeded) {
        current.current.x = e.clientX;
        current.current.y = e.clientY;
        seeded = true;
        write();
      }
      el.style.opacity = String(spotOpacity); // fade in via CSS transition
      ensureLoop();
      clearTimeout(idleId);
      idleId = setTimeout(() => {
        el.style.opacity = "0"; // idle → fade out, loop already settled
        stopLoop();
      }, idleTimeout);
    };
    const fadeOut = () => {
      el.style.opacity = "0";
      clearTimeout(idleId);
      stopLoop();
      seeded = false; // re-snap on next entry
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    document.documentElement.addEventListener("mouseleave", fadeOut);
    window.addEventListener("blur", fadeOut);

    return () => {
      stopLoop();
      clearTimeout(idleId);
      window.removeEventListener("mousemove", onMove);
      document.documentElement.removeEventListener("mouseleave", fadeOut);
      window.removeEventListener("blur", fadeOut);
    };
  }, [enabled, ease, spotOpacity, idleTimeout]);

  // Contained instances sit at an offset (e.g. the hero starts ~65px down), so
  // anchor their grid to the viewport with background-attachment: fixed to keep
  // the SAME phase as the global fixed layer. The fixed layer needs no anchor.
  const attach = contained ? "fixed" : undefined;
  const size = `${cellSize}px ${cellSize}px`;

  const baseStyle: CSSProperties = {
    backgroundImage: gridBackgroundImage(GRID_LINE),
    backgroundSize: size,
    backgroundAttachment: attach,
    opacity: baseOpacity,
    WebkitMaskImage: baseMask,
    maskImage: baseMask,
  };

  // Reveal = the SAME grid, tinted low-saturation toward the accent, plus dots
  // at the intersections. Kept subtle so it reads as a soft light, not neon.
  const accentLine = `color-mix(in oklab, ${accent} 30%, var(--border))`;
  const dotColor = `color-mix(in oklab, ${accent} 55%, var(--border))`;
  const half = cellSize / 2;
  const mask = `radial-gradient(circle ${radius}px at var(--mx) var(--my), #000 0%, transparent 78%)`;
  const revealStyle = {
    backgroundImage:
      `${gridBackgroundImage(accentLine)},` +
      // dot centered in its tile; offset by half a cell so it lands on intersections
      `radial-gradient(circle, ${dotColor} 0, ${dotColor} 1px, transparent 1.8px)`,
    backgroundSize: `${size}, ${size}, ${size}`,
    backgroundPosition: `0 0, 0 0, ${half}px ${half}px`,
    backgroundAttachment: attach,
    "--mx": "50%",
    "--my": "50%",
    opacity: 0,
    transition: "opacity 250ms ease",
    WebkitMaskImage: mask,
    maskImage: mask,
    willChange: "opacity",
  } as CSSProperties;

  return (
    <div
      aria-hidden
      className={cn(
        "pointer-events-none -z-10",
        contained ? "absolute inset-0" : "fixed inset-0",
        className,
      )}
    >
      {/* Base: one faint, neutral grid (single source of truth for the page). */}
      <div className="absolute inset-0" style={baseStyle} />
      {/* Reveal: phase-aligned with the base, so it brightens existing lines
          inside the cursor circle instead of drawing a second offset grid. */}
      {interactive && (
        <div ref={spotRef} className="absolute inset-0" style={revealStyle} />
      )}
    </div>
  );
}
