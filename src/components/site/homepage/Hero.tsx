import { useLocale, useTranslations } from "next-intl";

import { HeroAnimation } from "./HeroAnimation";
import { AvailableOn, Button, richTags } from "./ui";
import s from "./Hero.module.css";

/** Figma "Hero" (23538:140619), below the header: copy on the left, animated product window on the right. */
export function Hero() {
  const t = useTranslations("site.homepage.hero");
  const common = useTranslations("site.homepage.common");
  const locale = useLocale();

  return (
    <section className={s.hero} aria-labelledby="hp-hero-title">
      <div className={s.bg} aria-hidden="true" />
      <div className={s.inner}>
        <div className={s.content}>
          <div className={s.copy}>
            <h1 id="hp-hero-title" className={s.title}>
              {t.rich("title", richTags)}
            </h1>
            <p className={s.lead}>{t("lead")}</p>
          </div>
          <div className={s.actions}>
            <div className={s.buttons}>
              <Button href={`/${locale}/download`} variant="primary" size="lg" arrow>
                {common("downloadPulse")}
              </Button>
              <Button href={`/${locale}/contact`} variant="secondary" size="lg">
                {common("bookConsultation")}
              </Button>
            </div>
            <AvailableOn />
          </div>
        </div>
        <div className={s.visual}>
          <HeroAnimation />
        </div>
      </div>
    </section>
  );
}
