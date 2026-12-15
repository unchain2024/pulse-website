"use client";

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

import { cx } from "./ui";
import s from "./FeaturesIllustrations.module.css";

const DESIGN_WIDTH = 652;

/**
 * Holds one 652×440 product mock-up. Below that width it scales the whole
 * drawing down (transform) so it never reflows or overflows, and it flags
 * the first time it scrolls into view so the arrow / highlight animations run.
 */
export function FeaturesStage({
  children,
  className,
  hidden = false,
}: {
  children: ReactNode;
  className?: string;
  /** Static mock-ups are decorative: the row text already says the same thing. */
  hidden?: boolean;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [scale, setScale] = useState<number | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const measure = () => setScale(Math.min(1, el.clientWidth / DESIGN_WIDTH));
    measure();
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(measure) : null;
    ro?.observe(el);

    let io: IntersectionObserver | null = null;
    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
    } else {
      io = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            setInView(true);
            io?.disconnect();
          }
        },
        { threshold: 0.45 }
      );
      io.observe(el);
    }

    return () => {
      ro?.disconnect();
      io?.disconnect();
    };
  }, []);

  return (
    <div
      ref={ref}
      className={cx(s.stage, inView && s.inView, className)}
      style={scale === null ? undefined : ({ "--stage-scale": scale } as CSSProperties)}
      aria-hidden={hidden || undefined}
    >
      <div className={s.stageInner}>{children}</div>
    </div>
  );
}
