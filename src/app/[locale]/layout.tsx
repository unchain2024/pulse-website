import type { ReactNode } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { NextIntlClientProvider, hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { ImageDialog } from "@/components/site/ImageDialog";
import { SiteRuntime } from "@/components/site/SiteRuntime";
import { SiteChrome } from "@/components/site/SiteChrome";
import { SiteFooter, SiteHeader } from "@/components/site/homepage/SiteChromeParts";
import { UtmCapture } from "@/components/site/UtmCapture";
import { routing } from "@/i18n/routing";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });

  return {
    metadataBase: new URL(SITE_URL),
    title: { default: t("title"), template: "%s" },
    description: t("description"),
    applicationName: "Neuron",
    openGraph: {
      siteName: "Neuron",
      type: "website",
      title: t("title"),
      description: t("description"),
      images: [{ url: OG_IMAGE_PATH, width: 1200, height: 630, alt: "Neuron" }],
    },
    twitter: { card: "summary_large_image", images: [OG_IMAGE_PATH] },
  };
}

// Google's OAuth brand review checks that the consent-screen logo is the one
// this domain presents as its own; the Organization logo makes that explicit.
const SITE_URL = "https://www.pulse.co.jp";
const LOGO_PATH = "/assets/pulse-logo.png";
// Link-preview card from the Neuron design (1200×630).
const OG_IMAGE_PATH = "/assets/og-neuron.jpg";
const ORGANIZATION_LD = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Neuron",
  url: SITE_URL,
  logo: `${SITE_URL}${LOGO_PATH}`,
});

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: "site.shell" });

  // data-lang and the .lang wrapper are what the ported stylesheets key their
  // per-language typography off, so both have to stay.
  return (
    <html lang={locale} data-lang={locale}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: ORGANIZATION_LD }}
        />
        <a className="skip-link" href="#main-content">
          {t("skipToContent")}
        </a>
        <NextIntlClientProvider>
          <div className={`lang lang-${locale}`}>
            <SiteChrome>
              <SiteHeader />
            </SiteChrome>
            <main id="main-content" tabIndex={-1}>
              {children}
            </main>
            <SiteChrome>
              <SiteFooter />
            </SiteChrome>
          </div>
          <ImageDialog />
          <UtmCapture />
          <SiteRuntime />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
