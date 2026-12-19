/**
 * Blog article registry.
 * Each article's content lives in `src/lib/blog/content/<camelCase>.ts`
 * and exports a `data: ArticleData` const. Add the import + entry below
 * when publishing a new article.
 */
import type { ArticleData } from './types';

import { data as usDebtInterestVsDefenseSpending } from './content/usDebtInterestVsDefenseSpending';
import { data as whereDoesUsFederalBudgetGo } from './content/whereDoesUsFederalBudgetGo';
import { data as federalSpendingTexas } from './content/federalSpendingTexas';

import { data as howMuchUsSpendsPerSecond } from './content/howMuchUsSpendsPerSecond';
import { data as studentLoanAccountingEducationSpending } from './content/studentLoanAccountingEducationSpending';
import { data as medicareVsSocialSecuritySpending } from './content/medicareVsSocialSecuritySpending';
import { data as federalSpendingVirginia } from './content/federalSpendingVirginia';
import { data as deficitVsDebtVsInterestExplained } from './content/deficitVsDebtVsInterestExplained';
import { data as federalDeficit2026HowBig } from './content/federalDeficit2026HowBig';
import { data as fy2026FederalSpendingFinalNumbers } from './content/fy2026FederalSpendingFinalNumbers';
import { data as federalSpendingCalifornia } from './content/federalSpendingCalifornia';
import { data as whatIsMandatoryVsDiscretionarySpending } from './content/whatIsMandatoryVsDiscretionarySpending';
import { data as defenseVsEducationSpending } from './content/defenseVsEducationSpending';
import { data as veteransBenefitsSpendingBreakdown } from './content/veteransBenefitsSpendingBreakdown';
import { data as federalSpendingFlorida } from './content/federalSpendingFlorida';
import { data as howFederalBudgetProcessWorks } from './content/howFederalBudgetProcessWorks';
import { data as socialSecurityVsDefenseSpending } from './content/socialSecurityVsDefenseSpending';
import { data as snapFoodAssistanceSpendingExplained } from './content/snapFoodAssistanceSpendingExplained';
import { data as federalSpendingNewYork } from './content/federalSpendingNewYork';
import { data as whatIsDebtCeiling } from './content/whatIsDebtCeiling';
import { data as interestPaymentsVsAgencyBudgets } from './content/interestPaymentsVsAgencyBudgets';
import { data as medicareSpendingGrowthTrend } from './content/medicareSpendingGrowthTrend';
import { data as federalSpendingAlaska } from './content/federalSpendingAlaska';
import { data as whereDoFederalTaxesGo } from './content/whereDoFederalTaxesGo';
import { data as highwayInfrastructureSpendingExplained } from './content/highwayInfrastructureSpendingExplained';
import { data as howMuchIsOneTrillionDollars } from './content/howMuchIsOneTrillionDollars';
import { data as federalVsStateGovernmentSpending } from './content/federalVsStateGovernmentSpending';
import { data as socialSecurityTrustFund2026 } from './content/socialSecurityTrustFund2026';
import { data as scienceSpaceTechnologyBudget } from './content/scienceSpaceTechnologyBudget';
import { data as federalSpendingFloridaVsTexas } from './content/federalSpendingFloridaVsTexas';
import { data as federalSpendingIllinois } from './content/federalSpendingIllinois';
import { data as federalSpendingOhio } from './content/federalSpendingOhio';
import { data as federalSpendingPennsylvania } from './content/federalSpendingPennsylvania';
import { data as federalSpendingGeorgia } from './content/federalSpendingGeorgia';
import { data as federalSpendingNorthCarolina } from './content/federalSpendingNorthCarolina';
import { data as federalSpendingMichigan } from './content/federalSpendingMichigan';
import { data as federalSpendingWashington } from './content/federalSpendingWashington';
import { data as federalSpendingMassachusetts } from './content/federalSpendingMassachusetts';
import { data as federalSpendingColorado } from './content/federalSpendingColorado';
import { data as federalSpendingArizona } from './content/federalSpendingArizona';
import { data as whatIsSequestration } from './content/whatIsSequestration';
import { data as howDoesTreasuryBorrowMoney } from './content/howDoesTreasuryBorrowMoney';
import { data as continuingResolutionExplained } from './content/continuingResolutionExplained';
import { data as whatIsBaselineBudgeting } from './content/whatIsBaselineBudgeting';

export const BLOG_ARTICLES: ArticleData[] = [
  usDebtInterestVsDefenseSpending,
  whereDoesUsFederalBudgetGo,
  federalSpendingTexas,
  howMuchUsSpendsPerSecond,
  studentLoanAccountingEducationSpending,
  medicareVsSocialSecuritySpending,
  federalSpendingVirginia,
  deficitVsDebtVsInterestExplained,
  federalDeficit2026HowBig,
  fy2026FederalSpendingFinalNumbers,
  federalSpendingCalifornia,
  whatIsMandatoryVsDiscretionarySpending,
  defenseVsEducationSpending,
  veteransBenefitsSpendingBreakdown,
  federalSpendingFlorida,
  howFederalBudgetProcessWorks,
  socialSecurityVsDefenseSpending,
  snapFoodAssistanceSpendingExplained,
  federalSpendingNewYork,
  whatIsDebtCeiling,
  interestPaymentsVsAgencyBudgets,
  medicareSpendingGrowthTrend,
  federalSpendingAlaska,
  whereDoFederalTaxesGo,
  highwayInfrastructureSpendingExplained,
  howMuchIsOneTrillionDollars,
  federalVsStateGovernmentSpending,
  socialSecurityTrustFund2026,
  scienceSpaceTechnologyBudget,
  federalSpendingFloridaVsTexas,
  federalSpendingIllinois,
  federalSpendingOhio,
  federalSpendingPennsylvania,
  federalSpendingGeorgia,
  federalSpendingNorthCarolina,
  federalSpendingMichigan,
  federalSpendingWashington,
  federalSpendingMassachusetts,
  federalSpendingColorado,
  federalSpendingArizona,
  whatIsSequestration,
  howDoesTreasuryBorrowMoney,
  continuingResolutionExplained,
  whatIsBaselineBudgeting,
];

export function getArticleBySlug(slug: string): ArticleData | undefined {
  return BLOG_ARTICLES.find((a) => a.slug === slug);
}

export function getRelatedArticles(slug: string, count = 2): ArticleData[] {
  const current = getArticleBySlug(slug);
  if (!current) return [];
  const sameCategory = BLOG_ARTICLES.filter(
    (a) => a.slug !== slug && a.category === current.category
  );
  const others = BLOG_ARTICLES.filter(
    (a) => a.slug !== slug && a.category !== current.category
  );
  return [...sameCategory, ...others].slice(0, count);
}
