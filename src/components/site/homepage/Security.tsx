import { useTranslations } from "next-intl";

import { Reveal } from "./Reveal";
import { Container, SectionHeading, richTags } from "./ui";
import s from "./Security.module.css";

/** Figma 23538:141525 "Security & control". */
const ITEMS = [
  { key: "item1", icon: "private" },
  { key: "item2", icon: "training" },
  { key: "item3", icon: "permissions" },
  { key: "item4", icon: "audio" },
] as const;

export function Security() {
  const t = useTranslations("site.homepage.security");
  return (
    <section id="security" className={s.section}>
      <Container className={s.inner}>
        <Reveal>
          <SectionHeading
            eyebrow={t("eyebrow")}
            title={t.rich("title", richTags)}
            subtitle={t("subtitle")}
          />
        </Reveal>
        <Reveal delay={80}>
          <ul className={s.grid}>
            {ITEMS.map(({ key, icon }) => (
              <li key={key} className={s.card}>
                <span className={s.iconWrap}>
                  <img src={`/assets/home/security/${icon}.svg`} alt="" width={64} height={64} />
                </span>
                <div className={s.text}>
                  <h3 className={s.cardTitle}>{t(`${key}Title`)}</h3>
                  <p className={s.cardBody}>{t(`${key}Body`)}</p>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}
