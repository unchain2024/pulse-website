/**
 * The 16 use cases shown in the homepage "Solutions" tabs (4 categories × 4 cards, in design order).
 * Each slug has its own detail page at `/[locale]/solutions/[slug]`; the card copy lives in
 * `site.homepage.solutions.cards.<slug>`.
 */

export const SOLUTION_CATEGORIES = ["sales", "product", "manufacturing", "leadership"] as const;
export type SolutionCategory = (typeof SOLUTION_CATEGORIES)[number];

export const USE_CASE_SLUGS = [
  "sales-follow-up",
  "sales-past-wins",
  "sales-churn-signals",
  "sales-cross-team-opportunities",
  "product-customer-feedback",
  "product-next-experiment",
  "product-spec-conflicts",
  "product-cross-team-knowledge",
  "manufacturing-defect-triage",
  "manufacturing-change-impact",
  "manufacturing-veteran-knowledge",
  "manufacturing-quality-to-customer",
  "leadership-stalled-projects",
  "leadership-win-loss",
  "leadership-decision-meetings",
  "leadership-cross-department",
] as const;

export type UseCaseSlug = (typeof USE_CASE_SLUGS)[number];

export const CATEGORY_OF: Record<UseCaseSlug, SolutionCategory> = {
  "sales-follow-up": "sales",
  "sales-past-wins": "sales",
  "sales-churn-signals": "sales",
  "sales-cross-team-opportunities": "sales",
  "product-customer-feedback": "product",
  "product-next-experiment": "product",
  "product-spec-conflicts": "product",
  "product-cross-team-knowledge": "product",
  "manufacturing-defect-triage": "manufacturing",
  "manufacturing-change-impact": "manufacturing",
  "manufacturing-veteran-knowledge": "manufacturing",
  "manufacturing-quality-to-customer": "manufacturing",
  "leadership-stalled-projects": "leadership",
  "leadership-win-loss": "leadership",
  "leadership-decision-meetings": "leadership",
  "leadership-cross-department": "leadership",
};

/** The four slugs of a category, in tab order. */
export function slugsOf(category: SolutionCategory): UseCaseSlug[] {
  return USE_CASE_SLUGS.filter((slug) => CATEGORY_OF[slug] === category);
}

export function isUseCaseSlug(value: string): value is UseCaseSlug {
  return (USE_CASE_SLUGS as readonly string[]).includes(value);
}
