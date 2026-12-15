import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";

import { Container } from "./ui";
import s from "./Footer.module.css";

type Column = { heading: string; links: Array<{ key: string; href: string }> };

/** Site footer: logo + tagline, four link columns, copyright + social. */
export function Footer() {
  const t = useTranslations("site.homepage.footer");
  const locale = useLocale();
  const p = (path: string) => `/${locale}/${path}`;

  const columns: Column[] = [
    {
      heading: "product",
      links: [
        { key: "download", href: p("download") },
        { key: "meetingBriefs", href: `/${locale}#features` },
        { key: "recording", href: `/${locale}#features` },
        { key: "approvalActions", href: `/${locale}#features` },
        { key: "askPulse", href: `/${locale}#features` },
        { key: "integrations", href: p("integrations") },
      ],
    },
    {
      heading: "useCases",
      links: [
        { key: "sales", href: p("solutions-sales") },
        { key: "customerSuccess", href: p("solutions-customer-success") },
        { key: "recruiting", href: p("solutions-hr") },
        { key: "management", href: p("solutions-operations") },
      ],
    },
    {
      heading: "resources",
      links: [
        { key: "caseStudies", href: p("customers") },
        { key: "downloadResources", href: "#" },
        { key: "helpCenter", href: p("help") },
        { key: "news", href: "#" },
      ],
    },
    {
      heading: "company",
      links: [
        { key: "aboutUs", href: "https://www.the-unchain.com/" },
        { key: "security", href: p("security") },
        { key: "terms", href: p("terms") },
        { key: "privacy", href: p("privacy") },
      ],
    },
  ];

  return (
    <footer className={s.footer}>
      <Container>
        <div className={s.top}>
          <div className={s.brand}>
            <Link href={p("")} className={s.logo} aria-label={t("homeLabel")}>
              <img src="/assets/neuron-logo.svg" alt="" width={108} height={26} />
            </Link>
            <p className={s.tagline}>{t("tagline")}</p>
          </div>
          <nav className={s.columns} aria-label={t("navLabel")}>
            {columns.map((col) => (
              <div key={col.heading} className={s.column}>
                <h2 className={s.heading}>{t(col.heading)}</h2>
                <ul className={s.list}>
                  {col.links.map(({ key, href }) => (
                    <li key={key}>
                      {href.startsWith("/") ? (
                        <Link className={s.link} href={href}>
                          {t(key)}
                        </Link>
                      ) : (
                        <a className={s.link} href={href}>
                          {t(key)}
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
        <div className={s.bottom}>
          <p className={s.copyright}>{t("copyright")}</p>
          <div className={s.social}>
            <a className={s.socialLink} href="#" aria-label={t("x")}>
              <img src="/assets/home/footer/x.svg" alt="" width={36} height={36} />
            </a>
            <a className={s.socialLink} href="#" aria-label={t("linkedin")}>
              <img src="/assets/home/footer/linkedin.svg" alt="" width={36} height={36} />
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
