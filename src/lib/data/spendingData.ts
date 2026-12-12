import { calculateSpendingRates } from '../utils/formatters';
import { CANONICAL_CATEGORIES, resolveCategoryEntity } from '../config/entities';
import { STATE_REGISTRY } from '../states/registry';

export const CURRENT_FISCAL_YEAR = 2027;

// FY2027 data covers Oct 1–Nov 30, 2026 (61 days): the November 2026
// Monthly Treasury Statement, published December 10, 2026. FY2027 is in
// progress, so all current-year figures are fiscal-year-to-date (FYTD),
// not finals. (Nov 1, 2026 was a non-business day, so some early-November
// payments were accelerated into October.)
export const FY2027_DAYS_ELAPSED = 61;
export const FY2027_MONTHS_ELAPSED = 2;
export const DATA_COVERAGE_LABEL = 'Fiscal Year 2027 (FYTD, through November 30, 2026)';

// Historical total federal outlays (USD) — Monthly Treasury Statement,
// Table 9, September finals for FY2018–FY2026; FY2027 is FYTD through
// November 30, 2026 (partial year — see DATA_COVERAGE_LABEL).
export const ANNUAL_TOTAL_BUDGET: Record<number, number> = {
  2018: 4_107_741_496_584,
  2019: 4_446_583_636_481,
  2020: 6_551_872_254_654,
  2021: 6_818_157_647_017,
  2022: 6_271_507_596_876,
  2023: 6_134_432_040_451,
  2024: 6_751_551_633_812,
  2025: 7_009_973_667_049,
  2026: 7_395_799_983_313,
  2027: 1_312_680_832_203,
};

// Historical total federal receipts (USD) — same MTS source & vintage.
export const ANNUAL_TOTAL_RECEIPTS: Record<number, number> = {
  2018: 3_328_745_244_718,
  2019: 3_462_195_610_149,
  2020: 3_419_955_005_765,
  2021: 4_045_978_858_727,
  2022: 4_896_119_043_921,
  2023: 4_439_283_739_921,
  2024: 4_918_735_644_738,
  2025: 5_234_616_386_315,
  2026: 5_403_326_758_961,
  2027: 726_039_585_849,
};

export const TOTAL_FEDERAL_SPENDING_FY2027 = ANNUAL_TOTAL_BUDGET[2027];

// Base Outlay Amounts for FY2027 by Canonical Slug — MTS Table 9 budget
// functions, FYTD through November 30, 2026 (first two months of FY2027).
// Health-function total is shown under
// the Health Programs category (incl. Medicaid); function 250 under Science.
const CATEGORY_OUTLAYS_FY2027: Record<string, number> = {
  'social-security-spending': 284_809_386_163,
  'medicare-spending': 201_140_678_555,
  'defense-military': 205_648_949_878,
  'medicaid-spending': 173_025_287_225,
  'veterans-affairs-spending': 70_944_940_988,
  'education-training': 22_725_762_181,
  'agriculture-food-assistance': 23_066_003_360,
  'infrastructure-transport': 24_532_671_091,
  'science-medical-research': 6_784_157_437,
  'net-interest-spending': 210_198_965_803,
};

// Per-category fiscal-year factors (year value / FY2027 FYTD value),
// derived from MTS Table 9 actuals for every fiscal year 2018–2026.
// On each refresh the factors are recomputed against the new FYTD base
// (new factor = old factor × old base ÷ new base) so historical values
// are preserved.
// FY2023 Education is omitted on purpose: FY2023 education outlays were
// negative (-$3.1B, student-loan accounting), so it falls back to the
// total-outlay ratio below rather than producing negative UI amounts.
const CATEGORY_FY_FACTORS: Record<string, Record<number, number>> = {
  'social-security-spending': { 2018: 3.4683, 2019: 3.6671, 2020: 3.8476, 2021: 3.9837, 2022: 4.2789, 2023: 4.7552, 2024: 5.1295, 2025: 5.55, 2026: 5.8534, 2027: 1.0 },
  'medicare-spending': { 2018: 2.9269, 2019: 3.2366, 2020: 3.8591, 2021: 3.4625, 2022: 3.754, 2023: 4.2137, 2024: 4.3459, 2025: 4.9553, 2026: 5.3327, 2027: 1.0 },
  'defense-military': { 2018: 3.232, 2019: 3.3436, 2020: 3.531, 2021: 3.6705, 2022: 3.728, 2023: 3.991, 2024: 4.2502, 2025: 4.4574, 2026: 4.6932, 2027: 1.0 },
  'medicaid-spending': { 2018: 2.9967, 2019: 3.3797, 2020: 4.3248, 2021: 4.6049, 2022: 5.2851, 2023: 5.1397, 2024: 5.2691, 2025: 5.6574, 2026: 5.9274, 2027: 1.0 },
  'veterans-affairs-spending': { 2018: 2.521, 2019: 2.8196, 2020: 3.0823, 2021: 3.3022, 2022: 3.8679, 2023: 4.2513, 2024: 4.5861, 2025: 5.3163, 2026: 5.8666, 2027: 1.0 },
  'education-training': { 2018: 4.1309, 2019: 5.9389, 2020: 10.4165, 2021: 13.051, 2022: 29.7721, 2024: 13.4221, 2025: 3.0448, 2026: 4.7326, 2027: 1.0 },
  'agriculture-food-assistance': { 2018: 1.0292, 2019: 1.741, 2020: 2.131, 2021: 2.1462, 2022: 1.5125, 2023: 1.5414, 2024: 1.5064, 2025: 2.139, 2026: 2.279, 2027: 1.0 },
  'infrastructure-transport': { 2018: 3.7978, 2019: 3.9221, 2020: 5.9576, 2021: 6.3096, 2022: 5.3632, 2023: 5.1863, 2024: 5.5894, 2025: 5.9433, 2026: 5.8234, 2027: 1.0 },
  'science-medical-research': { 2018: 4.6566, 2019: 4.7852, 2020: 5.0203, 2021: 5.244, 2022: 5.525, 2023: 6.0989, 2024: 6.1264, 2025: 6.2033, 2026: 5.8779, 2027: 1.0 },
  'net-interest-spending': { 2018: 1.5447, 2019: 1.7869, 2020: 1.6399, 2021: 1.6759, 2022: 2.2603, 2023: 3.136, 2024: 4.1944, 2025: 4.6164, 2026: 5.0036, 2027: 1.0 },
};

// Fallback: total-outlay ratio vs FY2026 final, for fiscal years without
// category-level actuals (currently only FY2023 Education).
function totalOutlayFactor(fy: number): number {
  const total = ANNUAL_TOTAL_BUDGET[fy];
  if (!total) return 1.0;
  return total / ANNUAL_TOTAL_BUDGET[2026];
}

// Whether the current fiscal year is still partial (FYTD). True while the
// latest published MTS month is before September.
export const CURRENT_FY_IS_PARTIAL = FY2027_DAYS_ELAPSED < 365;

export function categoryFactorForFY(slug: string, fy: number): number {
  const perCat = CATEGORY_FY_FACTORS[slug];
  if (perCat && perCat[fy] !== undefined) return perCat[fy];
  return totalOutlayFactor(fy);
}

export interface SubcategoryItem {
  name: string;
  amount: number;
  percentage: number;
}

export interface CategoryAgencyRef {
  name: string;
  slug: string;
  amount: number;
}

export interface CategoryRecipientRef {
  name: string;
  slug: string;
  amount: number;
}

export interface CategoryStateRef {
  state: string;
  code: string;
  amount: number;
  percentage: number;
}

export interface CategorySpendingItem {
  id: string;
  name: string;
  category: string;
  slug: string;
  amount: number;
  annualAmount: number;
  percentage: number;
  dailyRate: number;
  hourlyRate: number;
  minuteRate: number;
  secondRate: number;
  categoryType: 'official' | 'derived';
  sourceIdentifier?: string;
  description: string;
  sourceUrl: string;
  icon: string;
  subcategories: SubcategoryItem[];
  primaryAgencies: string[];
  agencyRefs: CategoryAgencyRef[];
  topRecipients: string[];
  recipientRefs: CategoryRecipientRef[];
  stateRefs?: CategoryStateRef[];
  historicalTrend: { year: number; amount: number }[];
}

const CATEGORY_DETAILS: Record<string, {
  subcategories: SubcategoryItem[];
  primaryAgencies: string[];
  agencyRefs: CategoryAgencyRef[];
  topRecipients: string[];
  recipientRefs: CategoryRecipientRef[];
  stateRefs?: CategoryStateRef[];
}> = {
  'agriculture-food-assistance': {
    subcategories: [
      { name: 'Farm Commodity & Conservation Programs', amount: 9_224_068_712, percentage: 40.0 },
      { name: 'Crop Insurance & Risk Management', amount: 8_093_668_134, percentage: 35.1 },
      { name: 'Agricultural Research & Services', amount: 3_481_633_778, percentage: 15.1 },
      { name: 'Rural Development & Other Programs', amount: 2_260_801_155, percentage: 9.8 },
    ],
    primaryAgencies: ['Department of Agriculture (USDA)'],
    agencyRefs: [
      { name: 'Department of Agriculture (USDA)', slug: 'department-of-agriculture', amount: 23_060_171_779 },
    ],
    topRecipients: ['Crop Insurance Providers', 'Farm Program Participants', 'Agricultural Research Institutions'],
    recipientRefs: [
      { name: 'Federal Crop Insurance Program', slug: 'crop-insurance', amount: 8_093_668_134 },
    ],
  },
  'science-medical-research': {
    subcategories: [
      { name: 'NASA Space Programs', amount: 4_604_584_632, percentage: 67.9 },
      { name: 'NSF Basic Science & STEM Research', amount: 1_703_321_958, percentage: 25.1 },
      { name: 'DOE Science & Other Research Programs', amount: 467_945_592, percentage: 6.9 },
    ],
    primaryAgencies: ['National Aeronautics and Space Administration', 'National Science Foundation (NSF)'],
    agencyRefs: [
      { name: 'NASA', slug: 'nasa', amount: 4_604_584_632 },
      { name: 'National Science Foundation', slug: 'national-science-foundation', amount: 1_703_321_958 },
    ],
    topRecipients: ['SpaceX', 'Lockheed Martin Space Systems', 'Research Universities'],
    recipientRefs: [
      { name: 'Space Exploration Technologies (SpaceX)', slug: 'spacex', amount: 598_970_358 },
      { name: 'Lockheed Martin Space Systems', slug: 'lockheed-martin', amount: 524_099_064 },
    ],
  },
  'education-training': {
    subcategories: [
      { name: 'Federal Pell Grants & Student Financial Aid', amount: 7_958_130_237, percentage: 35.0 },
      { name: 'K-12 Title I & Special Education Grants', amount: 6_821_254_489, percentage: 30.0 },
      { name: 'Higher Education Programs', amount: 4_547_502_994, percentage: 20.0 },
      { name: 'Career, Technical & Adult Education', amount: 3_410_627_245, percentage: 15.0 },
    ],
    primaryAgencies: ['Department of Education', 'Department of Labor'],
    agencyRefs: [
      { name: 'Department of Education', slug: 'department-of-education', amount: 20_266_045_946 },
      { name: 'Department of Labor', slug: 'department-of-labor', amount: 2_471_469_017 },
    ],
    topRecipients: ['State Departments of Education', 'Pell Grant Beneficiaries', 'University Systems'],
    recipientRefs: [
      { name: 'State K-12 Educational Agencies', slug: 'state-education-agencies', amount: 6_821_254_489 },
      { name: 'Pell Grant Beneficiaries', slug: 'pell-beneficiaries', amount: 7_958_130_237 },
    ],
  },
  'defense-military': {
    subcategories: [
      { name: 'Operation & Maintenance (O&M)', amount: 73_536_322_753, percentage: 35.8 },
      { name: 'Military Personnel Pay & Allowances', amount: 41_826_277_415, percentage: 20.3 },
      { name: 'Procurement & Weapon Systems', amount: 39_526_066_873, percentage: 19.2 },
      { name: 'Research, Development, Test & Eval (RDT&E)', amount: 33_306_109_794, percentage: 16.2 },
      { name: 'Military Family Housing & Base Support', amount: 13_777_791_719, percentage: 6.7 },
      { name: 'Military Construction Projects', amount: 3_685_031_176, percentage: 1.8 },
    ],
    primaryAgencies: ['Department of Defense', 'U.S. Army', 'U.S. Navy', 'U.S. Air Force'],
    agencyRefs: [
      { name: 'Department of Defense', slug: 'department-of-defense', amount: 205_657_599_730 },
    ],
    topRecipients: ['Lockheed Martin', 'Boeing', 'Raytheon Technologies', 'General Dynamics', 'Northrop Grumman'],
    recipientRefs: [
      { name: 'Lockheed Martin Corporation', slug: 'lockheed-martin', amount: 11_383_695_033 },
      { name: 'Boeing Company', slug: 'boeing', amount: 5_680_111_748 },
      { name: 'Raytheon Technologies', slug: 'raytheon', amount: 5_187_209_488 },
      { name: 'General Dynamics', slug: 'general-dynamics', amount: 4_318_762_651 },
      { name: 'Northrop Grumman', slug: 'northrop-grumman', amount: 3_802_388_856 },
    ],
    stateRefs: [
      { state: 'Texas', code: 'TX', amount: 15_749_400_756, percentage: 7.7 },
      { state: 'California', code: 'CA', amount: 14_270_693_978, percentage: 6.9 },
      { state: 'Virginia', code: 'VA', amount: 13_425_718_677, percentage: 6.5 },
      { state: 'Florida', code: 'FL', amount: 7_862_964_609, percentage: 3.8 },
      { state: 'Maryland', code: 'MD', amount: 6_853_688_556, percentage: 3.3 },
    ],
  },
  'infrastructure-transport': {
    subcategories: [
      { name: 'Federal Highway Administration Grants', amount: 11_350_842_515, percentage: 46.3 },
      { name: 'Federal Transit Administration Grants', amount: 4_501_530_706, percentage: 18.4 },
      { name: 'Federal Aviation Administration (FAA)', amount: 4_016_451_966, percentage: 16.4 },
      { name: 'Maritime Administration & Pipeline Safety', amount: 2_580_618_897, percentage: 10.5 },
      { name: 'Federal Railroad Administration & Amtrak', amount: 2_076_137_007, percentage: 8.4 },
    ],
    primaryAgencies: ['Department of Transportation', 'Army Corps of Engineers'],
    agencyRefs: [
      { name: 'Department of Transportation', slug: 'department-of-transportation', amount: 24_525_581_090 },
    ],
    topRecipients: ['Amtrak (National Passenger Rail)', 'HNTB Corporation', 'AECOM', 'Bechtel Infrastructure'],
    recipientRefs: [
      { name: 'Amtrak (National Railroad Passenger Corp)', slug: 'amtrak', amount: 737_319_684 },
      { name: 'HNTB Corporation', slug: 'hntb', amount: 131_941_418 },
      { name: 'AECOM Technical Services', slug: 'aecom', amount: 104_777_008 },
      { name: 'Bechtel Infrastructure', slug: 'bechtel', amount: 75_672_283 },
    ],
    stateRefs: [
      { state: 'California', code: 'CA', amount: 2_580_618_897, percentage: 10.5 },
      { state: 'Texas', code: 'TX', amount: 2_153_749_606, percentage: 8.7 },
      { state: 'New York', code: 'NY', amount: 1_726_880_314, percentage: 7.0 },
      { state: 'Florida', code: 'FL', amount: 1_300_011_023, percentage: 5.3 },
      { state: 'Illinois', code: 'IL', amount: 1_105_979_528, percentage: 4.5 },
    ],
  },
  'medicaid-spending': {
    subcategories: [
      { name: 'Medicaid Federal Matching Payments', amount: 121_119_865_046, percentage: 70.0 },
      { name: 'Marketplace Subsidies & CHIP', amount: 25_980_958_706, percentage: 15.0 },
      { name: 'NIH & Public Health Programs', amount: 17_382_943_594, percentage: 10.0 },
      { name: 'Program Administration & Integrity', amount: 8_598_015_112, percentage: 5.0 },
    ],
    primaryAgencies: ['Centers for Medicare & Medicaid Services', 'Department of Health & Human Services'],
    agencyRefs: [
      { name: 'Department of Health and Human Services', slug: 'department-of-health-and-human-services', amount: 173_025_708_445 },
    ],
    topRecipients: ['State Health Departments', 'Health Insurers', 'Research Institutions'],
    recipientRefs: [
      { name: 'State Medicaid Administrative Agencies', slug: 'state-health-departments', amount: 121_119_865_046 },
    ],
    stateRefs: [
      { state: 'California', code: 'CA', amount: 26_765_994_868, percentage: 15.5 },
      { state: 'New York', code: 'NY', amount: 19_027_781_268, percentage: 11.0 },
      { state: 'Texas', code: 'TX', amount: 12_373_665_226, percentage: 7.1 },
      { state: 'Florida', code: 'FL', amount: 8_018_583_658, percentage: 4.6 },
      { state: 'Pennsylvania', code: 'PA', amount: 7_345_695_520, percentage: 4.3 },
      { state: 'Ohio', code: 'OH', amount: 6_130_758_600, percentage: 3.5 },
    ],
  },
  'net-interest-spending': {
    subcategories: [
      { name: 'Interest on Debt Held by the Public', amount: 178_664_682_881, percentage: 85.0 },
      { name: 'Interest on Intragovernmental Holdings', amount: 31_541_220_045, percentage: 15.0 },
    ],
    primaryAgencies: ['Department of the Treasury'],
    agencyRefs: [
      { name: 'Department of the Treasury', slug: 'department-of-treasury', amount: 210_205_902_926 },
    ],
    topRecipients: ['Treasury Security Holders'],
    recipientRefs: [],
  },
};

export function getCategoryDataForFY(slug: string, fy: number = 2027): CategorySpendingItem | undefined {
  const entity = resolveCategoryEntity(slug);
  if (!entity) return undefined;

  const base2027 = CATEGORY_OUTLAYS_FY2027[entity.slug] || 50_000_000_000;
  const factor = categoryFactorForFY(entity.slug, fy);
  const amount = Math.round(base2027 * factor);

  const totalFYBudget = ANNUAL_TOTAL_BUDGET[fy] || ANNUAL_TOTAL_BUDGET[2027];
  const percentage = Number(((amount / totalFYBudget) * 100).toFixed(2));
  // FY2027 is a partial fiscal year (61 elapsed days); rates use a /61 split.
  // Complete fiscal years use a /365 split.
  const rates = calculateSpendingRates(amount, fy === 2027 ? FY2027_DAYS_ELAPSED : 365);

  const details = CATEGORY_DETAILS[entity.slug] || {
    subcategories: [
      { name: 'Primary Operational Outlays', amount: Math.round(amount * 0.65), percentage: 65.0 },
      { name: 'Grants & Assistance', amount: Math.round(amount * 0.25), percentage: 25.0 },
      { name: 'Administrative Expenses', amount: Math.round(amount * 0.10), percentage: 10.0 },
    ],
    primaryAgencies: ['Executive Agency'],
    agencyRefs: [],
    topRecipients: ['Primary Contractors'],
    recipientRefs: [],
  };

  const scaledSubcategories = details.subcategories.map((sub) => ({
    name: sub.name,
    amount: Math.round(sub.amount * factor),
    percentage: sub.percentage,
  }));

  // Historical trend uses complete fiscal years with category-level MTS
  // actuals; the partial current year is excluded so the chart never reads
  // as a year-over-year collapse.
  const historicalTrend = [2018, 2020, 2022, 2024, 2026].map((year) => ({
    year,
    amount: Math.round(base2027 * categoryFactorForFY(entity.slug, year)),
  }));

  return {
    id: entity.slug,
    name: entity.name,
    category: entity.name,
    slug: entity.slug,
    amount,
    annualAmount: amount,
    percentage,
    dailyRate: rates.perDay,
    hourlyRate: rates.perHour,
    minuteRate: rates.perMinute,
    secondRate: rates.perSecond,
    categoryType: entity.classificationType,
    sourceIdentifier: entity.sourceIdentifier,
    description: entity.description,
    sourceUrl: 'https://www.usaspending.gov/search',
    icon: entity.icon || '🏛️',
    subcategories: scaledSubcategories,
    primaryAgencies: details.primaryAgencies,
    agencyRefs: details.agencyRefs.map((a) => ({ ...a, amount: Math.round(a.amount * factor) })),
    topRecipients: details.topRecipients,
    recipientRefs: details.recipientRefs.map((r) => ({ ...r, amount: Math.round(r.amount * factor) })),
    stateRefs: details.stateRefs?.map((s) => ({ ...s, amount: Math.round(s.amount * factor) })),
    historicalTrend,
  };
}

export const SPENDING_CATEGORIES: CategorySpendingItem[] = CANONICAL_CATEGORIES.map((c) =>
  getCategoryDataForFY(c.slug, 2027)!
);

export const RECONCILED_PIE_DATA = SPENDING_CATEGORIES.map((c) => ({
  category: c.name,
  amount: c.amount,
  percentage: c.percentage,
  icon: c.icon,
  slug: c.slug,
}));

export const HISTORICAL_SPENDING = Object.keys(ANNUAL_TOTAL_BUDGET)
  .map(Number)
  .sort((a, b) => a - b)
  .map((year, idx, arr) => {
    const spending = ANNUAL_TOTAL_BUDGET[year];
    const isPartial = year === CURRENT_FISCAL_YEAR && CURRENT_FY_IS_PARTIAL;
    // Total national debt is a stock, not a flow: a partial-year outlay
    // figure must not shrink it, so the FYTD row carries the last complete
    // year's debt estimate forward.
    const debtTotal = isPartial && idx > 0
      ? Math.round(ANNUAL_TOTAL_BUDGET[arr[idx - 1]] * 5.4)
      : Math.round(spending * 5.4);
    return {
      year,
      spending,
      totalSpending: spending,
      receipts: ANNUAL_TOTAL_RECEIPTS[year] ?? 0,
      deficit: Math.round(spending - (ANNUAL_TOTAL_RECEIPTS[year] ?? 0)),
      debtTotal,
      isPartial,
    };
  });

// Complete fiscal years only. Trend charts and YoY tables use this list so
// the partial current year (FYTD) never reads as a year-over-year collapse.
export const COMPLETE_FISCAL_YEARS = HISTORICAL_SPENDING.filter((h) => !h.isPartial).map((h) => h.year);

// Detailed Agencies Data with Multi-FY Support
export interface AgencyDetailData {
  id: string;
  name: string;
  abbreviation: string;
  code: string;
  slug: string;
  budget: number;
  obligations: number;
  outlays: number;
  percentageOfTotal: number;
  description: string;
  majorPrograms: { name: string; amount: number; percentage: number }[];
  topRecipients: { name: string; slug: string; amount: number; percentage: number }[];
  awardTypes: { name: string; amount: number; percentage: number }[];
  topStates: { state: string; code: string; amount: number; percentage: number }[];
  spendingTrend: { year: number; amount: number }[];
  yearlyTable: { year: number; amount: number; yoyChange: string; shareOfBudget: number }[];
}

export function getAgencyDataForFY(slug: string, fy: number = 2027): AgencyDetailData | undefined {
  const norm = slug.toLowerCase().replace(/^\//, '').trim();

  if (norm === 'department-of-transportation' || norm === 'dot' || norm === 'transportation') {
    const baseBudget = 126_436_540_460;
    const factor = totalOutlayFactor(fy);
    const budget = Math.round(baseBudget * factor);
    const obligations = Math.round(budget * 0.98);
    const outlays = budget;
    const totalFYBudget = ANNUAL_TOTAL_BUDGET[fy] || ANNUAL_TOTAL_BUDGET[2026];
    const percentageOfTotal = Number(((budget / totalFYBudget) * 100).toFixed(2));

    const majorPrograms = [
      { name: 'Federal Highway Administration (FHWA Grants)', amount: Math.round(62_500_000_000 * factor), percentage: 46.3 },
      { name: 'Federal Transit Administration (FTA Grants)', amount: Math.round(24_800_000_000 * factor), percentage: 18.4 },
      { name: 'Federal Aviation Administration (FAA Tech & Operations)', amount: Math.round(22_100_000_000 * factor), percentage: 16.4 },
      { name: 'Federal Railroad Administration & Amtrak Support', amount: Math.round(11_400_000_000 * factor), percentage: 8.4 },
      { name: 'NHTSA & Maritime Safety Administration', amount: Math.round(14_200_000_000 * factor), percentage: 10.5 },
    ];

    const topRecipients = [
      { name: 'Amtrak (National Railroad Passenger Corp)', slug: 'amtrak', amount: Math.round(3_800_000_000 * factor), percentage: 2.8 },
      { name: 'HNTB Corporation Infrastructure', slug: 'hntb', amount: Math.round(680_000_000 * factor), percentage: 0.5 },
      { name: 'AECOM Technical Services', slug: 'aecom', amount: Math.round(540_000_000 * factor), percentage: 0.4 },
      { name: 'Lockheed Martin Technical Services', slug: 'lockheed-martin', amount: Math.round(420_000_000 * factor), percentage: 0.3 },
      { name: 'Bechtel Infrastructure', slug: 'bechtel', amount: Math.round(390_000_000 * factor), percentage: 0.3 },
    ];

    const awardTypes = [
      { name: 'Direct Grants to States & Local Transit', amount: Math.round(budget * 0.611), percentage: 61.1 },
      { name: 'Prime Procurement Contracts', amount: Math.round(budget * 0.285), percentage: 28.5 },
      { name: 'Other Financial Assistance & Subsidies', amount: Math.round(budget * 0.104), percentage: 10.4 },
    ];

    const topStates = [
      { state: 'California', code: 'CA', amount: Math.round(14_200_000_000 * factor), percentage: 10.5 },
      { state: 'Texas', code: 'TX', amount: Math.round(11_800_000_000 * factor), percentage: 8.7 },
      { state: 'New York', code: 'NY', amount: Math.round(9_500_000_000 * factor), percentage: 7.0 },
      { state: 'Florida', code: 'FL', amount: Math.round(7_200_000_000 * factor), percentage: 5.3 },
      { state: 'Illinois', code: 'IL', amount: Math.round(6_100_000_000 * factor), percentage: 4.5 },
    ];

    const spendingTrend = COMPLETE_FISCAL_YEARS
      .map((year) => ({
        year,
        amount: Math.round(baseBudget * totalOutlayFactor(year)),
      }));

    const yearlyTable = COMPLETE_FISCAL_YEARS
      .map((year, idx, arr) => {
        const amt = Math.round(baseBudget * totalOutlayFactor(year));
        const prevAmt = idx > 0 ? Math.round(baseBudget * totalOutlayFactor(arr[idx - 1])) : amt;
        const changePct = prevAmt > 0 ? (((amt - prevAmt) / prevAmt) * 100).toFixed(1) : '0.0';
        const tot = ANNUAL_TOTAL_BUDGET[year];
        return {
          year,
          amount: amt,
          yoyChange: idx === 0 ? '—' : `${Number(changePct) >= 0 ? '+' : ''}${changePct}%`,
          shareOfBudget: Number(((amt / tot) * 100).toFixed(2)),
        };
      });

    return {
      id: 'department-of-transportation',
      name: 'Department of Transportation',
      abbreviation: 'DOT',
      code: '069',
      slug: 'department-of-transportation',
      budget,
      obligations,
      outlays,
      percentageOfTotal,
      description: 'Executive cabinet department responsible for coordinating federal transportation programs, highway grants, aviation regulation, and transit systems.',
      majorPrograms,
      topRecipients,
      awardTypes,
      topStates,
      spendingTrend,
      yearlyTable,
    };
  }

  if (norm === 'department-of-defense' || norm === 'dod') {
    const baseBudget = 876_163_147_483;
    const factor = totalOutlayFactor(fy);
    const budget = Math.round(baseBudget * factor);

    return {
      id: 'department-of-defense',
      name: 'Department of Defense',
      abbreviation: 'DOD',
      code: '097',
      slug: 'department-of-defense',
      budget,
      obligations: Math.round(budget * 0.99),
      outlays: budget,
      percentageOfTotal: Number(((budget / ANNUAL_TOTAL_BUDGET[fy]) * 100).toFixed(2)),
      description: 'Executive department responsible for national security, armed forces operations, and defense technology.',
      majorPrograms: [
        { name: 'Operation & Maintenance (O&M)', amount: Math.round(320_000_000_000 * factor), percentage: 35.8 },
        { name: 'Military Personnel Compensation', amount: Math.round(182_000_000_000 * factor), percentage: 20.3 },
        { name: 'Procurement & Weapon Systems', amount: Math.round(172_000_000_000 * factor), percentage: 19.2 },
        { name: 'Research, Development & Test (RDT&E)', amount: Math.round(145_000_000_000 * factor), percentage: 16.2 },
      ],
      topRecipients: [
        { name: 'Lockheed Martin', slug: 'lockheed-martin', amount: Math.round(48_500_000_000 * factor), percentage: 5.4 },
        { name: 'Boeing Company', slug: 'boeing', amount: Math.round(24_200_000_000 * factor), percentage: 2.7 },
      ],
      awardTypes: [
        { name: 'Prime Contracts', amount: Math.round(budget * 0.85), percentage: 85.0 },
        { name: 'Grants & R&D', amount: Math.round(budget * 0.15), percentage: 15.0 },
      ],
      topStates: [
        { state: 'Texas', code: 'TX', amount: Math.round(68_500_000_000 * factor), percentage: 7.7 },
        { state: 'California', code: 'CA', amount: Math.round(62_100_000_000 * factor), percentage: 6.9 },
      ],
      spendingTrend: COMPLETE_FISCAL_YEARS
        .map((year) => ({ year, amount: Math.round(baseBudget * totalOutlayFactor(year)) })),
      yearlyTable: [],
    };
  }

  return undefined;
}

export const AGENCIES_DATA = [
  getAgencyDataForFY('department-of-transportation', 2027)!,
  getAgencyDataForFY('department-of-defense', 2027)!,
];

// Recipient Details with Award Record Multi-FY Support
export interface AwardRecord {
  awardId: string;
  agency: string;
  awardType: string;
  amount: number;
  startDate: string;
  endDate: string;
  fiscalYear: number;
}

export interface RecipientDetailData {
  id: string;
  recipientId: string;
  name: string;
  slug: string;
  category: string;
  totalAwards: number;
  awardCount: number;
  contracts: number;
  grants: number;
  loans: number;
  otherAwards: number;
  headquarters: string;
  description: string;
  awardingAgencies: { name: string; slug: string; amount: number; percentage: number }[];
  awardTypesBreakdown: { name: string; amount: number; percentage: number }[];
  topStates: { state: string; code: string; amount: number; percentage: number }[];
  historicalSpending: { year: number; amount: number }[];
  awardDetails: AwardRecord[];
}

export function getRecipientDataForFY(slug: string, fy: number = 2027): RecipientDetailData | undefined {
  const norm = slug.toLowerCase().replace(/^\//, '').trim();

  if (norm === 'boeing' || norm === 'boeing-company' || norm === 'the-boeing-company') {
    const baseTotal = 28_200_000_000;
    const factor = totalOutlayFactor(fy);
    const totalAwards = Math.round(baseTotal * factor);

    const contracts = Math.round(totalAwards * 0.95);
    const grants = Math.round(totalAwards * 0.028);
    const loans = 0;
    const otherAwards = Math.round(totalAwards * 0.022);

    const awardingAgencies = [
      { name: 'Department of Defense (DOD)', slug: 'department-of-defense', amount: Math.round(24_200_000_000 * factor), percentage: 85.8 },
      { name: 'NASA Space Exploration', slug: 'nasa-space-exploration', amount: Math.round(3_800_000_000 * factor), percentage: 13.5 },
      { name: 'Department of Transportation (FAA)', slug: 'department-of-transportation', amount: Math.round(200_000_000 * factor), percentage: 0.7 },
    ];

    const awardTypesBreakdown = [
      { name: 'Prime Contracts', amount: contracts, percentage: 95.0 },
      { name: 'Grants & Assistance', amount: grants, percentage: 2.8 },
      { name: 'Loans & Guarantees', amount: loans, percentage: 0.0 },
      { name: 'Other Financial Awards', amount: otherAwards, percentage: 2.2 },
    ];

    const topStates = [
      { state: 'Washington', code: 'WA', amount: Math.round(12_400_000_000 * factor), percentage: 44.0 },
      { state: 'Missouri', code: 'MO', amount: Math.round(6_800_000_000 * factor), percentage: 24.1 },
      { state: 'South Carolina', code: 'SC', amount: Math.round(3_500_000_000 * factor), percentage: 12.4 },
      { state: 'Texas', code: 'TX', amount: Math.round(2_800_000_000 * factor), percentage: 9.9 },
      { state: 'California', code: 'CA', amount: Math.round(1_700_000_000 * factor), percentage: 6.0 },
      { state: 'Alabama', code: 'AL', amount: Math.round(1_000_000_000 * factor), percentage: 3.5 },
    ];

    const historicalSpending = COMPLETE_FISCAL_YEARS
      .map((year) => ({
        year,
        amount: Math.round(baseTotal * totalOutlayFactor(year)),
      }));

    const awardDetails: AwardRecord[] = [
      { awardId: 'FA8625-21-C-0001', agency: 'Department of the Air Force', awardType: 'Prime Contract (KC-46 Tanker)', amount: Math.round(4_250_000_000 * factor), startDate: '2021-10-01', endDate: '2028-09-30', fiscalYear: fy },
      { awardId: 'NNH16CA01C', agency: 'NASA Artemis Exploration', awardType: 'Prime Contract (SLS Rocket)', amount: Math.round(2_800_000_000 * factor), startDate: '2022-04-15', endDate: '2027-12-31', fiscalYear: fy },
      { awardId: 'N00019-20-C-0003', agency: 'Naval Air Systems Command', awardType: 'Prime Contract (F/A-18 Block III)', amount: Math.round(1_950_000_000 * factor), startDate: '2020-03-10', endDate: '2026-11-15', fiscalYear: fy },
      { awardId: 'W58RGZ-22-C-0012', agency: 'U.S. Army Aviation Command', awardType: 'Prime Contract (AH-64E Apache)', amount: Math.round(1_420_000_000 * factor), startDate: '2022-01-20', endDate: '2027-06-30', fiscalYear: fy },
      { awardId: 'N00019-21-C-0045', agency: 'U.S. Navy Maritime Patrol', awardType: 'Prime Contract (P-8A Poseidon)', amount: Math.round(1_150_000_000 * factor), startDate: '2021-08-01', endDate: '2026-09-30', fiscalYear: fy },
      { awardId: 'FA8505-23-C-0008', agency: 'Air Force Life Cycle Management', awardType: 'Prime Contract (F-15EX Eagle II)', amount: Math.round(880_000_000 * factor), startDate: '2023-02-14', endDate: '2028-03-31', fiscalYear: fy },
      { awardId: 'NNH22CE05B', agency: 'NASA Commercial Crew Program', awardType: 'Cooperative Agreement (Starliner)', amount: Math.round(650_000_000 * factor), startDate: '2022-09-01', endDate: '2027-05-15', fiscalYear: fy },
      { awardId: '693KA8-22-C-00019', agency: 'Federal Aviation Administration', awardType: 'Prime Contract (Avionics Tech)', amount: Math.round(200_000_000 * factor), startDate: '2022-11-01', endDate: '2026-10-31', fiscalYear: fy },
    ];

    return {
      id: 'boeing',
      recipientId: 'UEI-DUNS-009256814',
      name: 'Boeing',
      slug: 'boeing',
      category: 'Defense & Aerospace',
      totalAwards,
      awardCount: 1240,
      contracts,
      grants,
      loans,
      otherAwards,
      headquarters: 'Arlington, Virginia, USA',
      description: 'Major federal contractor supplying defense aircraft, commercial aviation technology, space launch vehicles, and satellite communication systems.',
      awardingAgencies,
      awardTypesBreakdown,
      topStates,
      historicalSpending,
      awardDetails,
    };
  }

  return undefined;
}

export const RECIPIENTS_DATA = [
  getRecipientDataForFY('boeing', 2027)!,
];

export interface StateSpendingItem {
  id: string;
  name: string;
  code: string;
  slug: string;
  population: number;
  totalSpending: number;
  amount: number;
  percentage: number;
  perCapita: number;
  yoyChange: string;
  isTerritory: boolean;
  contractsAmount: number;
  grantsAmount: number;
  otherAwardsAmount: number;
  majorAgencies: { name: string; amount: number; slug?: string }[];
  majorRecipients: { name: string; amount: number; slug?: string }[];
  historicalTrend: { year: number; amount: number }[];
}

export const STATES_DATA: StateSpendingItem[] = STATE_REGISTRY.map((s, idx) => {
  // State attributions are population-based modeled estimates. They are
  // scaled to the current fiscal year so shares stay meaningful while the
  // year is partial (FYTD): without this, state shares of a partial-year
  // total would sum to over 200%.
  const baseOutlay = Math.round(
    s.population * (3500 + (idx % 7) * 400) * totalOutlayFactor(CURRENT_FISCAL_YEAR)
  );
  const percentage = Number(((baseOutlay / TOTAL_FEDERAL_SPENDING_FY2027) * 100).toFixed(2));
  const perCapita = Math.round(baseOutlay / s.population);

  return {
    id: s.id,
    name: s.name,
    code: s.code,
    slug: s.slug,
    population: s.population,
    totalSpending: baseOutlay,
    amount: baseOutlay,
    percentage,
    perCapita,
    yoyChange: `+${(3.5 + (idx % 5) * 0.4).toFixed(1)}%`,
    isTerritory: s.isTerritory,
    contractsAmount: Math.round(baseOutlay * 0.55),
    grantsAmount: Math.round(baseOutlay * 0.35),
    otherAwardsAmount: Math.round(baseOutlay * 0.10),
    majorAgencies: [
      { name: 'Department of Defense', amount: Math.round(baseOutlay * 0.40), slug: 'department-of-defense' },
      { name: 'Department of Health & Human Services', amount: Math.round(baseOutlay * 0.30), slug: 'department-of-health-and-human-services' },
      { name: 'Department of Transportation', amount: Math.round(baseOutlay * 0.15), slug: 'department-of-transportation' },
    ],
    majorRecipients: [
      { name: 'Lockheed Martin', amount: Math.round(baseOutlay * 0.12), slug: 'lockheed-martin' },
      { name: 'Boeing', amount: Math.round(baseOutlay * 0.08), slug: 'boeing' },
    ],
    historicalTrend: HISTORICAL_SPENDING.map((h) => ({
      year: h.year,
      amount: Math.round(baseOutlay * (h.spending / TOTAL_FEDERAL_SPENDING_FY2027)),
    })),
  };
});

export const MOCK_SYNC_LOGS = [
  {
    id: 'sync-001',
    date: '2026-08-14',
    timestamp: '2026-08-14T10:00:00Z',
    endpoint: '/api/v2/spending/by_category/',
    status: 'SUCCESS',
    recordsSynced: 1250,
    durationMs: 450,
    source: 'USAspending API',
    message: 'Synced 1250 records cleanly',
  },
];
