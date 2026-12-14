import { useLocale, useTranslations } from "next-intl";

import { Reveal } from "./Reveal";
import { Container, SectionHeading, richTags } from "./ui";
import s from "./Integrations.module.css";

/**
 * Logo tiles, in Figma order (23538:141459). `w`/`h` is the logo's drawn box inside the
 * 77×77 icon slot, taken from the Figma layer sizes.
 */
const TOOLS = [
  { key: "kintone", file: "kintone", w: 64, h: 46 },
  { key: "garoon", file: "garoon", w: 60, h: 60 },
  { key: "sansan", file: "sansan", w: 34, h: 59 },
  { key: "chatwork", file: "chatwork", w: 62, h: 62 },
  { key: "lineWorks", file: "lineworks", w: 66, h: 48 },
  { key: "backlog", file: "backlog", w: 46, h: 64 },
  { key: "hubspot", file: "hubspot", w: 58, h: 60 },
  { key: "salesforce", file: "salesforce", w: 73, h: 51 },
  { key: "gmail", file: "gmail", w: 64, h: 48 },
  { key: "outlook", file: "outlook", w: 66, h: 61 },
  { key: "slack", file: "slack", w: 58, h: 58 },
  { key: "teams", file: "teams", w: 60, h: 64 },
  { key: "notion", file: "notion", w: 54, h: 56 },
  { key: "googleDrive", file: "google-drive", w: 66, h: 59 },
] as const;

/** Figma 23538:141453 "Integrations": 14 logo tiles in two rows of seven. */
export function Integrations() {
  const t = useTranslations("site.homepage.integrations");
  const locale = useLocale();

  return (
    <section id="integrations" className={s.section}>
      <Container className={s.inner}>
        <Reveal>
          <SectionHeading
            eyebrow={t("eyebrow")}
            title={t.rich("title", richTags)}
            subtitle={t("subtitle")}
            maxWidth={870}
          />
        </Reveal>
        <Reveal delay={80}>
          <ul className={s.grid} aria-label={t("listLabel")}>
            {TOOLS.map(({ key, file, w, h }) => (
              <li key={key}>
                <a className={s.tile} href={`/${locale}/integrations`}>
                  <span className={s.icon}>
                    <img src={`/assets/home/integrations/${file}.webp`} alt="" width={w} height={h} loading="lazy" />
                  </span>
                  <span className={s.name}>{t(key)}</span>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </Container>
    </section>
  );
}
