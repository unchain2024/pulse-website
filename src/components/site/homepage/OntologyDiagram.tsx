"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { useTranslations } from "next-intl";

import { cx } from "./ui";
import s from "./OntologyDiagram.module.css";

/**
 * Ontology diagram (designer hand-off "Neuron-Ontology", Figma 23571:152310).
 *
 * Three isometric plates: your tools, the ontology, your work. One customer request travels
 * up through them in a 9 s loop, 3 s per step: Connect → Ontology → Take action. Selecting a
 * step pauses on it; the round button plays and pauses. The loop also pauses while the diagram
 * is off screen or the tab is hidden, and starts paused when reduced motion is requested.
 *
 * Every coordinate is a design pixel on the 640×540 stack. Chips are placed by their centre,
 * on the plates' diamond grid (x = 136 + 92n, rows 36 or 38 apart), so a label can be any
 * length in either language. The CSS scales the stack to the width it is given.
 */

const ASSETS = "/assets/home";
const STEP_MS = 3000;
const LOOP_MS = STEP_MS * 3;
/** Where in a step the diagram rests when that step is selected. */
const SEEK_MS = 1150;

type Glyph = "mic" | "notes" | "search" | "sparkle" | "sync" | "bars";
type EntityIcon = "folder" | "building" | "check" | "flag";

/** 16×16 line icons for the "tools" and "work" chips. */
const GLYPHS: Record<Glyph, ReactNode> = {
  mic: (
    <>
      <rect x="6" y="2" width="4" height="7" rx="2" />
      <path d="M3.5 8a4.5 4.5 0 0 0 9 0M8 12.5V14" />
    </>
  ),
  notes: <path d="M4 2h5l3 3v9H4zM9 2v3h3M6 8.5h4M6 11h4" />,
  search: (
    <>
      <circle cx="7" cy="7" r="4" />
      <path d="M10 10l3.5 3.5" />
    </>
  ),
  sparkle: <path d="M8 2l1.4 3.6L13 7l-3.6 1.4L8 12 6.6 8.4 3 7l3.6-1.4z" />,
  sync: <path d="M3 6.5A5 5 0 0 1 12.5 5M13 9.5A5 5 0 0 1 3.5 11M12.5 2.5V5H10M3.5 13.5V11H6" />,
  bars: <path d="M3 13.5V8M8 13.5V3M13 13.5V10" />,
};

/** 16×16 line icons drawn inside the 20×20 tile of an ontology object. */
const ENTITY_ICONS: Record<EntityIcon, ReactNode> = {
  folder: <path d="M2.5 5a1 1 0 0 1 1-1h3l1.5 1.5h4.5a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1h-9a1 1 0 0 1-1-1z" />,
  building: <path d="M3 14V3h7v11M10 7h3v7M2 14h12M5.5 5.5h2M5.5 8h2M5.5 10.5h2" />,
  check: (
    <>
      <circle cx="8" cy="8" r="6" />
      <path d="M5.5 8.2l1.8 1.8 3.4-3.6" />
    </>
  ),
  flag: <path d="M4 14V2.5M4 3h7.5L10 5.5 11.5 8H4" />,
};

type Chip = {
  key: string;
  /** Centre of the chip. */
  x: number;
  y: number;
  logo?: string;
  glyph?: Glyph;
  entity?: EntityIcon;
  /** Column of the portrait sprite (0–2). */
  portrait?: number;
  /**
   * The chip its step is about: the source the request came from, the decision it became,
   * or the update waiting for review. It gets a halo while its step is active.
   */
  tone?: "source" | "decision" | "review";
  /** Longest labels: one size smaller on phones. */
  tight?: boolean;
};

const TOOL_CHIPS = [
  { key: "gmail", x: 228, y: 382, logo: "integrations/gmail.webp" },
  { key: "slack", x: 412, y: 382, logo: "integrations/slack.webp" },
  { key: "lineWorks", x: 136, y: 418, logo: "integrations/lineworks.webp", tight: true },
  { key: "meetings", x: 320, y: 418, glyph: "mic", tone: "source" },
  { key: "outlook", x: 504, y: 418, logo: "integrations/outlook.webp" },
  { key: "discord", x: 228, y: 454, logo: "ontology/discord.svg" },
  { key: "teams", x: 412, y: 454, logo: "integrations/teams.webp" },
  { key: "chatwork", x: 320, y: 490, logo: "integrations/chatwork.webp" },
] as const satisfies readonly Chip[];

const ENTITY_CHIPS = [
  { key: "tanaka", x: 228, y: 226, portrait: 2 },
  { key: "northStar", x: 412, y: 226, entity: "folder" },
  { key: "aoba", x: 136, y: 264, entity: "building" },
  { key: "trial", x: 320, y: 264, entity: "check", tone: "decision" },
  { key: "suzuki", x: 504, y: 264, portrait: 1 },
  { key: "kenSato", x: 228, y: 302, portrait: 0 },
  { key: "sendProposal", x: 412, y: 302, entity: "flag" },
] as const satisfies readonly Chip[];

const WORK_CHIPS = [
  { key: "notes", x: 228, y: 74, glyph: "notes" },
  { key: "askPulse", x: 412, y: 74, glyph: "search" },
  { key: "aiActions", x: 320, y: 110, glyph: "sparkle" },
  { key: "crmUpdates", x: 228, y: 146, glyph: "sync", tone: "review", tight: true },
  { key: "dashboards", x: 412, y: 146, glyph: "bars" },
] as const satisfies readonly Chip[];

/** Dotted arrows rising out of a plate: centre x, top y, height. */
const TOOL_FLOWS = [
  [136, 314, 104],
  [228, 350, 104],
  [320, 386, 104],
  [412, 350, 104],
  [504, 314, 104],
] as const;

const ONTOLOGY_FLOWS = [
  [136, 160, 104],
  [228, 186, 40],
  [320, 224, 40],
  [412, 186, 40],
  [504, 160, 104],
] as const;

/** Streaks travelling up the arrows: centre x, start y, distance, seconds into the loop. */
const TOOL_PULSES = [
  [136, 414, 96, 0],
  [412, 450, 96, 0.35],
  [320, 486, 96, 0.7],
  [228, 450, 96, 1.05],
  [504, 414, 96, 1.4],
] as const;

const ONTOLOGY_PULSES = [
  [320, 260, 32, 3.6],
  [136, 260, 96, 3.9],
  [412, 222, 32, 4.2],
  [504, 260, 96, 4.5],
  [228, 222, 32, 4.8],
] as const;

/** Links between objects, in the ontology plate's own (un-projected) 400×400 space. */
const LINKS = [
  { axis: "x", left: 70, top: 199, length: 260 },
  { axis: "y", left: 199, top: 70, length: 260 },
  { axis: "x", left: 70, top: 69, length: 130 },
  { axis: "y", left: 69, top: 70, length: 130 },
  { axis: "x", left: 200, top: 329, length: 130 },
] as const;

const STEPS = [
  { no: "01", label: "connectLabel", title: "connectTitle", body: "connectBody", status: "status1" },
  { no: "02", label: "modelLabel", title: "modelTitle", body: "modelBody", status: "status2" },
  { no: "03", label: "actLabel", title: "actTitle", body: "actBody", status: "status3" },
] as const;

function ChipIcon({ chip }: { chip: Chip }) {
  if (chip.logo) {
    return <img src={`${ASSETS}/${chip.logo}`} alt="" width={18} height={18} loading="lazy" />;
  }
  if (chip.portrait !== undefined) {
    return <span className={s.portrait} style={{ backgroundPositionX: `${chip.portrait * 50}%` }} />;
  }
  if (chip.glyph) {
    return (
      <svg className={s.glyph} width={14} height={14} viewBox="0 0 16 16" aria-hidden="true">
        {GLYPHS[chip.glyph]}
      </svg>
    );
  }
  if (chip.entity) {
    return (
      <svg className={cx(s.entityIcon, s[chip.entity])} width={20} height={20} viewBox="0 0 20 20" aria-hidden="true">
        <rect width="20" height="20" rx="6" />
        <g transform="translate(2 2)">{ENTITY_ICONS[chip.entity]}</g>
      </svg>
    );
  }
  return null;
}

function Chips({ chips, object = false, label }: { chips: readonly Chip[]; object?: boolean; label: (key: string) => string }) {
  return chips.map((chip) => (
    <span
      key={chip.key}
      className={cx(s.chip, object && s.object, chip.tone && s[chip.tone], chip.tight && s.tight)}
      style={{ left: chip.x, top: chip.y }}
    >
      <ChipIcon chip={chip} />
      {label(chip.key)}
      {chip.tone === "review" ? <span className={s.reviewDot} /> : null}
    </span>
  ));
}

function Flows({ flows }: { flows: readonly (readonly [number, number, number])[] }) {
  return flows.map(([x, y, h]) => (
    <svg
      key={`${x}-${y}`}
      className={s.flow}
      style={{ left: x - 4, top: y }}
      width={8}
      height={h}
      viewBox={`0 0 8 ${h}`}
      aria-hidden="true"
    >
      <path className={s.flowLine} d={`M4 ${h}V5`} />
      <path className={s.flowHead} d="M1.2 4.6 4 0l2.8 4.6z" />
    </svg>
  ));
}

function Pulses({ pulses }: { pulses: readonly (readonly [number, number, number, number])[] }) {
  return pulses.map(([x, y, distance, delay]) => (
    <span
      key={`${x}-${y}`}
      className={s.pulse}
      style={{ left: x - 1.5, top: y, "--rise": `-${distance}px`, animationDelay: `${delay}s` } as CSSProperties}
    />
  ));
}

function Plate({ top, green = false, shadow = false, children }: { top: number; green?: boolean; shadow?: boolean; children?: ReactNode }) {
  return (
    <>
      {shadow ? <span className={s.plateShadow} style={{ top }} /> : null}
      <span className={cx(s.plateSide, green && s.plateSideGreen)} style={{ top }} />
      <span className={cx(s.plate, green && s.plateGreen)} style={{ top }}>
        {children}
      </span>
    </>
  );
}

export function OntologyDiagram() {
  const t = useTranslations("site.homepage.ontology.diagram");
  const label = (key: string) => t(key as Parameters<typeof t>[0]);

  const rootRef = useRef<HTMLDivElement | null>(null);
  const stackRef = useRef<HTMLDivElement | null>(null);
  /** Position in the 9 s loop. The CSS animations are seeked to it whenever playback changes. */
  const elapsed = useRef(0);

  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [inView, setInView] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);

  const running = playing && inView && pageVisible;

  /** Puts every CSS animation in the stack at `elapsed`, running or held there. */
  const syncMotions = useCallback((run: boolean) => {
    const stack = stackRef.current;
    if (!stack || typeof stack.getAnimations !== "function") return;
    for (const motion of stack.getAnimations({ subtree: true })) {
      motion.currentTime = elapsed.current;
      if (run) motion.play();
      else motion.pause();
    }
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onReduce = () => {
      if (reduce.matches) setPlaying(false);
    };
    onReduce();
    reduce.addEventListener("change", onReduce);

    const onVisibility = () => setPageVisible(!document.hidden);
    onVisibility();
    document.addEventListener("visibilitychange", onVisibility);

    let io: IntersectionObserver | null = null;
    if (typeof IntersectionObserver === "undefined") {
      setInView(true);
    } else {
      io = new IntersectionObserver((entries) => setInView(entries.some((e) => e.isIntersecting)));
      io.observe(root);
    }

    return () => {
      reduce.removeEventListener("change", onReduce);
      document.removeEventListener("visibilitychange", onVisibility);
      io?.disconnect();
    };
  }, []);

  useEffect(() => {
    syncMotions(running);
    if (!running) return;

    let last: number | null = null;
    let frame = requestAnimationFrame(function tick(now: number) {
      if (last !== null) elapsed.current = (elapsed.current + now - last) % LOOP_MS;
      last = now;
      setActive(Math.floor(elapsed.current / STEP_MS));
      frame = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(frame);
  }, [running, syncMotions]);

  const selectStep = (index: number) => {
    elapsed.current = index * STEP_MS + SEEK_MS;
    setActive(index);
    setPlaying(false);
    syncMotions(false);
  };

  return (
    <div ref={rootRef} className={s.root}>
      <div className={s.panel}>
        <div className={s.diagram}>
          <div ref={stackRef} className={s.stack} role="img" aria-label={t("alt")}>
            {/* Painted back to front: each plate covers the tops of the arrows below it. */}
            <div className={cx(s.layer, active === 0 && s.layerActive)}>
              <Plate top={218} shadow />
              <Flows flows={TOOL_FLOWS} />
              <Pulses pulses={TOOL_PULSES} />
              <Chips chips={TOOL_CHIPS} label={label} />
            </div>

            <div className={cx(s.layer, active === 1 && s.layerActive)}>
              <Plate top={64} green>
                {LINKS.map(({ axis, left, top, length }) => (
                  <span
                    key={`${axis}-${left}-${top}`}
                    className={axis === "x" ? s.linkX : s.linkY}
                    style={{ left, top, [axis === "x" ? "width" : "height"]: length }}
                  />
                ))}
              </Plate>
              <Flows flows={ONTOLOGY_FLOWS} />
              <Pulses pulses={ONTOLOGY_PULSES} />
              <Chips chips={ENTITY_CHIPS} object label={label} />
            </div>

            <div className={cx(s.layer, active === 2 && s.layerActive)}>
              <Plate top={-90} />
              <Chips chips={WORK_CHIPS} label={label} />
            </div>
          </div>
        </div>

        {/* In reading order here; drawn bottom-up beside the plates on wide screens. */}
        <ol className={s.steps}>
          {STEPS.map((step, i) => (
            <li key={step.no}>
              <button
                type="button"
                className={cx(s.step, active === i && s.stepActive)}
                aria-pressed={active === i}
                onClick={() => selectStep(i)}
              >
                <span className={s.stepLabel}>
                  <span className={s.stepNo}>{step.no}</span>
                  {t(step.label)}
                </span>
                <span className={s.stepTitle}>{t(step.title)}</span>
                <span className={s.stepBody}>{t(step.body)}</span>
              </button>
            </li>
          ))}
        </ol>

        <div className={s.transport}>
          <button
            type="button"
            className={s.play}
            aria-label={playing ? t("pause") : t("play")}
            onClick={() => setPlaying((v) => !v)}
          >
            <svg viewBox="0 0 16 16" width={16} height={16} aria-hidden="true">
              <path fill="currentColor" d={playing ? "M4 3h3v10H4zm5 0h3v10H9z" : "M4 2l10 6-10 6z"} />
            </svg>
          </button>
          <span>{t(STEPS[active].status)}</span>
        </div>
      </div>
    </div>
  );
}
