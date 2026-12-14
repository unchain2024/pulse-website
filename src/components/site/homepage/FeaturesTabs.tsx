"use client";

import { useCallback, useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";

import { cx } from "./ui";
import s from "./FeaturesIllustrations.module.css";

const AUTO_ADVANCE_MS = 5000;

/**
 * "AI actions" illustration tabs. Click / arrow keys switch panels with a
 * cross-fade. While the tabs are on screen they auto-advance every 5s until
 * the visitor picks a tab themselves (or prefers reduced motion).
 */
export function FeaturesTabs({ label, tabs, panels }: { label: string; tabs: string[]; panels: ReactNode[] }) {
  const baseId = useId();
  const rootRef = useRef<HTMLDivElement | null>(null);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [active, setActive] = useState(0);
  const [userPicked, setUserPicked] = useState(false);
  const [inView, setInView] = useState(false);
  const [paused, setPaused] = useState(false);
  const count = tabs.length;

  useEffect(() => {
    const el = rootRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver((entries) => setInView(entries.some((e) => e.isIntersecting)), {
      threshold: 0.4,
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (userPicked || !inView || paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => setActive((i) => (i + 1) % count), AUTO_ADVANCE_MS);
    return () => window.clearInterval(timer);
  }, [userPicked, inView, paused, count]);

  const pick = useCallback((index: number, focus = false) => {
    setUserPicked(true);
    setActive(index);
    if (focus) tabRefs.current[index]?.focus();
  }, []);

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    let next: number | null = null;
    if (event.key === "ArrowRight") next = (active + 1) % count;
    else if (event.key === "ArrowLeft") next = (active - 1 + count) % count;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = count - 1;
    if (next === null) return;
    event.preventDefault();
    pick(next, true);
  };

  return (
    <div
      ref={rootRef}
      className={s.tabs}
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div role="tablist" aria-label={label} className={s.tabBar} onKeyDown={onKeyDown}>
        {tabs.map((tab, i) => (
          <button
            key={tab}
            ref={(node) => {
              tabRefs.current[i] = node;
            }}
            type="button"
            role="tab"
            id={`${baseId}-tab-${i}`}
            aria-selected={i === active}
            aria-controls={`${baseId}-panel-${i}`}
            tabIndex={i === active ? 0 : -1}
            className={cx(s.tab, i === active && s.tabActive)}
            onClick={() => pick(i)}
          >
            {tab}
          </button>
        ))}
      </div>
      <div className={s.tabPanels}>
        {panels.map((panel, i) => (
          <div
            key={i}
            role="tabpanel"
            id={`${baseId}-panel-${i}`}
            aria-labelledby={`${baseId}-tab-${i}`}
            aria-hidden={i !== active}
            inert={i !== active}
            className={cx(s.tabPanel, i === active && s.tabPanelActive)}
          >
            {panel}
          </div>
        ))}
      </div>
    </div>
  );
}
