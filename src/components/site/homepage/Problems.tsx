import { useTranslations } from "next-intl";

import { Reveal } from "./Reveal";
import { Container, SectionHeading, richTags } from "./ui";
import s from "./Problems.module.css";

const CARDS = [1, 2, 3] as const;

/** Figma Section 23538:140647: "AI is getting smarter. Why does the work still come back to you?" */
export function Problems() {
  const t = useTranslations("site.homepage.problems");

  return (
    <section className={s.section} aria-labelledby="hp-problems-title">
      <Container className={s.inner}>
        <Reveal className={s.heading}>
          <SectionHeading title={<span id="hp-problems-title">{t.rich("title", richTags)}</span>} />
        </Reveal>
        <ul className={s.cards}>
          {CARDS.map((n, i) => (
            <Reveal as="li" key={n} delay={i * 90} className={s.card}>
              <span className={s.quote} aria-hidden="true">
                <img src="/assets/home/quote-mark.svg" alt="" width={34.594} height={34.594} />
              </span>
              <div className={s.text}>
                <h3 className={s.cardTitle}>{t.rich(`card${n}Title`, richTags)}</h3>
                <p className={s.cardBody}>{t(`card${n}Body`)}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}
