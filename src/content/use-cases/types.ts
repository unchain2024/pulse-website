/**
 * Copy for the 16 use-case detail pages (`/[locale]/solutions/[slug]`). One file per locale
 * (en.ts, ja.ts) holds every page; the shape is checked here so both locales stay complete.
 */
import type { SolutionCategory, UseCaseSlug } from "@/components/site/homepage/solutionsData";

/** Photo avatars in public/assets/home/avatars. */
export type AvatarId =
  | "ken-sato"
  | "suzuki"
  | "tanaka"
  | "woman-1"
  | "man-1"
  | "woman-2"
  | "man-2"
  | "man-3"
  | "man-4";

/** Badge colours: warn = orange (pending / changed), ok = soft green, solid = filled green (the action to take), neutral = gray. */
export type Tone = "warn" | "ok" | "solid" | "neutral";

export interface Tag {
  label: string;
  tone: Tone;
}

export interface Person {
  name: string;
  avatar?: AvatarId;
}

interface PanelHead {
  /** Panel title, e.g. "Similar rollouts" or "Aoba / Rollout scope". */
  title: string;
  /** Show the green Neuron sparkle before the title (an AI-made panel). */
  sparkle?: boolean;
  /** Gray text on the right of the header, e.g. "3 examples". */
  meta?: string;
  /** Badge on the right of the header, e.g. "Needs approval". */
  badge?: Tag;
}

/** Three-column table: name (+ small line), what happened, source chip. */
export interface TablePanel extends PanelHead {
  type: "table";
  columns: [string, string, string];
  rows: { name: string; sub?: string; text: string; source: string }[];
}

/** Dated history; `highlight` marks the newest / changed entry in orange. */
export interface TimelinePanel extends PanelHead {
  type: "timeline";
  items: { date: string; title: string; body: string; highlight?: boolean }[];
}

/** A drafted email waiting for approval. */
export interface EmailPanel extends PanelHead {
  type: "email";
  toLabel: string;
  to: { name: string; org: string; avatar?: AvatarId };
  subjectLabel: string;
  subject: string;
  greeting: string;
  body: string;
}

/** Suggested actions, each with an owner and a status tag. `primary` marks the one to do now. */
export interface ChecklistPanel extends PanelHead {
  type: "checklist";
  items: { text: string; detail?: string; owner?: Person; tag: Tag; primary?: boolean }[];
}

/** Label / text rows, like a meeting brief. */
export interface BriefPanel extends PanelHead {
  type: "brief";
  rows: { label: string; text: string; tone?: Tone }[];
}

/** Counted themes with a bar, e.g. requests by number of customers. */
export interface BarsPanel extends PanelHead {
  type: "bars";
  items: { label: string; value: string; detail?: string; percent: number; highlight?: boolean }[];
}

/** One source item and the follow-ups that branch from it (who gets told what). */
export interface TreePanel extends PanelHead {
  type: "tree";
  root: { text: string; detail?: string; tag?: Tag };
  children: { text: string; detail?: string; tag?: Tag; primary?: boolean }[];
}

export type Panel = TablePanel | TimelinePanel | EmailPanel | ChecklistPanel | BriefPanel | BarsPanel | TreePanel;

export interface ScenarioStep {
  title: string;
  body: string;
  /** Green check line under the step. */
  outcome: string;
  panel: Panel;
}

export interface UseCaseCopy {
  /** Page title (h1); also the browser title "<title> | Neuron". */
  title: string;
  /** Hero lead; also the meta description. */
  lead: string;
  /** The "Neuron AI" chat mock in the hero. */
  chat: {
    question: string;
    /** Green line above the answer, e.g. "From 4 past meetings". */
    source: string;
    answerTitle: string;
    answerBody: string;
    chips: [string, string];
    calloutLabel: string;
    callout: string;
  };
  scenario: {
    title: string;
    subtitle: string;
    steps: [ScenarioStep, ScenarioStep, ScenarioStep];
  };
}

export interface CategoryCopy {
  /** Hero eyebrow, e.g. "Sales & Customer Success". */
  name: string;
  /** Heading above the other three use cases, e.g. "More ways sales teams use Neuron". */
  moreTitle: string;
}

export interface UseCaseLocale {
  categories: Record<SolutionCategory, CategoryCopy>;
  pages: Record<UseCaseSlug, UseCaseCopy>;
}
