import Link from "next/link";
import type { ReactNode } from "react";
import { useLocale, useTranslations } from "next-intl";

import { Reveal } from "./Reveal";
import { Container, SectionHeading, cx, richTags } from "./ui";
import s from "./Solutions.module.css";

const A = "/assets/home/solutions";

type T = ReturnType<typeof useTranslations<"site.homepage.solutions">>;

/** "Solutions" section (Figma 23538:140998): five cards, each with a mini product-UI illustration. */
export function Solutions() {
  const t = useTranslations("site.homepage.solutions");
  const locale = useLocale();

  const cards: Array<{ key: string; href: string; mock: ReactNode }> = [
    { key: "sales", href: `/${locale}/solutions-sales`, mock: <SalesMock t={t} /> },
    { key: "product", href: `/${locale}/solutions-product`, mock: <ProductMock t={t} /> },
    { key: "manufacturing", href: `/${locale}/solutions-operations`, mock: <ManufacturingMock t={t} /> },
    { key: "leads", href: `/${locale}/solutions-operations`, mock: <LeadsMock t={t} /> },
    { key: "procurement", href: `/${locale}/solutions-operations`, mock: <ProcurementMock t={t} /> },
  ];

  return (
    <section id="solutions" className={s.section} aria-labelledby="solutions-title">
      <Container className={s.inner}>
        <Reveal>
          <SectionHeading
            eyebrow={t("eyebrow")}
            title={<span id="solutions-title">{t.rich("title", richTags)}</span>}
            subtitle={t("subtitle")}
            maxWidth={700}
            className={s.heading}
          />
        </Reveal>

        <ul className={s.grid}>
          {cards.map((c, i) => (
            <li key={c.key} className={s.item}>
              <Reveal delay={(i % 3) * 80} className={s.revealFill}>
                <Link href={c.href} className={s.card}>
                  <div className={s.preview} aria-hidden="true">
                    {c.mock}
                    <div className={s.previewFade} />
                  </div>
                  <div className={s.text}>
                    <span className={s.category}>{t(`${c.key}.category` as Parameters<T>[0])}</span>
                    <h3 className={s.cardTitle}>{t(`${c.key}.title` as Parameters<T>[0])}</h3>
                  </div>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

/* ---------- Shared mock-UI pieces ---------- */

function Icon({ name, size, className }: { name: string; size: number; className?: string }) {
  return <img className={cx(s.icon, className)} src={`${A}/${name}.svg`} alt="" width={size} height={size} />;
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

/* ---------- Card 1: Sales & Customer Success ---------- */

function SalesMock({ t }: { t: T }) {
  return (
    <div className={cx(s.mock, s.mockChat)}>
      <div className={s.chatHead}>
        <Icon name="stars-chat" size={13.608} />
        <span>{t("sales.assistant")}</span>
      </div>
      <div className={s.chatBody}>
        <div className={s.chatAsk}>
          <p>{t("sales.question")}</p>
        </div>
        <div className={s.chatAnswer}>
          <p className={s.chatSource}>{t("sales.source")}</p>
          <div className={s.chatPoints}>
            <div className={s.chatPoint}>
              <p>{t("sales.point1")}</p>
              <RefBadge>{t("sales.point1Ref")}</RefBadge>
            </div>
            <div className={s.chatPoint}>
              <p>{t("sales.point2")}</p>
              <RefBadge>{t("sales.point2Ref")}</RefBadge>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- Card 2: Product & R&D ---------- */

function ProductMock({ t }: { t: T }) {
  return (
    <div className={cx(s.mock, s.mockProduct)}>
      <div className={s.productMain}>
        <MeetingHeader title={t("product.meeting")} date={t("dec11")} people={t("product.participants")} />
        <div className={s.tabs}>
          <span className={s.tab}>
            <Icon name="recording" size={10.238} />
            {t("product.tabTranscript")}
          </span>
          <span className={cx(s.tab, s.tabActive)}>
            <Icon name="stars-tab" size={10.238} />
            {t("product.tabSummary")}
          </span>
        </div>
        <div className={s.notesWrap}>
          <div className={s.notes}>
            <div className={s.note}>
              <p className={s.noteLabel}>{t("product.agreed")}</p>
              <p className={s.noteText}>{t("product.agreedItem")}</p>
              <RefBadge small>{t("product.agreedTime")}</RefBadge>
            </div>
            <div className={s.note}>
              <p className={s.noteLabel}>{t("product.open")}</p>
              <p className={s.noteText}>{t("product.openItem")}</p>
              <RefBadge small>{t("product.openTime")}</RefBadge>
            </div>
          </div>
        </div>
      </div>
      <div className={s.actionsCol}>
        <p className={s.noteLabel}>{t("product.actions")}</p>
        <div className={s.miniAction}>
          <div className={s.miniActionTop}>
            <p className={s.miniActionTitle}>{t("product.actionTitle")}</p>
            <div className={s.miniBadges}>
              <span className={cx(s.miniBadge, s.miniBadgeSquare)}>
                <Icon name="gmail" size={8.786} />
              </span>
              <span className={s.miniBadge}>
                <Icon name="user-xs" size={7.81} />
                {t("product.owner")}
              </span>
              <span className={cx(s.miniBadge, s.miniBadgeWarn)}>{t("needsApproval")}</span>
              <span className={s.miniBadge}>
                <Icon name="clock-xs" size={7.81} />
                {t("product.due")}
              </span>
            </div>
          </div>
          <span className={s.miniReview}>{t("review")}</span>
        </div>
        <div className={s.miniActionGhost} />
      </div>
    </div>
  );
}

/* ---------- Card 3: Manufacturing & Quality ---------- */

function ManufacturingMock({ t }: { t: T }) {
  const rows = [
    { n: 1, text: t("manufacturing.item1"), ref: t("manufacturing.item1Ref") },
    { n: 2, text: t("manufacturing.item2"), ref: t("manufacturing.item2Ref") },
    { n: 3, text: t("manufacturing.item3"), ref: t("manufacturing.item3Ref") },
  ];
  return (
    <div className={cx(s.mock, s.mockList)}>
      <MeetingHeader title={t("manufacturing.meeting")} date={t("manufacturing.time")} people={t("fourParticipants")} />
      <img className={s.divider} src={`${A}/divider.svg`} alt="" width={312} height={1} />
      <div className={s.checkList}>
        <div className={s.checkHead}>
          <Icon name="stars-green" size={12} />
          <span>{t("manufacturing.heading")}</span>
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

/* ---------- Card 4: Project & Department Leads ---------- */

function LeadsMock({ t }: { t: T }) {
  const actions = [
    { title: t("leads.action1"), icon: "icon-b", owner: t("leads.action1Owner"), due: t("leads.action1Due"), hl: true },
    { title: t("leads.action2"), icon: "icon-heart", owner: t("leads.action2Owner"), due: t("leads.action2Due"), hl: false },
  ];
  return (
    <div className={cx(s.mock, s.mockLeads)}>
      <div className={s.leadsHead}>
        <MeetingHeader title={t("leads.meeting")} date={t("dec11")} people={t("fourParticipants")} />
        <span className={s.blocked}>{t("leads.blocked")}</span>
      </div>
      <div className={s.leadsList}>
        {actions.map((a) => (
          <div key={a.title} className={cx(s.leadAction, a.hl && s.leadActionHl)}>
            <div className={s.leadMain}>
              <p className={s.leadTitle}>{a.title}</p>
              <div className={s.leadBadges}>
                <span className={cx(s.leadBadge, s.leadBadgeSquare)}>
                  <Icon name={a.icon} size={10.266} />
                </span>
                <span className={s.leadBadge}>
                  <Icon name="user" size={10.487} />
                  {a.owner}
                </span>
                <span className={cx(s.leadBadge, s.leadBadgeWarn)}>{t("needsApproval")}</span>
                <span className={s.leadBadge}>
                  <Icon name="clock" size={10.487} />
                  {a.due}
                </span>
              </div>
            </div>
            <span className={s.leadReview}>{t("review")}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------- Card 5: Procurement ---------- */

function ProcurementMock({ t }: { t: T }) {
  return (
    <div className={cx(s.mock, s.mockGraph)}>
      <p className={s.meetingTitle}>{t("procurement.graphTitle")}</p>
      <div className={s.graph}>
        <img className={s.edgeUnderReview} src={`${A}/edge-under-review.svg`} alt="" width={92} height={40} />
        <img className={s.edgeAffects} src={`${A}/edge-affects.svg`} alt="" width={94.6667} height={39.1667} />
        <img className={s.edgeProject} src={`${A}/edge-project.svg`} alt="" width={92} height={1} />
        <span className={cx(s.edgeLabel, s.edgeLabelAffects)}>{t("procurement.affects")}</span>
        <span className={cx(s.edgeLabel, s.edgeLabelReview)}>{t("procurement.underReview")}</span>

        <div className={cx(s.node, s.nodeSource)}>
          <span className={s.nodeLabel}>{t("procurement.changeLabel")}</span>
          <span className={s.nodeValue}>{t("procurement.changeValue")}</span>
        </div>
        <div className={s.nodeCol}>
          <div className={cx(s.node, s.nodeGreen)}>
            <span className={s.nodeLabel}>{t("procurement.specLabel")}</span>
            <span className={s.nodeValue}>{t("procurement.specValue")}</span>
          </div>
          <div className={cx(s.node, s.nodeGreen)}>
            <span className={s.nodeLabel}>{t("procurement.projectLabel")}</span>
            <span className={s.nodeValue}>{t("procurement.projectValue")}</span>
          </div>
          <div className={s.node}>
            <span className={s.nodeLabel}>{t("procurement.contractLabel")}</span>
            <span className={s.nodeValue}>{t("procurement.contractValue")}</span>
          </div>
        </div>
      </div>
      <p className={s.graphSource}>{t("procurement.source")}</p>
    </div>
  );
}
