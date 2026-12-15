import { en } from "./en";
import { ja } from "./ja";
import type { UseCaseLocale } from "./types";

export type { Panel, UseCaseCopy, UseCaseLocale } from "./types";

/** All use-case page copy for a locale (Japanese for "ja", English otherwise). */
export function getUseCaseContent(locale: string): UseCaseLocale {
  return locale === "ja" ? ja : en;
}
