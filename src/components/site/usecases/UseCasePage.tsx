import { useTranslations } from "next-intl";

import { CtaBand } from "@/components/site/homepage/CtaBand";
import { SolutionCard } from "@/components/site/homepage/SolutionCard";
import { inter } from "@/components/site/homepage/font";
import hp from "@/components/site/homepage/Homepage.module.css";
import { CATEGORY_OF, slugsOf, type UseCaseSlug } from "@/components/site/homepage/solutionsData";
import { Button, Container } from "@/components/site/homepage/ui";
import { getUseCaseContent } from "@/content/use-cases";

import { ArrowLeft, ArrowRight, CheckCircle, ExternalLink, Sparkle } from "./icons";
import { UseCasePanel } from "./UseCasePanel";
import s from "./UseCasePage.module.css";

/** Use-case detail page ("solutions/<slug>"): hero, example scenario, related use cases, CTA band. */
export function UseCasePage({ slug, locale }: { slug: UseCaseSlug; locale: string }) {
  const t = useTranslations("site.useCaseDetail");
  const common = useTranslations("site.homepage.common");
  const content = getUseCaseContent(locale);
  const page = content.pages[slug];
  const category = CATEGORY_OF[slug];
  const others = slugsOf(category).filter((other) => other !== slug);
  const solutionsHref = `/${locale}#solutions`;

  return (
    <div className={`page home-v3 on hp ${inter.variable} ${hp.root}`}>
      {/* ---------- Hero ---------- */}
      <section className={s.hero} aria-labelledby="usecase-title">
        <Container className={s.heroGrid}>
          <a className={s.back} href={solutionsHref}>
            <ArrowLeft className={s.backIcon} />
            {t("allSolutions")}
          </a>

          <div className={s.heroText}>
            <p className={s.eyebrow}>{content.categories[category].name}</p>
            <h1 id="usecase-title" className={s.heroTitle}>
              {page.title}
            </h1>
            <p className={s.lead}>{page.lead}</p>
            <div className={s.heroButtons}>
              <Button href={`/${locale}/download`} arrow>
                {common("downloadPulse")}
              </Button>
              <Button href={`/${locale}/contact`} variant="secondary">
                {common("bookConsultation")}
              </Button>
            </div>
          </div>

          <figure className={s.mock} aria-label={t("mockLabel")}>
            <div className={s.window}>
              <p className={s.windowBar}>
                <Sparkle className={s.barSparkle} />
                {t("assistant")}
              </p>
              <div className={s.windowBody}>
                <p className={s.question}>{page.chat.question}</p>
                <div className={s.answer}>
                  <p className={s.answerSource}>
                    <Sparkle className={s.answerSparkle} />
                    {page.chat.source}
                  </p>
                  <p className={s.answerTitle}>{page.chat.answerTitle}</p>
                  <p className={s.answerBody}>{page.chat.answerBody}</p>
                  <p className={s.chips}>
                    {page.chat.chips.map((chip) => (
                      <span key={chip} className={s.chip}>
                        <ExternalLink className={s.chipIcon} />
                        {chip}
                      </span>
                    ))}
                  </p>
                </div>
              </div>
            </div>
            <div className={s.callout}>
              <p className={s.calloutLabel}>
                <CheckCircle className={s.calloutIcon} />
                {page.chat.calloutLabel}
              </p>
              <p className={s.calloutText}>{page.chat.callout}</p>
            </div>
          </figure>
        </Container>
      </section>

      {/* ---------- Example scenario ---------- */}
      <section className={s.scenario} aria-labelledby="usecase-scenario">
        <Container>
          <div className={s.scenarioHead}>
            <p className={s.scenarioEyebrow}>{t("exampleScenario")}</p>
            <h2 id="usecase-scenario" className={s.scenarioTitle}>
              {page.scenario.title}
            </h2>
            <p className={s.scenarioSubtitle}>{page.scenario.subtitle}</p>
          </div>

          <ol className={s.steps}>
            {page.scenario.steps.map((step, i) => (
              <li key={step.title} className={s.step}>
                <div className={s.stepText}>
                  <span className={s.stepNumber} aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className={s.stepTitle}>{step.title}</h3>
                  <p className={s.stepBody}>{step.body}</p>
                  <p className={s.outcome}>
                    <CheckCircle className={s.outcomeIcon} />
                    <span>{step.outcome}</span>
                  </p>
                </div>
                <div className={s.stepPanel}>
                  <UseCasePanel panel={step.panel} />
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* ---------- More use cases in this category ---------- */}
      <section className={s.more} aria-labelledby="usecase-more">
        <Container>
          <div className={s.moreHead}>
            <h2 id="usecase-more" className={s.moreTitle}>
              {content.categories[category].moreTitle}
            </h2>
            <a className={s.moreLink} href={solutionsHref}>
              {t("allSolutions")}
              <ArrowRight className={s.moreLinkIcon} />
            </a>
          </div>
          <ul className={s.moreGrid}>
            {others.map((other) => (
              <li key={other}>
                <SolutionCard slug={other} compact />
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <CtaBand />
    </div>
  );
}
