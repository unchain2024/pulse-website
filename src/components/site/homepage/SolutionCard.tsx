import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import { useLocale, useTranslations } from "next-intl";

import { SolutionCardPanel } from "./SolutionCardPanel";
import { cx } from "./ui";
import type { UseCaseSlug } from "./solutionsData";
import s from "./SolutionCard.module.css";

const A = "/assets/home/solutions";
const AV = "/assets/home/avatars";

type Tone = "green" | "orange";

/** Which mini UI each card shows (wireframes "Solutions" tab states). */
type MockSpec =
  | { kind: "list" | "timeline" | "tree"; tones: [Tone, Tone] }
  | { kind: "quote"; tone: Tone }
  | { kind: "bars"; fills: [number, number, number] }
  | { kind: "chat" | "meeting" | "checklist" | "graph" | "blocked" };

const MOCKS: Record<UseCaseSlug, MockSpec> = {
  "sales-follow-up": { kind: "list", tones: ["green", "green"] },
  "sales-past-wins": { kind: "chat" },
  "sales-churn-signals": { kind: "timeline", tones: ["orange", "orange"] },
  "sales-cross-team-opportunities": { kind: "tree", tones: ["orange", "green"] },
  "product-customer-feedback": { kind: "bars", fills: [86, 55, 34] },
  "product-next-experiment": { kind: "meeting" },
  "product-spec-conflicts": { kind: "list", tones: ["green", "orange"] },
  "product-cross-team-knowledge": { kind: "timeline", tones: ["orange", "orange"] },
  "manufacturing-defect-triage": { kind: "checklist" },
  "manufacturing-change-impact": { kind: "graph" },
  "manufacturing-veteran-knowledge": { kind: "quote", tone: "green" },
  "manufacturing-quality-to-customer": { kind: "list", tones: ["green", "green"] },
  "leadership-stalled-projects": { kind: "blocked" },
  "leadership-win-loss": { kind: "bars", fills: [84, 62, 36] },
  "leadership-decision-meetings": { kind: "list", tones: ["green", "orange"] },
  "leadership-cross-department": { kind: "tree", tones: ["orange", "green"] },
};

/** Mocks carried over from the earlier design keep its flat panel and warm bottom fade. */
const LEGACY = new Set<MockSpec["kind"]>(["chat", "meeting", "checklist", "graph", "blocked"]);

/** `t(key)` scoped to one card: `site.homepage.solutions.cards.<slug>.<key>`. */
type Msg = (key: string) => string;

/**
 * One use-case card (mini product UI, category, title, arrow), linking to its detail page.
 * Used by the homepage Solutions tabs and by the use-case pages; must render inside `.hp`.
 */
export function SolutionCard({
  slug,
  className,
  compact = false,
}: {
  slug: UseCaseSlug;
  className?: string;
  /** Use-case pages ("More ways…"): no category line, title beside the arrow, shorter preview. */
  compact?: boolean;
}) {
  const t = useTranslations("site.homepage.solutions");
  const locale = useLocale();
  const tr = t as unknown as Msg;
  const m: Msg = (key) => tr(`cards.${slug}.${key}`);
  const spec = MOCKS[slug];
  const legacy = LEGACY.has(spec.kind);

  return (
    <Link href={`/${locale}/solutions/${slug}`} className={cx(s.card, compact && s.compact, className)}>
      <SolutionCardPanel className={cx(s.panel, legacy && s.panelLegacy)}>
        <Mock spec={spec} m={m} common={tr} />
        {legacy ? <div className={s.fade} /> : null}
      </SolutionCardPanel>
      <div className={s.body}>
        <div className={s.head}>
          {compact ? <h3 className={s.title}>{m("title")}</h3> : <p className={s.category}>{m("category")}</p>}
          <span className={s.arrow} aria-hidden="true">
            <svg viewBox="0 0 20 20" width="14" height="14" fill="none">
              <path
                d="M4.16667 10H15.8333M10 15.8333L15.8333 10L10 4.16667"
                stroke="currentColor"
                strokeWidth="1.66667"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </div>
        {compact ? null : <h3 className={s.title}>{m("title")}</h3>}
      </div>
    </Link>
  );
}

function Mock({ spec, m, common }: { spec: MockSpec; m: Msg; common: Msg }) {
  switch (spec.kind) {
    case "list":
    case "tree":
    case "timeline":
      return <RowsMock kind={spec.kind} tones={spec.tones} m={m} />;
    case "quote":
      return <QuoteMock tone={spec.tone} m={m} />;
    case "bars":
      return <BarsMock fills={spec.fills} m={m} />;
    case "chat":
      return <ChatMock m={m} />;
    case "meeting":
      return <MeetingMock m={m} review={common("review")} needsApproval={common("needsApproval")} />;
    case "checklist":
      return <ChecklistMock m={m} />;
    case "graph":
      return <GraphMock m={m} />;
    case "blocked":
      return <BlockedMock m={m} review={common("review")} needsApproval={common("needsApproval")} />;
  }
}

/* ---------- Shared pieces ---------- */

function Icon({ name, size, className }: { name: string; size: number; className?: string }) {
  return <img className={cx(s.icon, className)} src={`${A}/${name}.svg`} alt="" width={size} height={size} />;
}

function Avatar({ name, size }: { name: string; size: number }) {
  return <img className={s.avatar} src={`${AV}/${name}.webp`} alt="" width={size} height={size} />;
}

/** "✦ Title" header with a divider, used by the newer mini UIs. */
function MockHeader({ children }: { children: ReactNode }) {
  return (
    <div className={s.header}>
      <Icon name="stars-green" size={15} />
      <span className={s.headerTitle}>{children}</span>
    </div>
  );
}

function Chip({ tone, children }: { tone: Tone | "solid"; children: ReactNode }) {
  return <span className={cx(s.chip, s[`chip_${tone}`])}>{children}</span>;
}

/** Source chip: "↗ Kitami Mfg • 10:32" */
function RefBadge({ children, small = false }: { children: ReactNode; small?: boolean }) {
  return (
    <span className={cx(s.ref, small && s.refSm)}>
      <Icon name={small ? "link-external-sm" : "link-external"} size={small ? 8.313 : 10} />
      <span>{children}</span>
    </span>
  );
}

/** Meeting title + "📅 date  👥 participants" row. */
function MeetingHeader({ title, date, people }: { title: string; date: string; people: string }) {
  return (
    <div className={s.meetingHead}>
      <p className={s.meetingTitle}>{title}</p>
      <div className={s.meta}>
        <span className={s.metaItem}>
          <Icon name="calendar" size={10.513} />
          <span>{date}</span>
        </span>
        <span className={s.metaItem}>
          <Icon name="users" size={10.513} />
          <span>{people}</span>
        </span>
      </div>
    </div>
  );
}

/* ---------- Newer mini UIs ---------- */

/** Three rows with a status chip; the last one is the highlighted next step. */
function RowsMock({
  kind,
  tones,
  m,
}: {
  kind: "list" | "tree" | "timeline";
  tones: [Tone, Tone];
  m: Msg;
}) {
  const rows = [
    { text: m("row1"), tag: m("row1Tag"), tone: tones[0] as Tone | "solid" },
    { text: m("row2"), tag: m("row2Tag"), tone: tones[1] as Tone | "solid" },
    { text: m("row3"), tag: m("row3Tag"), tone: "solid" as const },
  ];
  return (
    <div className={s.mock}>
      <MockHeader>{m("heading")}</MockHeader>
      <div className={cx(s.rows, s[`rows_${kind}`])}>
        {kind !== "list" ? <span className={s.rail} /> : null}
        {rows.map((r, i) => (
          <div key={i} className={cx(s.row, i === 2 && s.rowHl)}>
            {kind === "timeline" ? <span className={s.dot} /> : null}
            {kind === "tree" && i > 0 ? <span className={s.branch} /> : null}
            <span className={s.rowText}>{r.text}</span>
            <Chip tone={r.tone}>{r.tag}</Chip>
          </div>
        ))}
      </div>
    </div>
  );
}

/** Highlighted quote, then two rows. */
function QuoteMock({ tone, m }: { tone: Tone; m: Msg }) {
  return (
    <div className={s.mock}>
      <MockHeader>{m("heading")}</MockHeader>
      <div className={cx(s.rows, s.rows_quote)}>
        <p className={s.quote}>{m("quote")}</p>
        <div className={s.row}>
          <span className={s.rowText}>{m("row2")}</span>
          <Chip tone={tone}>{m("row2Tag")}</Chip>
        </div>
        <div className={cx(s.row, s.rowHl)}>
          <span className={s.rowText}>{m("row3")}</span>
          <Chip tone="solid">{m("row3Tag")}</Chip>
        </div>
      </div>
    </div>
  );
}

/** Three labelled bars with counts. */
function BarsMock({ fills, m }: { fills: [number, number, number]; m: Msg }) {
  return (
    <div className={s.mock}>
      <MockHeader>{m("heading")}</MockHeader>
      <div className={s.bars}>
        {fills.map((fill, i) => (
          <div key={i} className={s.bar}>
            <div className={s.barHead}>
              <span className={s.barLabel}>{m(`row${i + 1}`)}</span>
              <span className={s.barCount}>{m(`row${i + 1}Count`)}</span>
            </div>
            <span className={s.barTrack}>
              <span className={cx(s.barFill, s[`barFill${i + 1}`])} style={{ width: `${fill}%` } as CSSProperties} />
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------- Mini UIs carried over from the earlier design ---------- */

function ChatMock({ m }: { m: Msg }) {
  return (
    <div className={cx(s.mock, s.legacy, s.mockChat)}>
      <div className={s.chatHead}>
        <Icon name="stars-chat" size={13.608} />
        <span>{m("assistant")}</span>
      </div>
      <div className={s.chatBody}>
        <div className={s.chatAsk}>
          <p>{m("question")}</p>
        </div>
        <div className={s.chatAnswer}>
          <p className={s.chatSource}>{m("source")}</p>
          <div className={s.chatPoints}>
            <div className={s.chatPoint}>
              <p>{m("point1")}</p>
              <RefBadge>{m("point1Ref")}</RefBadge>
            </div>
            <div className={s.chatPoint}>
              <p>{m("point2")}</p>
              <RefBadge>{m("point2Ref")}</RefBadge>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function MeetingMock({ m, review, needsApproval }: { m: Msg; review: string; needsApproval: string }) {
  return (
    <div className={cx(s.mock, s.legacy, s.mockProduct)}>
      <div className={s.productMain}>
        <MeetingHeader title={m("meeting")} date={m("date")} people={m("participants")} />
        <div className={s.tabs}>
          <span className={s.tab}>
            <Icon name="recording" size={10.238} />
            {m("tabTranscript")}
          </span>
          <span className={cx(s.tab, s.tabActive)}>
            <Icon name="stars-tab" size={10.238} />
            {m("tabSummary")}
          </span>
        </div>
        <div className={s.notesWrap}>
          <div className={s.notes}>
            <div className={s.note}>
              <p className={s.noteLabel}>{m("agreed")}</p>
              <p className={s.noteText}>{m("agreedItem")}</p>
              <RefBadge small>{m("agreedTime")}</RefBadge>
            </div>
            <div className={s.note}>
              <p className={s.noteLabel}>{m("open")}</p>
              <p className={s.noteText}>{m("openItem")}</p>
              <RefBadge small>{m("openTime")}</RefBadge>
            </div>
          </div>
        </div>
      </div>
      <div className={s.actionsCol}>
        <p className={s.noteLabel}>{m("actions")}</p>
        <div className={s.miniAction}>
          <div className={s.miniActionTop}>
            <p className={s.miniActionTitle}>{m("actionTitle")}</p>
            <div className={s.miniBadges}>
              <span className={cx(s.miniBadge, s.miniBadgeSquare)}>
                <Icon name="gmail" size={8.786} />
              </span>
              <span className={s.miniBadge}>
                <Avatar name="tanaka" size={8} />
                {m("owner")}
              </span>
              <span className={cx(s.miniBadge, s.badgeWarn)}>{needsApproval}</span>
              <span className={s.miniBadge}>
                <Icon name="clock-xs" size={7.81} />
                {m("due")}
              </span>
            </div>
          </div>
          <span className={s.miniReview}>{review}</span>
        </div>
        <div className={s.miniActionGhost} />
      </div>
    </div>
  );
}

function ChecklistMock({ m }: { m: Msg }) {
  const rows = [1, 2, 3].map((n) => ({ n, text: m(`item${n}`), ref: m(`item${n}Ref`) }));
  return (
    <div className={cx(s.mock, s.legacy, s.mockList)}>
      <MeetingHeader title={m("meeting")} date={m("time")} people={m("participants")} />
      <span className={s.divider} />
      <div className={s.checkList}>
        <div className={s.checkHead}>
          <Icon name="stars-green" size={12} />
          <span>{m("heading")}</span>
        </div>
        {rows.map((r) => (
          <div key={r.n} className={cx(s.checkRow, r.n === 1 && s.checkRowFirst)}>
            <div className={s.checkText}>
              <span className={s.checkNum}>{r.n}</span>
              <span className={s.checkLabel}>{r.text}</span>
            </div>
            <RefBadge>{r.ref}</RefBadge>
          </div>
        ))}
      </div>
    </div>
  );
}

function BlockedMock({ m, review, needsApproval }: { m: Msg; review: string; needsApproval: string }) {
  const actions = [
    { title: m("action1"), icon: "icon-b", avatar: "woman-1", owner: m("action1Owner"), due: m("action1Due"), hl: true },
    { title: m("action2"), icon: "icon-heart", avatar: "tanaka", owner: m("action2Owner"), due: m("action2Due"), hl: false },
  ];
  return (
    <div className={cx(s.mock, s.legacy, s.mockLeads)}>
      <div className={s.leadsHead}>
        <MeetingHeader title={m("meeting")} date={m("date")} people={m("participants")} />
        <span className={cx(s.blocked, s.badgeWarn)}>{m("blocked")}</span>
      </div>
      <div className={s.leadsList}>
        {actions.map((a) => (
          <div key={a.icon} className={cx(s.leadAction, a.hl && s.leadActionHl)}>
            <div className={s.leadMain}>
              <p className={s.leadTitle}>{a.title}</p>
              <div className={s.leadBadges}>
                <span className={cx(s.leadBadge, s.leadBadgeSquare)}>
                  <Icon name={a.icon} size={10.266} />
                </span>
                <span className={s.leadBadge}>
                  <Avatar name={a.avatar} size={10.5} />
                  {a.owner}
                </span>
                <span className={cx(s.leadBadge, s.badgeWarn)}>{needsApproval}</span>
                <span className={s.leadBadge}>
                  <Icon name="clock" size={10.487} />
                  {a.due}
                </span>
              </div>
            </div>
            <span className={s.leadReview}>{review}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function GraphMock({ m }: { m: Msg }) {
  return (
    <div className={cx(s.mock, s.legacy, s.mockGraph)}>
      <p className={s.meetingTitle}>{m("graphTitle")}</p>
      <div className={s.graph}>
        <img className={s.edgeUnderReview} src={`${A}/edge-under-review.svg`} alt="" width={92} height={40} />
        <img className={s.edgeAffects} src={`${A}/edge-affects.svg`} alt="" width={94.6667} height={39.1667} />
        <img className={s.edgeProject} src={`${A}/edge-project.svg`} alt="" width={92} height={1} />
        <span className={cx(s.edgeLabel, s.edgeLabelAffects)}>{m("affects")}</span>
        <span className={cx(s.edgeLabel, s.edgeLabelReview)}>{m("underReview")}</span>

        <div className={cx(s.node, s.nodeSource)}>
          <span className={s.nodeLabel}>{m("changeLabel")}</span>
          <span className={s.nodeValue}>{m("changeValue")}</span>
        </div>
        <div className={s.nodeCol}>
          <div className={cx(s.node, s.nodeGreen)}>
            <span className={s.nodeLabel}>{m("specLabel")}</span>
            <span className={s.nodeValue}>{m("specValue")}</span>
          </div>
          <div className={cx(s.node, s.nodeGreen)}>
            <span className={s.nodeLabel}>{m("projectLabel")}</span>
            <span className={s.nodeValue}>{m("projectValue")}</span>
          </div>
          <div className={s.node}>
            <span className={s.nodeLabel}>{m("contractLabel")}</span>
            <span className={s.nodeValue}>{m("contractValue")}</span>
          </div>
        </div>
      </div>
      <p className={s.graphSource}>{m("source")}</p>
    </div>
  );
}
