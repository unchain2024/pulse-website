import { useTranslations } from "next-intl";

import { Reveal } from "./Reveal";
import { SolutionCard } from "./SolutionCard";
import { SolutionsTabs } from "./SolutionsTabs";
import { SOLUTION_CATEGORIES, slugsOf } from "./solutionsData";
import { Container, SectionHeading } from "./ui";
import s from "./Solutions.module.css";

/** "Solutions" section: four team tabs, each with four use-case cards. */
export function Solutions() {
  const t = useTranslations("site.homepage.solutions");

  return (
    <section id="solutions" className={s.section} aria-labelledby="solutions-title">
      <Container className={s.inner}>
        <Reveal>
          <SectionHeading
            eyebrow={t("eyebrow")}
            title={<span id="solutions-title">{t("title")}</span>}
            subtitle={t("subtitle")}
            maxWidth={820}
            className={s.heading}
          />
        </Reveal>

        <Reveal className={s.tabsReveal}>
          <SolutionsTabs
            label={t("tabsLabel")}
            tabs={SOLUTION_CATEGORIES.map((c) => t(`tabs.${c}`))}
            panels={SOLUTION_CATEGORIES.map((c) => (
              <ul key={c} className={s.grid}>
                {slugsOf(c).map((slug) => (
                  <li key={slug} className={s.item}>
                    <SolutionCard slug={slug} />
                  </li>
                ))}
              </ul>
            ))}
          />
        </Reveal>
      </Container>
    </section>
  );
}
