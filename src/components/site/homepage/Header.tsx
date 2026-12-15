"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useLocale, useTranslations } from "next-intl";

import { routing } from "@/i18n/routing";
import { Button, cx } from "./ui";
import s from "./Header.module.css";

const LOCALE_PREFIX = new RegExp(`^/(${routing.locales.join("|")})(?=/|$)`);

export function Header() {
  const t = useTranslations("site.homepage.header");
  const common = useTranslations("site.homepage.common");
  const locale = useLocale();
  const pathname = usePathname() ?? `/${locale}`;
  const rest = pathname.replace(LOCALE_PREFIX, "");

  const [menuOpen, setMenuOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const langRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!langOpen) return;
    const onDown = (event: MouseEvent) => {
      if (!langRef.current?.contains(event.target as Node)) setLangOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setLangOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [langOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  // Section anchors: in-page on the homepage, back to the homepage from other pages (use cases).
  const isHome = rest === "" || rest === "/";
  const section = (id: string) => (isHome ? `#${id}` : `/${locale}#${id}`);
  const links = [
    { key: "features", href: section("features") },
    { key: "ontology", href: section("ontology") },
    { key: "whyChooseUs", href: section("why-pulse") },
    { key: "pricing", href: `/${locale}/pricing` },
    { key: "security", href: section("security") },
  ] as const;

  const languages = [
    { code: "en", label: t("english") },
    { code: "ja", label: t("japanese") },
  ] as const;

  return (
    <header className={cx(s.header, scrolled && s.scrolled, menuOpen && s.menuOpen)}>
      <div className={s.bar}>
        <div className={s.left}>
          <Link className={s.logo} href={`/${locale}`} aria-label={t("home")}>
            <img src="/assets/neuron-logo.svg" alt="" width={108} height={26} />
          </Link>
          <nav className={s.nav} aria-label={t("mainNavigation")}>
            {links.map((link) =>
              link.href.startsWith("#") ? (
                <a key={link.key} className={s.navLink} href={link.href}>
                  {t(link.key)}
                </a>
              ) : (
                <Link key={link.key} className={s.navLink} href={link.href}>
                  {t(link.key)}
                </Link>
              )
            )}
          </nav>
        </div>

        <div className={s.right}>
          <div className={s.lang} ref={langRef}>
            <button
              type="button"
              className={s.langButton}
              aria-haspopup="listbox"
              aria-expanded={langOpen}
              aria-label={t("language")}
              onClick={() => setLangOpen((open) => !open)}
            >
              <span>{t("langCode")}</span>
              <img className={s.chevron} src="/assets/home/icon-chevron-down.svg" alt="" width={16} height={16} />
            </button>
            <ul className={cx(s.langMenu, langOpen && s.langMenuOpen)} role="listbox" aria-label={t("language")}>
              {languages.map((lang) => (
                <li key={lang.code} role="option" aria-selected={lang.code === locale}>
                  <Link
                    className={cx(s.langOption, lang.code === locale && s.langOptionActive)}
                    href={`/${lang.code}${rest}`}
                    hrefLang={lang.code}
                    onClick={() => setLangOpen(false)}
                  >
                    {lang.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <Button className={s.ctaSecondary} href={`/${locale}/contact`} variant="secondary" size="sm">
            {common("bookConsultation")}
          </Button>
          <Button className={s.ctaPrimary} href={`/${locale}/download`} variant="primary" size="sm">
            {common("downloadPulse")}
          </Button>
          <button
            type="button"
            className={s.burger}
            aria-label={t("menu")}
            aria-expanded={menuOpen}
            aria-controls="hp-mobile-menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className={s.burgerLines} aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
          </button>
        </div>
      </div>

      <div id="hp-mobile-menu" className={s.mobileMenu} hidden={!menuOpen}>
        <nav aria-label={t("mainNavigation")}>
          {links.map((link) => (
            <a key={link.key} className={s.mobileLink} href={link.href} onClick={() => setMenuOpen(false)}>
              {t(link.key)}
            </a>
          ))}
        </nav>
        <div className={s.mobileCtas}>
          <Button href={`/${locale}/contact`} variant="secondary" size="lg" full>
            {common("bookConsultation")}
          </Button>
          <Button href={`/${locale}/download`} variant="primary" size="lg" full arrow>
            {common("downloadPulse")}
          </Button>
        </div>
      </div>
    </header>
  );
}
