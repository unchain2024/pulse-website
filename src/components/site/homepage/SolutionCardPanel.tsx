"use client";

import { useEffect, useRef, type ReactNode } from "react";

/** Native width of the mini-UI panel in the design (the mock is 328 px plus 12 px of panel on each side). */
const NATIVE_WIDTH = 352;

/**
 * Preview panel of a Solutions card. The mini UI is laid out at its native design size and scaled
 * to the panel width with `--k` (CSS supplies a per-breakpoint fallback until this runs).
 */
export function SolutionCardPanel({ className, children }: { className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const apply = () => {
      const width = el.clientWidth;
      // Hidden tab panels report 0: keep the last value until they are shown again.
      if (width > 0) el.style.setProperty("--k", String(Math.min(1, width / NATIVE_WIDTH)));
    };
    apply();
    const ro = new ResizeObserver(apply);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div ref={ref} className={className} aria-hidden="true">
      {children}
    </div>
  );
}
