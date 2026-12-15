"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Sets data-active="true" while the wrapper is on screen, so CSS can run the
 * connector dash animation only when it can be seen.
 */
export function WhyPulseInView({
  className,
  children,
  label,
}: {
  className?: string;
  children: ReactNode;
  label?: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver((entries) => setActive(entries.some((e) => e.isIntersecting)), {
      threshold: 0.2,
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className={className} data-active={active ? "true" : "false"} role="img" aria-label={label}>
      {children}
    </div>
  );
}
