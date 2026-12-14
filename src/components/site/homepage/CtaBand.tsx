import { useLocale, useTranslations } from "next-intl";

import { Reveal } from "./Reveal";
import { AvailableOn, Button, Container } from "./ui";
import s from "./CtaBand.module.css";

/** Figma 23538:141218: green call-to-action band between Solutions and Why Pulse. */
export function CtaBand() {
  const t = useTranslations("site.homepage.ctaBand");
  const common = useTranslations("site.homepage.common");
  const locale = useLocale();

  return (
    <section className={s.section} aria-labelledby="cta-band-title">
      {/* Figma 23538:141219: decorative circles, hatching and Pulse-mark halves; overflows and is clipped. */}
      <img className={s.shapes} src="/assets/home/cta-band/shapes.svg" alt="" width={1587} height={537} aria-hidden="true" />
      <Container className={s.row}>
        <Reveal className={s.text}>
          <h2 id="cta-band-title" className={s.title}>
            {t("title")}
          </h2>
          <p className={s.body}>{t("body")}</p>
        </Reveal>
        <Reveal className={s.actions} delay={80}>
          <div className={s.buttons}>
            <Button href={`/${locale}/download`} variant="inverse" arrow className={s.btnDownload}>
              {common("downloadPulse")}
            </Button>
            <Button href={`/${locale}/contact`} variant="outlineInverse" className={s.btnConsult}>
              {common("bookConsultation")}
            </Button>
          </div>
          <AvailableOn tone="onDark" className={s.available} />
        </Reveal>
      </Container>
    </section>
  );
}
