import type { ReactNode } from "react";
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

function TaskBadges({ large = false }: { large?: boolean }) {
  const t = useMock();
  const icon = large ? 14.4 : 10.487;
  return (
    <div className={cx(s.badges, large && s.badgesLarge)}>
      <span className={cx(s.badge, s.badgeIcon)}>
        <Img src="gmail.svg" size={large ? 16 : 11.798} />
      </span>
      <span className={s.badge}>
        <Img src="user-01.svg" size={icon} />
        {t("suzuki")}
      </span>
      <span className={cx(s.badge, s.badgeWarning)}>{t("needsApproval")}</span>
      <span className={s.badge}>
        <Img src="clock.svg" size={icon} />
        {t("dec18")}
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
  const lines = [
    { time: "10:31", initial: t("suzukiInitial"), name: t("suzuki"), text: t("line1") },
    { time: "10:32", initial: t("kenInitial"), name: t("kenSato"), text: t("line2") },
    { time: "10:33", initial: t("kenInitial"), name: t("kenSato"), text: t("line3"), highlight: true },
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
                  <span className={s.avatarSm}>{line.initial}</span>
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

function PanelCard({ children, className }: { children: ReactNode; className?: string }) {
  const t = useMock();
  return (
    <div className={cx(s.taskCard, className)}>
      <p className={s.taskCardTitle}>{t("meetingTitle")}</p>
      {children}
    </div>
  );
}

function BreakDownPanel() {
  const t = useMock();
  return (
    <PanelCard>
      <div className={cx(s.taskRow, s.pulse)}>
        <div className={s.taskRowText}>
          <p className={s.taskRowTitle}>{t("taskTitle")}</p>
          <TaskBadges large />
        </div>
        <span className={s.button}>{t("review")}</span>
      </div>
      <div className={s.infoGrid}>
        <div className={s.infoBox}>
          <p className={s.infoLabel}>{t("suggestedOwner")}</p>
          <p className={s.infoValue}>{t("suggestedOwnerValue")}</p>
        </div>
        <div className={s.infoBox}>
          <p className={s.infoLabel}>{t("previousTerms")}</p>
          <p className={s.infoValue}>{t("previousTermsValue")}</p>
        </div>
      </div>
      <div className={s.infoBox}>
        <p className={s.infoLabel}>{t("suggestedAttachment")}</p>
        <span className={s.fileChip}>
          <Img src="file-pdf.svg" size={[24, 28]} />
          {t("attachmentName")}
        </span>
      </div>
    </PanelCard>
  );
}

function EmailPanel() {
  const t = useMock();
  return (
    <PanelCard>
      <div className={s.email}>
        <div className={s.emailField}>
          <span className={s.emailLabel}>{t("emailTo")}</span>
          <span className={s.emailValue}>{t("emailToValue")}</span>
          <span className={cx(s.badge, s.badgeIcon, s.emailGmail)}>
            <Img src="gmail.svg" size={14} />
          </span>
        </div>
        <div className={s.emailField}>
          <span className={s.emailLabel}>{t("emailSubject")}</span>
          <span className={cx(s.emailValue, s.emailSubject)}>{t("emailSubjectValue")}</span>
        </div>
        <p className={cx(s.emailBody, s.pulse)}>{t.rich("emailBody", richTags)}</p>
        <div className={s.emailFoot}>
          <span className={cx(s.fileChip, s.fileChipSm)}>
            <Img src="file-pdf.svg" size={[18, 21]} />
            {t("attachmentName")}
          </span>
          <span className={s.footActions}>
            <span className={s.buttonSecondary}>{t("emailEdit")}</span>
            <span className={s.button}>{t("review")}</span>
          </span>
        </div>
      </div>
    </PanelCard>
  );
}

function CrmPanel() {
  const t = useMock();
  const rows = [
    { label: t("crmStage"), from: t("crmStageFrom"), to: t("crmStageTo") },
    { label: t("crmSize"), from: t("crmEmpty"), to: t("crmSizeTo") },
    { label: t("crmPeriod"), from: t("crmEmpty"), to: t("crmPeriodTo") },
    { label: t("crmApprover"), from: t("crmEmpty"), to: t("crmApproverTo") },
    { label: t("crmNext"), from: t("crmEmpty"), to: t("crmNextTo") },
  ];
  return (
    <PanelCard>
      <div className={s.crm}>
        <div className={s.crmHead}>
          <span className={s.crmRecord}>
            <img src="/assets/salesforce.webp" alt="" width={18} height={18} />
            {t("crmRecord")}
          </span>
          <span className={s.crmSource}>{t("crmSource")}</span>
        </div>
        <div className={s.crmTable}>
          <div className={cx(s.crmRow, s.crmRowHead)}>
            <span>{t("crmField")}</span>
            <span>{t("crmProposed")}</span>
          </div>
          {rows.map((row, i) => (
            <div key={row.label} className={s.crmRow}>
              <span className={s.crmLabel}>{row.label}</span>
              <span className={s.crmChange}>
                {row.from !== t("crmEmpty") ? <span className={s.crmFrom}>{row.from}</span> : null}
                {row.from !== t("crmEmpty") ? <span className={s.crmArrow}>→</span> : null}
                <span className={cx(s.crmTo, i === 0 && s.pulse)}>{row.to}</span>
              </span>
            </div>
          ))}
        </div>
        <div className={s.crmFoot}>
          <span className={cx(s.badge, s.badgeWarning, s.badgeLg)}>{t("needsApproval")}</span>
          <span className={s.button}>{t("review")}</span>
        </div>
      </div>
    </PanelCard>
  );
}

function SlotsPanel() {
  const t = useMock();
  const slots = [t("slot1"), t("slot2"), t("slot3")];
  return (
    <PanelCard>
      <div className={s.slots}>
        <div className={s.slotsHead}>
          <span className={s.slotsIcon}>
            <Img src="calendar.svg" size={16} />
          </span>
          <span>
            <span className={s.slotsTitle}>{t("slotsTitle")}</span>
            <span className={s.slotsMeta}>{t("slotsMeta")}</span>
          </span>
        </div>
        <div className={s.slotList}>
          {slots.map((slot, i) => (
            <div key={slot} className={cx(s.slot, i === 0 && s.slotSelected, i === 0 && s.pulse)}>
              <span className={s.radio} />
              <span className={s.slotText}>{slot}</span>
              {i === 0 ? <span className={s.slotBest}>{t("slotBest")}</span> : null}
            </div>
          ))}
        </div>
        <div className={s.slotsFoot}>
          <p className={s.slotsNote}>{t("slotsNote")}</p>
          <span className={s.button}>{t("slotsSend")}</span>
        </div>
      </div>
    </PanelCard>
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
    <div className={cx(s.window, s.side)}>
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
          <span className={s.avatarLg}>{t("kenInitial")}</span>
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
