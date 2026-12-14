import { useLocale, useTranslations } from "next-intl";

import { Reveal } from "./Reveal";
import { AvailableOn, Button, Container, SectionHeading, richTags } from "./ui";
import s from "./FinalCta.module.css";

/** Figma 23538:141556: closing CTA with "Download Pulse" and "Plans for you and your team" cards. */
export function FinalCta() {
  const t = useTranslations("site.homepage.finalCta");
  const common = useTranslations("site.homepage.common");
  const locale = useLocale();

  return (
    <section className={s.section}>
      <img className={s.shapes} src="/assets/home/final-cta/shapes.svg" alt="" aria-hidden="true" width={1440} height={670} />
      <Container className={s.inner}>
        <Reveal>
          <SectionHeading title={t.rich("title", richTags)} />
        </Reveal>
        <div className={s.cards}>
          <Reveal className={s.card}>
            <div className={s.media}>
              <img
                className={s.devices}
                src="/assets/home/final-cta/devices.webp"
                alt={t("devicesAlt")}
                width={490}
                height={260}
              />
            </div>
            <div className={s.body}>
              <div className={s.text}>
                <h3 className={s.cardTitle}>{t("downloadTitle")}</h3>
                <p className={s.cardBody}>{t("downloadBody")}</p>
                <AvailableOn className={s.avail} />
              </div>
              <Button href={`/${locale}/download`} arrow full>
                {common("downloadPulse")}
              </Button>
            </div>
          </Reveal>

          <Reveal className={s.card} delay={80}>
            <div className={s.media}>
              {/* Figma export of frame 23538:141898 at 3x. Its English workspace chip is covered by the
                  translatable HTML chip below, which sits on exactly the same 218×62 box. */}
              <img className={s.devices} src="/assets/home/final-cta/people.webp" alt="" width={490} height={260} />
              <div className={s.scene} aria-hidden="true">
                <div className={s.chip}>
                  <span className={s.space}>{t("workspaceInitial")}</span>
                  <span className={s.chipText}>
                    <span className={s.chipName}>{t("workspaceName")}</span>
                    <span className={s.chipMeta}>
                      <span>{t("workspaceLabel")}</span>
                      <span className={s.dot} />
                      <span>{t("workspaceMembers")}</span>
                    </span>
                  </span>
                </div>
              </div>
            </div>
            <div className={s.body}>
              <div className={s.text}>
                <h3 className={s.cardTitle}>{t("plansTitle")}</h3>
                <p className={s.cardBody}>{t("plansBody")}</p>
              </div>
              <Button href={`/${locale}/contact`} full>
                {common("bookConsultation")}
              </Button>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
