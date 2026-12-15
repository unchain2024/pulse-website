import { Fragment } from "react";

import type { AvatarId, Panel, Tag, Tone } from "@/content/use-cases/types";

import { ExternalLink, Sparkle } from "./icons";
import s from "./UseCasePanel.module.css";

const TONE: Record<Tone, string> = { warn: s.warn, ok: s.ok, solid: s.solid, neutral: s.neutral };

function cx(...names: Array<string | false | null | undefined>) {
  return names.filter(Boolean).join(" ");
}

function Badge({ tag, className }: { tag: Tag; className?: string }) {
  return <span className={cx(s.badge, TONE[tag.tone], className)}>{tag.label}</span>;
}

function Avatar({ id, size = 24 }: { id: AvatarId; size?: number }) {
  return (
    <img
      className={s.avatar}
      src={`/assets/home/avatars/${id}.webp`}
      alt=""
      width={size}
      height={size}
      loading="lazy"
    />
  );
}

function SourceChip({ label }: { label: string }) {
  return (
    <span className={s.source}>
      <ExternalLink className={s.sourceIcon} />
      {label}
    </span>
  );
}

/**
 * The product panel beside each scenario step: a white card in a soft green frame. Plain HTML so
 * it stays crisp and translatable; `panel.type` picks the body.
 */
export function UseCasePanel({ panel }: { panel: Panel }) {
  return (
    <div className={s.frame}>
      <div className={s.card}>
        <div className={s.head}>
          <p className={s.title}>
            {panel.sparkle ? <Sparkle className={s.sparkle} /> : null}
            <span>
              {panel.title.split(" / ").map((part, i) => (
                <Fragment key={i}>
                  {i > 0 ? <span className={s.titleSep}>/</span> : null}
                  {part}
                </Fragment>
              ))}
            </span>
          </p>
          {panel.meta ? <span className={s.meta}>{panel.meta}</span> : null}
          {panel.badge ? <Badge tag={panel.badge} className={s.headBadge} /> : null}
        </div>
        <PanelBody panel={panel} />
      </div>
    </div>
  );
}

function PanelBody({ panel }: { panel: Panel }) {
  switch (panel.type) {
    case "table":
      return (
        <div className={s.tableScroll}>
          <table className={s.table}>
            <thead>
              <tr>
                {panel.columns.map((c) => (
                  <th key={c} scope="col">
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {panel.rows.map((r) => (
                <tr key={r.name}>
                  <th scope="row">
                    <span className={s.rowName}>{r.name}</span>
                    {r.sub ? <span className={s.rowSub}>{r.sub}</span> : null}
                  </th>
                  <td>{r.text}</td>
                  <td>
                    <SourceChip label={r.source} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );

    case "timeline":
      return (
        <ol className={s.timeline}>
          {panel.items.map((it, i) => (
            <li key={i} className={cx(s.tlItem, it.highlight && s.tlHighlight)}>
              <span className={s.tlDot} aria-hidden="true" />
              <span className={s.tlDate}>{it.date}</span>
              <div className={s.tlText}>
                <p className={s.tlTitle}>{it.title}</p>
                <p className={s.tlBody}>{it.body}</p>
              </div>
            </li>
          ))}
        </ol>
      );

    case "email":
      return (
        <div className={s.email}>
          <dl className={s.emailHead}>
            <dt>{panel.toLabel}</dt>
            <dd className={s.emailTo}>
              {panel.to.avatar ? <Avatar id={panel.to.avatar} size={23} /> : null}
              <span>{panel.to.name}</span>
              <span className={s.emailDot} aria-hidden="true">
                ·
              </span>
              <span>{panel.to.org}</span>
            </dd>
            <dt>{panel.subjectLabel}</dt>
            <dd className={s.emailSubject}>{panel.subject}</dd>
          </dl>
          <div className={s.emailBody}>
            <p>{panel.greeting}</p>
            <p>{panel.body}</p>
          </div>
        </div>
      );

    case "checklist":
      return (
        <ul className={s.list}>
          {panel.items.map((it, i) => (
            <li key={i} className={cx(s.row, it.primary && s.rowPrimary)}>
              <div className={s.rowMain}>
                <p className={s.rowText}>{it.text}</p>
                {it.detail || it.owner ? (
                  <p className={s.rowDetail}>
                    {it.owner ? (
                      <span className={s.owner}>
                        {it.owner.avatar ? <Avatar id={it.owner.avatar} size={18} /> : null}
                        {it.owner.name}
                      </span>
                    ) : null}
                    {it.detail ? <span>{it.detail}</span> : null}
                  </p>
                ) : null}
              </div>
              <Badge tag={it.tag} />
            </li>
          ))}
        </ul>
      );

    case "brief":
      return (
        <dl className={s.brief}>
          {panel.rows.map((r, i) => (
            <div key={i} className={cx(s.briefRow, r.tone && TONE[r.tone])}>
              <dt>{r.label}</dt>
              <dd>{r.text}</dd>
            </div>
          ))}
        </dl>
      );

    case "bars":
      return (
        <ul className={s.bars}>
          {panel.items.map((it, i) => (
            <li key={i} className={cx(s.bar, it.highlight && s.barHighlight)}>
              <div className={s.barLine}>
                <span className={s.barLabel}>{it.label}</span>
                <span className={s.barValue}>{it.value}</span>
              </div>
              <span className={s.barTrack} aria-hidden="true">
                <span className={s.barFill} style={{ width: `${it.percent}%` }} />
              </span>
              {it.detail ? <p className={s.barDetail}>{it.detail}</p> : null}
            </li>
          ))}
        </ul>
      );

    case "tree":
      return (
        <div className={s.tree}>
          <div className={s.row}>
            <div className={s.rowMain}>
              <p className={s.rowText}>{panel.root.text}</p>
              {panel.root.detail ? <p className={s.rowDetail}>{panel.root.detail}</p> : null}
            </div>
            {panel.root.tag ? <Badge tag={panel.root.tag} /> : null}
          </div>
          <ul className={s.treeChildren}>
            {panel.children.map((c, i) => (
              <li key={i} className={cx(s.row, s.treeChild, c.primary && s.rowPrimary)}>
                <div className={s.rowMain}>
                  <p className={s.rowText}>{c.text}</p>
                  {c.detail ? <p className={s.rowDetail}>{c.detail}</p> : null}
                </div>
                {c.tag ? <Badge tag={c.tag} /> : null}
              </li>
            ))}
          </ul>
        </div>
      );
  }
}
