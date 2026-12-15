import type { CSSProperties, ReactNode } from "react";
import { useTranslations } from "next-intl";

import { FeaturesStage } from "./FeaturesStage";
import { FeaturesTabs } from "./FeaturesTabs";
import { cx, richTags } from "./ui";
import s from "./FeaturesIllustrations.module.css";

/*
 * Product mock-ups for the Features section, drawn in HTML/CSS at the Figma
 * size (652×440) and scaled down as a whole by <FeaturesStage> on narrow screens.
 */

const A = "/assets/home/features";

function Img({ src, size, className }: { src: string; size: number | [number, number]; className?: string }) {
  const [w, h] = Array.isArray(size) ? size : [size, size];
  return <img className={className} src={`${A}/${src}`} alt="" width={w} height={h} />;
}

/** Photo avatar (110×110 source, shown round). */
function Avatar({ who, size, className }: { who: "ken-sato" | "suzuki"; size: number; className?: string }) {
  return (
    <img
      className={cx(s.avatar, className)}
      src={`/assets/home/avatars/${who}.webp`}
      alt=""
      width={size}
      height={size}
    />
  );
}

function WindowControls() {
  return (
    <span className={s.controls}>
      <span />
      <span />
      <span />
    </span>
  );
}

type ArrowVariant = "notes" | "glossary" | "people";

/** The green curved arrow (Figma vector, one shape reused with a different rotation per row). */
function Arrow({ variant }: { variant: ArrowVariant }) {
  return (
    <span className={cx(s.arrow, s[`arrow_${variant}`])}>
      <span className={s.arrowShape}>
        <Img src="arrow.svg" size={[74, 137]} />
      </span>
    </span>
  );
}

function useMock() {
  return useTranslations("site.homepage.features.mock");
}

/* ---------------------------------------------------------------- */
/* Shared pieces                                                     */
/* ---------------------------------------------------------------- */

function TimeBadge({ tone }: { tone: "green" | "gray" }) {
  const t = useMock();
  return tone === "green" ? (
    <span className={cx(s.timeBadge, s.timeBadgeGreen)}>
      <Img src="link-external-green.svg" size={14.388} />
      {t("time")}
    </span>
  ) : (
    <span className={s.timeBadge}>
      <Img src="link-external-gray.svg" size={12} />
      {t("time")}
    </span>
  );
}

/** Meeting window with the AI summary (rows "Meeting notes" and "Smart glossary"). */
function NotesWindow({ glossary = false }: { glossary?: boolean }) {
  const t = useMock();
  const term = (chunks: ReactNode) =>
    glossary ? <span className={cx(s.termChip, s.pulse)}>{chunks}</span> : chunks;

  return (
    <div className={cx(s.window, s.notesWindow, glossary && s.notesWindowGlossary)}>
      <div className={s.nav}>
        <WindowControls />
      </div>
      <div className={s.notesMain}>
        <div className={s.notesHead}>
          <p className={s.notesTitle}>{t("meetingTitle")}</p>
          <div className={s.notesMeta}>
            <span className={s.metaItem}>
              <Img src="calendar.svg" size={12.23} />
              {t("meetingDate")}
            </span>
            <span className={s.metaItem}>
              <Img src="users-01.svg" size={12.23} />
              {t("participants")}
            </span>
          </div>
        </div>
        <div className={s.miniTabs}>
          <span className={s.miniTab}>
            <Img src="recording-01.svg" size={11.96} />
            {t("tabTranscript")}
          </span>
          <span className={cx(s.miniTab, s.miniTabActive)}>
            <Img src="stars-01.svg" size={11.96} />
            {t("tabSummary")}
          </span>
        </div>
        <div className={s.notesBody}>
          <div className={s.noteList}>
            <p className={s.noteHead}>{t("overview")}</p>
            <p className={cx(s.noteText, s.noteOverview)}>{t("overviewBody")}</p>
          </div>
          <div className={s.noteList}>
            <p className={s.noteHead}>{t("agreed")}</p>
            <div className={s.noteLines}>
              <p className={s.noteText}>{t.rich("agreed1", { ...richTags, term })}</p>
              <p className={s.noteText}>{t("agreed2")}</p>
            </div>
            <TimeBadge tone={glossary ? "gray" : "green"} />
          </div>
          <div className={s.noteList}>
            <p className={s.noteHead}>{t("nextSteps")}</p>
            <p className={s.noteText}>{t("next1")}</p>
          </div>
          <div className={s.noteList}>
            <p className={s.noteHead}>{t("stillOpen")}</p>
            <p className={s.noteText}>{t("open1")}</p>
            <TimeBadge tone="gray" />
          </div>
        </div>
      </div>
    </div>
  );
}

function TaskBadges({
  large = false,
  app = "gmail.svg",
  who,
  date,
}: {
  large?: boolean;
  app?: string;
  who?: string;
  date?: string;
}) {
  const t = useMock();
  const icon = large ? 14.4 : 10.487;
  return (
    <div className={cx(s.badges, large && s.badgesLarge)}>
      <span className={cx(s.badge, s.badgeIcon)}>
        <Img src={app} size={app === "hubspot.svg" ? (large ? 12 : 9) : large ? 16 : 11.798} />
      </span>
      <span className={s.badge}>
        <Avatar who="suzuki" size={large ? 14 : 10} className={s.badgeAvatar} />
        {who ?? t("suzuki")}
      </span>
      <span className={cx(s.badge, s.badgeWarning)}>{t("needsApproval")}</span>
      <span className={s.badge}>
        <Img src="clock.svg" size={icon} />
        {date ?? t("dec18")}
      </span>
    </div>
  );
}

function SidePanelHeader({ title }: { title: string }) {
  return (
    <div className={s.sideHead}>
      <p className={s.sideTitle}>{title}</p>
      <Img src="x-close.svg" size={11.51} />
    </div>
  );
}

/* ---------------------------------------------------------------- */
/* Row 1: Meeting notes                                              */
/* ---------------------------------------------------------------- */

function TranscriptPanel() {
  const t = useMock();
  const lines: Array<{ time: string; who: "suzuki" | "ken-sato"; name: string; text: string; highlight?: boolean }> = [
    { time: "10:31", who: "suzuki", name: t("suzuki"), text: t("line1") },
    { time: "10:32", who: "ken-sato", name: t("kenSato"), text: t("line2") },
    { time: "10:33", who: "ken-sato", name: t("kenSato"), text: t("line3"), highlight: true },
  ];
  return (
    <div className={cx(s.window, s.transcript)}>
      <div className={s.transcriptTop}>
        <p className={s.panelLabel}>{t("transcript")}</p>
        <div className={s.transcriptLines}>
          {lines.map((line) => (
            <div key={line.time} className={s.transcriptRow}>
              <span className={s.transcriptTime}>{line.time}</span>
              <div className={cx(s.bubble, line.highlight && s.bubbleHighlight, line.highlight && s.pulse)}>
                <span className={s.speaker}>
                  <Avatar who={line.who} size={20} className={s.avatarSm} />
                  {line.name}
                </span>
                <p className={s.bubbleText}>{line.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <hr className={s.rule} />
      <div className={s.suggested}>
        <p className={s.panelLabel}>{t("suggestedAction")}</p>
        <div className={s.actionCard}>
          <p className={s.actionTitle}>{t("taskTitle")}</p>
          <TaskBadges />
          <span className={cx(s.miniButton, s.actionButton)}>{t("review")}</span>
        </div>
      </div>
    </div>
  );
}

export function NotesIllustration() {
  return (
    <FeaturesStage hidden>
      <div className={s.illus}>
        <NotesWindow />
        <TranscriptPanel />
        <Arrow variant="notes" />
      </div>
    </FeaturesStage>
  );
}

/* ---------------------------------------------------------------- */
/* Row 2: AI actions (tabs)                                          */
/* ---------------------------------------------------------------- */

/** Staggered entrance: each direct row gets an index the CSS turns into a delay. */
function rise(i: number) {
  return { className: s.rise, style: { "--i": i } as CSSProperties };
}

function PanelCard({ children, className }: { children: ReactNode; className?: string }) {
  const t = useMock();
  return (
    <div className={cx(s.taskCard, className)}>
      <p className={cx(s.taskCardTitle, s.rise)} style={rise(0).style}>
        {t("meetingTitle")}
      </p>
      {children}
    </div>
  );
}

function BreakDownPanel() {
  const t = useMock();
  return (
    <PanelCard>
      <div className={cx(s.taskRow, s.rise, s.pulse)} style={rise(1).style}>
        <div className={s.taskRowText}>
          <p className={s.taskRowTitle}>{t("taskTitle")}</p>
          <TaskBadges large />
        </div>
        <span className={s.button}>{t("review")}</span>
      </div>
      <div className={cx(s.infoGrid, s.rise)} style={rise(2).style}>
        <div className={s.infoBox}>
          <p className={s.infoLabel}>{t("suggestedOwner")}</p>
          <p className={s.infoValue}>{t("suggestedOwnerValue")}</p>
        </div>
        <div className={s.infoBox}>
          <p className={s.infoLabel}>{t("previousTerms")}</p>
          <p className={s.infoValue}>{t("previousTermsValue")}</p>
        </div>
      </div>
      <div className={cx(s.infoBox, s.rise)} style={rise(3).style}>
        <p className={s.infoLabel}>{t("suggestedAttachment")}</p>
        <span className={s.fileChip}>
          <Img src="file-pdf.svg" size={[24, 28]} />
          {t("attachmentName")}
        </span>
      </div>
    </PanelCard>
  );
}

/** Card shared by the approval tabs: task title, badges, content, and a Decline / Approve footer. */
function ApprovalCard({ title, app, children }: { title: string; app: string; children: ReactNode }) {
  const t = useMock();
  return (
    <div className={cx(s.taskCard, s.approvalCard)}>
      <div className={s.approvalHead}>
        <p className={cx(s.approvalTitle, s.rise)} style={rise(0).style}>
          {title}
        </p>
        <div {...rise(1)}>
          <TaskBadges large app={app} who={t("you")} date={t("dec16")} />
        </div>
      </div>
      {children}
      <div className={s.approvalFoot}>
        <span className={s.buttonDecline}>{t("decline")}</span>
        <span className={cx(s.button, s.buttonLg)}>{t("approveSend")}</span>
      </div>
    </div>
  );
}

function EmailPanel() {
  const t = useMock();
  return (
    <ApprovalCard title={t("emailTask")} app="gmail.svg">
      <div className={cx(s.emailField, s.rise)} style={rise(2).style}>
        <span className={s.emailLabel}>{t("emailTo")}</span>
        <span className={s.emailValue}>{t("emailToValue")}</span>
      </div>
      <div className={cx(s.emailField, s.rise)} style={rise(3).style}>
        <span className={s.emailLabel}>{t("emailSubject")}</span>
        <span className={s.emailValue}>{t("emailSubjectValue")}</span>
      </div>
      <div className={cx(s.emailBody, s.rise, s.pulse)} style={rise(4).style}>
        <p>{t("emailGreeting")}</p>
        <p>{t.rich("emailBody", richTags)}</p>
        <ul className={s.emailList}>
          <li>{t("emailItem1")}</li>
          <li>{t("emailItem2")}</li>
        </ul>
      </div>
    </ApprovalCard>
  );
}

function CheckBox() {
  return (
    <span className={s.checkbox}>
      <svg width="10" height="8" viewBox="0 0 10 8" fill="none" aria-hidden="true">
        <path d="M1 4.2 3.6 6.8 9 1.2" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

function ChangeArrow() {
  return (
    <svg className={s.changeArrow} width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
      <path d="M1.5 6h9M6.5 2l4 4-4 4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function CrmPanel() {
  const t = useMock();
  const rows = [
    { label: t("crmField1"), from: t("crmField1From"), to: t("crmField1To") },
    { label: t("crmField2"), from: t("crmField2From"), to: t("crmField2To") },
  ];
  return (
    <ApprovalCard title={t("crmTask")} app="hubspot.svg">
      <div className={cx(s.changeBox, s.rise)} style={rise(2).style}>
        <div className={s.changeHead}>
          <p className={s.changeTitle}>{t("crmTitle")}</p>
          <p className={s.changeHint}>{t("crmHint")}</p>
        </div>
        {rows.map((row, i) => (
          <div key={row.label} className={cx(s.changeRow, i === 0 && s.pulse)}>
            <CheckBox />
            <span className={s.changeText}>
              <span className={s.changeLabel}>{row.label}</span>
              <span className={s.changeValues}>
                <span className={s.changeFrom}>{row.from}</span>
                <ChangeArrow />
                <span className={s.changeTo}>{row.to}</span>
              </span>
            </span>
          </div>
        ))}
      </div>
    </ApprovalCard>
  );
}

function SlotsPanel() {
  const t = useMock();
  const days = [
    [t("day1"), t("day1Date")],
    [t("day2"), t("day2Date")],
    [t("day3"), t("day3Date")],
  ];
  const slots = [
    { time: t("slot1Time"), label: t("slot1"), tone: s.slotMine },
    { time: t("slot2Time"), label: t("slot2"), tone: s.slotFree, best: true },
    { time: t("slot3Time"), label: t("slot3"), tone: s.slotBusy },
    { time: t("slot4Time"), label: t("slot4"), tone: s.slotFree },
  ];
  return (
    <ApprovalCard title={t("slotsTask")} app="google-calendar.svg">
      <div className={cx(s.changeBox, s.slotsBox, s.rise)} style={rise(2).style}>
        <div className={s.slotsHead}>
          <span className={s.slotsHeadText}>
            <span className={s.slotsTitle}>{t("slotsTitle")}</span>
            <span className={s.slotsMeta}>{t("slotsMeta")}</span>
          </span>
          {days.map(([day, date], i) => (
            <span key={day} className={cx(s.day, i === 0 && s.daySelected)}>
              <span className={s.dayName}>{day}</span>
              <span className={s.dayDate}>{date}</span>
            </span>
          ))}
        </div>
        <div className={s.legend}>
          <span className={s.legendItem}>
            <span className={s.dot} style={{ background: "#17b26a" }} />
            {t("legendFree")}
          </span>
          <span className={s.legendItem}>
            <span className={s.dot} style={{ background: "#08745b" }} />
            {t("legendMine")}
          </span>
          <span className={s.legendItem}>
            <span className={s.dot} style={{ background: "#9b8384" }} />
            {t("legendBusy")}
          </span>
        </div>
        <div className={s.slotList}>
          {slots.map((slot, i) => (
            <div key={i} className={cx(s.slot, slot.tone, slot.best && s.pulse)}>
              <span className={s.slotTime}>{slot.time}</span>
              <span className={s.slotLabel}>{slot.label}</span>
              {slot.best ? <span className={s.slotBest}>{t("recommended")}</span> : null}
            </div>
          ))}
        </div>
      </div>
    </ApprovalCard>
  );
}

export function ActionsIllustration() {
  const t = useTranslations("site.homepage.features.actions");
  return (
    <FeaturesStage>
      <div className={s.illus}>
        <FeaturesTabs
          label={t("tablistLabel")}
          tabs={[t("tab1"), t("tab2"), t("tab3"), t("tab4")]}
          panels={[
            <BreakDownPanel key="tasks" />,
            <EmailPanel key="email" />,
            <CrmPanel key="crm" />,
            <SlotsPanel key="slots" />,
          ]}
        />
      </div>
    </FeaturesStage>
  );
}

/* ---------------------------------------------------------------- */
/* Row 3: Smart glossary                                             */
/* ---------------------------------------------------------------- */

function GlossaryPanel() {
  const t = useMock();
  return (
    <div className={cx(s.window, s.side, s.sideOpen)}>
      <SidePanelHeader title={t("glossary")} />
      <div className={s.sideBody}>
        <div className={s.search}>
          <Img src="search.svg" size={10.5} />
          {t("searchTerms")}
        </div>
        <div className={cx(s.termCard, s.termCardActive, s.pulse)}>
          <p className={s.termName}>{t("term1")}</p>
          <p className={s.termSub}>{t("term1Sub")}</p>
          <p className={s.termBody}>{t("term1Body")}</p>
          <div className={s.termTags}>
            <span className={s.termTag}>{t("termTag")}</span>
            <span className={s.termSpace}>
              <span className={s.spaceIcon} />
              {t("termSpace")}
            </span>
          </div>
        </div>
        <div className={s.termCard}>
          <p className={s.termName}>{t("term2")}</p>
          <p className={s.termSub}>{t("term2Sub")}</p>
          <p className={s.termBody}>{t("term2Body")}</p>
          <div className={s.termTags}>
            <span className={s.termTag}>{t("termTag")}</span>
            <span className={s.termSpace}>
              <span className={s.spaceIcon} />
              {t("termSpace")}
            </span>
          </div>
        </div>
        <div className={cx(s.termCard, s.termCardFaded)}>
          <p className={s.termName}>{t("term3")}</p>
          <p className={s.termSub}>{t("term3Sub")}</p>
          <p className={s.termBody}>{t("term3Body")}</p>
        </div>
      </div>
      <span className={s.sideFade} />
    </div>
  );
}

export function GlossaryIllustration() {
  return (
    <FeaturesStage hidden>
      <div className={s.illus}>
        <NotesWindow glossary />
        <GlossaryPanel />
        <Arrow variant="glossary" />
      </div>
    </FeaturesStage>
  );
}

/* ---------------------------------------------------------------- */
/* Row 4: People & relationships                                     */
/* ---------------------------------------------------------------- */

function PersonWindow() {
  const t = useMock();
  const rel = [
    [t("worksAt"), t("aobaInc")],
    [t("project"), t("northStar")],
    [t("approver"), t("makotoTanaka")],
  ];
  const meetings = [
    [t("meeting1"), t("meeting1Date")],
    [t("meeting2"), t("meeting2Date")],
  ];
  return (
    <div className={cx(s.window, s.personWindow)}>
      <div className={cx(s.nav, s.navCompact)}>
        <WindowControls />
      </div>
      <div className={s.personMain}>
        <div className={s.personHead}>
          <Avatar who="ken-sato" size={36} className={s.avatarLg} />
          <span>
            <span className={s.personName}>{t("kenSato")}</span>
            <span className={s.personRole}>{t("personTitle")}</span>
          </span>
        </div>
        <div className={s.box}>
          <p className={s.boxHead}>{t("whatWeKnow")}</p>
          <ul className={s.knowList}>
            <li>{t("know1")}</li>
            <li>{t("know2")}</li>
            <li>{t("know3")}</li>
          </ul>
        </div>
        <div className={s.box}>
          <div className={s.boxHeadRow}>
            <p className={s.boxHead}>{t("relationships")}</p>
            <span className={s.viewGraph}>{t("viewGraph")}</span>
          </div>
          <div className={s.kvList}>
            {rel.map(([k, v]) => (
              <div key={k} className={s.kv}>
                <span className={s.kvKey}>{k}</span>
                <span className={s.kvValue}>{v}</span>
              </div>
            ))}
          </div>
        </div>
        <div className={s.box}>
          <p className={s.boxHead}>{t("meetings")}</p>
          <div className={s.kvList}>
            {meetings.map(([k, v]) => (
              <div key={k} className={s.kv}>
                <span className={s.kvValueStrong}>{k}</span>
                <span className={s.kvKey}>{v}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function RelationshipsPanel() {
  const t = useMock();
  return (
    <div className={cx(s.window, s.side)}>
      <SidePanelHeader title={t("relationships")} />
      <div className={s.sideBody}>
        <div className={s.graph}>
          <svg className={s.graphLines} width="219" height="262" viewBox="0 0 219 262" fill="none" aria-hidden="true">
            <path
              className={s.graphDashed}
              d="M160.5 114.5V146C160.5 149.5 159 151.5 155.5 153L111 171.5C107.8 172.8 106 175 106 178.5"
              stroke="#9CCDB8"
              strokeWidth="1.2"
              strokeDasharray="3 2.4"
              strokeLinecap="round"
            />
            <path
              className={s.graphSolid}
              d="M57 62.5V118C57 121.5 58.3 123.7 61.3 125.6L101.6 150.4C104.7 152.3 106 154.6 106 158.2V198.5M102.3 194.8L106 198.5L109.7 194.8"
              stroke="#08745B"
              strokeWidth="1.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="57" cy="62.5" r="3.1" fill="#08745B" />
            <circle cx="160.5" cy="114.5" r="3.1" fill="#9CCDB8" />
          </svg>
          <span className={s.edgeLabel} style={{ left: 57, top: 80 }}>
            {t("proposed")}
          </span>
          <span className={cx(s.edgeLabel, s.edgeLabelMuted)} style={{ left: 160.5, top: 126 }}>
            {t("awaitingApproval")}
          </span>
          <span className={s.node} style={{ left: 59.2, top: 22.8 }}>
            <span className={s.nodeLabel}>{t("customerContact")}</span>
            <span className={s.nodeName}>{t("kenSato")}</span>
          </span>
          <span className={s.node} style={{ left: 160.9, top: 74.8 }}>
            <span className={s.nodeLabel}>{t("approver")}</span>
            <span className={s.nodeName}>{t("makotoTanaka")}</span>
          </span>
          <span className={cx(s.node, s.nodeGoal, s.pulse)} style={{ left: 110.2, top: 199.8 }}>
            <span className={s.nodeLabel}>{t("northStar")}</span>
            <span className={s.nodeName}>{t("trialNode")}</span>
          </span>
        </div>
        <hr className={s.rule} />
        <div className={s.sourceBlock}>
          <p className={s.sourceTitle}>{t("source")}</p>
          <p className={s.sourceQuote}>{t("quote")}</p>
        </div>
      </div>
    </div>
  );
}

export function PeopleIllustration() {
  return (
    <FeaturesStage hidden>
      <div className={s.illus}>
        <PersonWindow />
        <RelationshipsPanel />
        <Arrow variant="people" />
      </div>
    </FeaturesStage>
  );
}
