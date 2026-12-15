import type { ReactNode } from "react";
import { useTranslations } from "next-intl";

import { Reveal } from "./Reveal";
import { Container, SectionHeading, cx, richTags } from "./ui";
import {
  ActionsIllustration,
  GlossaryIllustration,
  NotesIllustration,
  PeopleIllustration,
} from "./FeaturesIllustrations";
import s from "./Features.module.css";

const A = "/assets/home/features";

function FeatureRow({
  icon,
  label,
  title,
  body,
  extra,
  illustration,
  illustrationSide,
}: {
  icon: string;
  label: string;
  title: ReactNode;
  body: string;
  extra?: ReactNode;
  illustration: ReactNode;
  illustrationSide: "left" | "right";
}) {
  return (
    <div className={cx(s.row, illustrationSide === "left" && s.rowFlip)}>
      <Reveal className={s.text}>
        <div className={s.textTop}>
          <div className={s.kicker}>
            <span className={s.iconCircle}>
              <img src={`${A}/${icon}`} alt="" width={50} height={50} />
            </span>
            <p className={s.label}>{label}</p>
          </div>
          <h3 className={s.rowTitle}>{title}</h3>
          <p className={s.rowBody}>{body}</p>
        </div>
        {extra}
      </Reveal>
      <Reveal className={s.visual} delay={120}>
        {illustration}
      </Reveal>
    </div>
  );
}

export function Features() {
  const t = useTranslations("site.homepage.features");

  const checks = [t("notes.check1"), t("notes.check2"), t("notes.check3")];
  const more = [
    { icon: "more-bot.svg", title: t("more.bot"), body: t("more.botBody") },
    { icon: "more-multilingual.svg", title: t("more.multilingual"), body: t("more.multilingualBody") },
    { icon: "more-briefs.svg", title: t("more.briefs"), body: t("more.briefsBody") },
    { icon: "more-ask.svg", title: t("more.ask"), body: t("more.askBody") },
  ];

  return (
    <section id="features" className={s.section}>
      <Container className={s.inner}>
        <Reveal>
          <SectionHeading
            eyebrow={t("eyebrow")}
            title={t.rich("title", richTags)}
            subtitle={t("subtitle")}
            maxWidth={800}
          />
        </Reveal>

        <FeatureRow
          icon="row-notes.svg"
          label={t("notes.label")}
          title={t.rich("notes.title", richTags)}
          body={t("notes.body")}
          extra={
            <ul className={s.checklist}>
              {checks.map((item) => (
                <li key={item} className={s.check}>
                  <span className={s.checkDot}>
                    <img src={`${A}/check.svg`} alt="" width={14} height={14} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          }
          illustration={<NotesIllustration />}
          illustrationSide="right"
        />

        <FeatureRow
          icon="row-actions.svg"
          label={t("actions.label")}
          title={t.rich("actions.title", richTags)}
          body={t("actions.body")}
          illustration={<ActionsIllustration />}
          illustrationSide="left"
        />

        <FeatureRow
          icon="row-glossary.svg"
          label={t("glossary.label")}
          title={t.rich("glossary.title", richTags)}
          body={t("glossary.body")}
          illustration={<GlossaryIllustration />}
          illustrationSide="right"
        />

        <FeatureRow
          icon="row-people.svg"
          label={t("people.label")}
          title={t.rich("people.title", richTags)}
          body={t("people.body")}
          illustration={<PeopleIllustration />}
          illustrationSide="left"
        />

        <div className={s.more}>
          <h3 className={s.moreTitle}>{t("more.title")}</h3>
          <ul className={s.moreGrid}>
            {more.map((item, i) => (
              <Reveal as="li" key={item.title} className={s.moreCard} delay={i * 70}>
                <span className={s.moreIcon}>
                  <img src={`${A}/${item.icon}`} alt="" width={67} height={67} />
                </span>
                <span className={s.moreText}>
                  <span className={s.moreCardTitle}>{item.title}</span>
                  <span className={s.moreCardBody}>{item.body}</span>
                </span>
              </Reveal>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
