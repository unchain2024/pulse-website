"use client";

import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type ReactNode,
} from "react";

import { cx } from "./ui";
import s from "./FeaturesIllustrations.module.css";

/** How long each tab stays before auto-advancing (the progress bar runs for this long). */
const AUTO_ADVANCE_MS = 5000;
/** After the visitor picks a tab, auto-advance waits this long without interaction before resuming. */
const IDLE_RESUME_MS = 10000;

/**
 * "AI actions" illustration tabs.
 *
 * The white pill slides to the selected tab and the panel rows rise in with a
 * stagger. While the tabs are on screen they auto-advance through all panels in
 * a loop; a thin bar inside the active pill shows the time left. The bar's own
 * CSS animation drives the timer (`animationend` advances), so pausing is just
 * `animation-play-state: paused`: on hover / focus inside, when scrolled out of
 * view and when the browser tab is hidden. Picking a tab stops auto-advance
 * until the visitor has been idle for 10 s. Reduced motion: no auto-advance and
 * no sliding (instant switch).
 */
export function FeaturesTabs({ label, tabs, panels }: { label: string; tabs: string[]; panels: ReactNode[] }) {
  const baseId = useId();
  const rootRef = useRef<HTMLDivElement | null>(null);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const idleTimer = useRef<number | null>(null);
  const [active, setActive] = useState(0);
  /** Bumped on every (re)start of the progress bar so its animation restarts from 0. */
  const [cycle, setCycle] = useState(0);
  const [held, setHeld] = useState(false);
  const [inView, setInView] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [pageHidden, setPageHidden] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(true);
  const count = tabs.length;

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener("change", sync);

    const onVisibility = () => setPageHidden(document.hidden);
    onVisibility();
    document.addEventListener("visibilitychange", onVisibility);

    const el = rootRef.current;
    let io: IntersectionObserver | null = null;
    if (el && typeof IntersectionObserver !== "undefined") {
      io = new IntersectionObserver((entries) => setInView(entries.some((e) => e.isIntersecting)), {
        threshold: 0.35,
      });
      io.observe(el);
    } else {
      setInView(true);
    }

    return () => {
      mq.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", onVisibility);
      io?.disconnect();
      if (idleTimer.current !== null) window.clearTimeout(idleTimer.current);
    };
  }, []);

  /** Any interaction with the tabs holds auto-advance; it resumes after IDLE_RESUME_MS of quiet. */
  const hold = useCallback(() => {
    setHeld(true);
    if (idleTimer.current !== null) window.clearTimeout(idleTimer.current);
    idleTimer.current = window.setTimeout(() => {
      idleTimer.current = null;
      setHeld(false);
      setCycle((c) => c + 1);
    }, IDLE_RESUME_MS);
  }, []);

  const pick = useCallback(
    (index: number, focus = false) => {
      hold();
      setActive(index);
      if (focus) tabRefs.current[index]?.focus();
    },
    [hold]
  );

  const advance = useCallback(() => {
    setActive((i) => (i + 1) % count);
    setCycle((c) => c + 1);
  }, [count]);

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

  const autoplay = !reducedMotion && !held;
  const paused = !inView || hovered || focused || pageHidden;

  return (
    <div
      ref={rootRef}
      className={cx(s.tabs, reducedMotion && s.tabsStatic)}
      style={{ "--tab-index": active, "--tab-count": count } as CSSProperties}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      onFocus={(event) => {
        // Keyboard focus pauses; focus left behind by a mouse click doesn't (the click already holds).
        if ((event.target as HTMLElement).matches(":focus-visible")) setFocused(true);
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setFocused(false);
      }}
    >
      <div role="tablist" aria-label={label} className={s.tabBar} onKeyDown={onKeyDown}>
        <span className={s.tabPill} aria-hidden="true">
          {autoplay ? (
            <span
              key={`${active}-${cycle}`}
              className={s.tabProgress}
              style={
                {
                  animationDuration: `${AUTO_ADVANCE_MS}ms`,
                  animationPlayState: paused ? "paused" : "running",
                } as CSSProperties
              }
              onAnimationEnd={(event) => {
                if (event.target === event.currentTarget) advance();
              }}
            />
          ) : null}
        </span>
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
