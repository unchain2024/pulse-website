"use client";

import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";

import { cx } from "./ui";
import s from "./Solutions.module.css";

/** Team tabs of the Solutions section (WAI-ARIA tabs, manual activation on click, arrows move + select). */
export function SolutionsTabs({ label, tabs, panels }: { label: string; tabs: string[]; panels: ReactNode[] }) {
  const baseId = useId();
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [active, setActive] = useState(0);
  const count = tabs.length;

  const select = (index: number, focus = false) => {
    setActive(index);
    const tab = tabRefs.current[index];
    if (!tab) return;
    if (focus) tab.focus({ preventScroll: true });
    // Keep the chosen tab visible when the bar scrolls horizontally (narrow screens),
    // without moving the page vertically.
    const bar = tab.parentElement;
    if (bar && bar.scrollWidth > bar.clientWidth) {
      const left = tab.offsetLeft - (bar.clientWidth - tab.offsetWidth) / 2;
      bar.scrollTo({ left, behavior: "smooth" });
    }
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    let next: number | null = null;
    if (event.key === "ArrowRight") next = (active + 1) % count;
    else if (event.key === "ArrowLeft") next = (active - 1 + count) % count;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = count - 1;
    if (next === null) return;
    event.preventDefault();
    select(next, true);
  };

  return (
    <div className={s.tabs}>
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
            onClick={() => select(i)}
          >
            {tab}
          </button>
        ))}
      </div>
      {panels.map((panel, i) => (
        <div
          key={i}
          role="tabpanel"
          id={`${baseId}-panel-${i}`}
          aria-labelledby={`${baseId}-tab-${i}`}
          hidden={i !== active}
          className={s.panel}
        >
          {panel}
        </div>
      ))}
    </div>
  );
}
