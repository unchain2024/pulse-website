import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { isUseCaseSlug, USE_CASE_SLUGS } from "@/components/site/homepage/solutionsData";
import { UseCasePage } from "@/components/site/usecases/UseCasePage";
import { getUseCaseContent } from "@/content/use-cases";
import { routing } from "@/i18n/routing";

type Params = { locale: string; slug: string };

// Every locale × use case is prerendered; any other slug is a 404.
export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return routing.locales.flatMap((locale) => USE_CASE_SLUGS.map((slug) => ({ locale, slug })));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isUseCaseSlug(slug)) return {};
  const page = getUseCaseContent(locale).pages[slug];
  const t = await getTranslations({ locale, namespace: "site.useCaseDetail" });
  const title = t("metaTitle", { title: page.title });
  return {
    title,
    description: page.lead,
    openGraph: { title, description: page.lead },
  };
}

export default async function Page({ params }: { params: Promise<Params> }) {
  const { locale, slug } = await params;
  if (!isUseCaseSlug(slug)) notFound();
  setRequestLocale(locale);
  return <UseCasePage slug={slug} locale={locale} />;
}
