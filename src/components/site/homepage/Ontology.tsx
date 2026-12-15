import { useTranslations } from "next-intl";

import { OntologyDiagram } from "./OntologyDiagram";
import { OntologyFaq } from "./OntologyFaq";
import { Reveal } from "./Reveal";
import { Container, SectionHeading, richTags } from "./ui";
import s from "./Ontology.module.css";

/** "Ontology" section (Figma 23538:140984). */
export function Ontology() {
  const t = useTranslations("site.homepage.ontology");

  return (
    <section id="ontology" className={s.section} aria-labelledby="ontology-title">
      <Container className={s.inner}>
        <Reveal>
          <SectionHeading
            eyebrow={t("eyebrow")}
            title={<span id="ontology-title">{t.rich("title", richTags)}</span>}
            subtitle={t.rich("subtitle", richTags)}
            maxWidth={700}
            titleClassName={s.title}
          />
        </Reveal>

        <Reveal delay={80} className={s.panelWrap}>
          <OntologyDiagram />
        </Reveal>

        <Reveal delay={120} className={s.faqWrap}>
          <OntologyFaq
            question={t("faqQuestion")}
            answers={[t("faqAnswer1"), t("faqAnswer2")]}
          />
        </Reveal>
      </Container>
    </section>
  );
}
