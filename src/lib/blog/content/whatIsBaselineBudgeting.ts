import type { ArticleData } from '../types';
import { estimateReadingTime } from '../types';

const sections: ArticleData['sections'] = [
  {
    id: 'baseline-in-30-seconds',
    heading: 'Baseline Budgeting in 30 Seconds',
    paragraphs: [
      'Baseline budgeting is how Washington measures a proposed change. Before Congress can say a bill "saves" $500 billion or "costs" $1 trillion, it needs a comparison point: what spending, revenues, deficits, and debt would look like if current law generally stayed in place. That comparison point is the baseline, produced mainly by the Congressional Budget Office (CBO) for the current year and the following decade.',
      'The key word is comparison. A baseline is not a promise, a target, or a prediction that Congress will do nothing for ten years. CBO says its projections are not meant to predict future outcomes because they cannot account for future legislation. They answer a narrower question: if the laws on the books today ran their course, where would the numbers go — and how far would a new proposal move them?',
      'That distinction became concrete on December 10, 2026, when CBO published Options for Reducing the Deficit: 2027 to 2036. The report lists 64 options — 22 affecting mandatory spending, 14 affecting discretionary spending, and 28 raising revenues. Every savings figure in it is measured against CBO\'s February 2026 baseline projections, updated for legislation through June 10, with enactment generally assumed on January 1, 2027. Change the baseline, and the same policy can get a different price tag without a single dollar of real spending changing.',
    ],
    callout: {
      type: 'info',
      text: 'A "cut" in budget language usually means spending less than the baseline projected — not necessarily spending less than last year. A program can grow every year and still be described as cut.',
    },
  },
  {
    id: 'why-cuts-mean-smaller-increases',
    heading: 'Why a "Cut" Often Means a Smaller Increase',
    paragraphs: [
      'Suppose a program spends $100 billion this year. Because enrollment and prices rise, the baseline projects $110 billion next year. Congress then funds it at $105 billion. Compared with the baseline, that is a $5 billion cut, and that is how it will be scored. Compared with this year, spending rose by $5 billion. Both statements are true; they use different yardsticks. This example is illustrative, not a real program, but the arithmetic is exactly how budget scoring works.',
      'The same logic runs in reverse on the revenue side. If a tax cut is scheduled to expire, the baseline assumes it expires and revenues rise. Extending it is then scored as a cost — a revenue loss versus the baseline — even though taxpayers simply keep paying the rate they pay today. And a spending increase that merely matches inflation can be scored as flat, because the baseline for many discretionary accounts already assumes appropriations keep pace with inflation.',
      'None of this is a trick by itself. A growing population, rising prices, and an aging society mean that holding a program at last year\'s dollar level is a real reduction in services per person. The baseline tries to capture the cost of continuing current policy in a changing economy. The confusion comes when politicians quote the baseline comparison and listeners hear a comparison with today. Whenever you hear a savings claim, the first question should be: compared with what?',
    ],
    chart: {
      title: 'How a $5B "Cut" Can Still Be a $5B Increase ($B, illustrative)',
      caption:
        'Illustrative example, not a real program: spending is $100B this year, the baseline projects $110B next year as enrollment and prices rise, and Congress funds $105B. That scores as a $5B cut versus the baseline while still being a $5B increase versus this year.',
      type: 'bar',
      unit: '$B',
      data: [
        { label: 'This year', value: 100 },
        { label: 'Baseline next year', value: 110 },
        { label: 'Funded next year', value: 105 },
      ],
    },
  },
  {
    id: 'what-goes-into-baseline',
    heading: 'What Goes Into the Baseline',
    paragraphs: [
      'CBO builds the baseline account by account: projections of revenues from each major source, spending for every federal budget account, the resulting deficits or surpluses, and an economic forecast underneath it all. The rules are largely set in law — the Congressional Budget Act of 1974 created the process, and section 257 of the Balanced Budget and Emergency Deficit Control Act of 1985 governs many projection conventions — with some conventions developed jointly by the House and Senate Budget Committees, the Office of Management and Budget, and CBO.',
      'Different parts of the budget are projected differently. Mandatory programs such as Social Security, Medicare, and Medicaid follow their eligibility and benefit formulas: if more people qualify, baseline spending rises automatically, no vote required. Revenues follow the tax code as written, including scheduled expirations. Discretionary programs — the part Congress funds each year — are generally projected at the most recent appropriation adjusted for inflation, because current law only funds them for one year at a time.',
      'That last convention matters more than it sounds. It means the baseline already bakes in annual inflation increases for agencies and defense. A freeze at this year\'s level therefore scores as a growing cut over a decade, while an increase equal to inflation scores as roughly zero. Critics call this a built-in spending escalator; defenders reply that a flat dollar budget for a growing country is a shrinking government in real terms. Either way, you cannot interpret a discretionary savings number without knowing the inflation assumption inside it.',
    ],
    bullets: [
      'Mandatory spending: projected from eligibility and benefit law — it grows on its own as populations age.',
      'Revenues: projected from the tax code as written, including provisions scheduled to expire.',
      'Discretionary spending: generally projected at the latest appropriation plus inflation.',
      'Economy: growth, inflation, and interest rates from CBO\'s forecast move every line.',
    ],
  },
  {
    id: 'current-law-vs-current-policy',
    heading: 'Current Law vs. Current Policy: The Fight Over the Yardstick',
    paragraphs: [
      'CBO is required to use a current-law baseline: laws are assumed to operate as written, so temporary tax cuts expire on schedule and temporary spending ends. The alternative, a current-policy baseline, assumes expiring provisions are extended because Congress usually extends them. The choice sounds technical. It is worth trillions.',
      'Consider a tax cut worth $10 billion a year for five years, then scheduled to expire. Under current law, extending it for another five years is scored as costing $50 billion, because the baseline assumed the revenue would come back. Under current policy, the same extension costs roughly zero on paper, because the baseline already assumed it would continue. The effect on actual debt is identical either way — the government collects $50 billion less than it would have if the cut expired. Only the label changes.',
      'This is why baseline fights erupt whenever large temporary provisions approach expiration. Each side prefers the yardstick that makes its preferred policy look cheaper, and both can claim the other is hiding the true cost. The honest way through is to ask two questions of any estimate: what does it assume happens if Congress does nothing, and what happens to debt in dollars, regardless of the label? Debt does not care which baseline was used.',
    ],
  },
  {
    id: 'february-2026-baseline',
    heading: 'The Current Baseline: February 2026 in Numbers',
    paragraphs: [
      'CBO\'s February 2026 Budget and Economic Outlook is the baseline underneath this month\'s deficit-options report. It projected a fiscal 2026 deficit of $1.9 trillion, or 5.8 percent of GDP, growing to $3.1 trillion, or 6.7 percent of GDP, by 2036 — well above the 3.8 percent average deficit of the past 50 years. Debt held by the public was projected to rise from 101 percent of GDP in 2026 to 120 percent in 2036, above the previous record of 106 percent set in 1946.',
      'The engine is spending growth. Baseline outlays rise from $7.4 trillion in 2026 (23.3 percent of GDP) to $11.4 trillion in 2036 (24.4 percent), driven by Social Security, Medicare, and net interest — interest alone grows from about $1.0 trillion to $2.1 trillion. Revenues rise more slowly, from $5.6 trillion (17.5 percent of GDP) to $8.3 trillion (17.8 percent). Over the decade, deficits total about $24.4 trillion in that baseline. That is the hole every option in the December report is measured against: even CBO\'s largest single option, a value-added tax raising $2.75 trillion to $4.4 trillion over ten years, would cover only part of it.',
      'Actual results have already come in worse than the baseline assumed. This site\'s Treasury Monthly Treasury Statement data puts final fiscal 2026 outlays at $7,395.80 billion and receipts at $5,403.33 billion — a deficit of $1,992.47 billion, about $92 billion larger than CBO\'s $1.9 trillion projection, and $217 billion larger than fiscal 2025. Fiscal 2027 has started faster still: outlays of $1,312.68 billion against receipts of $726.04 billion through November 30, 2026, a $586.64 billion deficit in two months. A baseline is a snapshot of law and assumptions at a moment in time; reality keeps moving after the shutter clicks, which is why CBO updates it.',
    ],
    chart: {
      title: 'CBO February 2026 Baseline: 2026 vs. 2036 ($T)',
      caption:
        'CBO, The Budget and Economic Outlook: 2026 to 2036 (February 2026). Outlays rise from $7.4T to $11.4T and revenues from $5.6T to $8.3T, so the deficit grows from $1.9T to $3.1T even as the economy grows. Debt held by the public rises from 101% to 120% of GDP.',
      type: 'bar',
      unit: '$T',
      data: [
        { label: 'Outlays 2026', value: 7.4 },
        { label: 'Outlays 2036', value: 11.4 },
        { label: 'Revenues 2026', value: 5.6 },
        { label: 'Revenues 2036', value: 8.3 },
        { label: 'Deficit 2026', value: 1.9 },
        { label: 'Deficit 2036', value: 3.1 },
      ],
    },
  },
  {
    id: 'december-options-measured',
    heading: 'December 2026: 64 Options, One Yardstick',
    paragraphs: [
      'The December options report shows baseline scoring at work. Capping federal Medicaid spending is estimated to save $289 billion to $729 billion over 2027–2036 depending on the cap design; increasing Medicare Part B premiums, $575 billion; reducing the Defense Department\'s annual budget, $1,751 billion in outlay savings by slowing budget-authority growth. None of these figures means spending falls below today\'s level by that amount. Each means spending or revenues differ from the February baseline path by that amount over ten years, assuming enactment on January 1, 2027.',
      'Ranges are a tell. When an option shows $289 billion to $729 billion, CBO is pricing several designs against the same baseline, and the design choices — how fast a cap grows, who is exempt — matter more than the headline. Interaction effects matter too: adopting several options together saves less than the sum of the parts if they overlap, and lower deficits themselves reduce interest costs, which adds savings no single option claims. CBO is explicit that the options are not recommendations; they are measurements.',
      'It is also worth noticing what a baseline cannot do. It cannot tell you whether a cut is wise, whether a tax is fair, or whether the economy will actually grow as forecast. CBO\'s February baseline already missed fiscal 2026 by roughly $92 billion on the deficit, and CBO has since estimated that trade-policy changes through July 31, 2026 add about $0.9 trillion to deficits over 2027–2036 versus that baseline. Treat baseline numbers as the best available yardstick, not as fate.',
    ],
    chart: {
      title: 'Selected CBO Options: 10-Year Savings vs. Baseline ($B)',
      caption:
        'CBO, Options for Reducing the Deficit: 2027 to 2036 (December 10, 2026), measured against the February 2026 baseline updated for legislation through June 10, 2026. Medicaid caps and the value-added tax show the top of CBO\'s ranges ($289–729B and $2,750–4,400B); figures are differences from the baseline path, not reductions below today\'s spending.',
      type: 'bar',
      unit: '$B',
      data: [
        { label: 'Medicaid caps (top)', value: 729 },
        { label: 'Medicare Part B premiums', value: 575 },
        { label: 'Defense budget reduction', value: 1751 },
        { label: 'Value-added tax (top)', value: 4400 },
      ],
    },
  },
  {
    id: 'how-to-read-savings-claim',
    heading: 'How to Read Any Savings Claim',
    paragraphs: [
      'Baseline budgeting is not going away; every serious budget number needs a yardstick, and the alternative — comparing everything with last year — hides inflation, population growth, and aging. The goal is not to distrust the baseline but to read it correctly. Four questions decode almost any claim.',
      'First, compared with what: the current-law baseline, a current-policy baseline, or last year\'s actual spending? Second, over what window: a ten-year total sounds ten times larger than the annual figure, and back-loaded savings may never arrive. Third, does spending actually fall, or grow more slowly — and for whom? Fourth, what does it do to debt in dollars, the one number no baseline choice can relabel?',
      'Apply that to the numbers in this article and the picture is consistent. The baseline says deficits grow from $1.9 trillion toward $3.1 trillion because Social Security, Medicare, and interest grow faster than revenues. Treasury actuals say fiscal 2026 already landed at $1,992.47 billion and fiscal 2027 is $586.64 billion in the red after two months. The 64 options CBO priced this month are real measurements against that path — some large, none sufficient alone. Knowing the yardstick is what turns a headline number into information.',
    ],
    bullets: [
      'Compared with what — current law, current policy, or last year?',
      'Over what window — one year, or a ten-year total?',
      'Does spending fall, or just grow more slowly than projected?',
      'What happens to total debt in dollars, whatever the label?',
    ],
  },
];

export const data: ArticleData = {
  slug: 'what-is-baseline-budgeting',
  title: "Baseline Budgeting Explained: Why 'Cuts' Grow",
  description:
    'Baseline budgeting explained: CBO measures cuts against a current-law baseline, so spending can grow and still be "cut." Feb 2026 baseline and Dec options.',
  keyword: 'baseline budgeting explained',
  category: 'Explainers',
  datePublished: '2026-12-19',
  dateModified: '2026-12-19',
  readingTime: estimateReadingTime(sections),
  quickTakeaways: [
    {
      label: 'The yardstick',
      text: 'CBO\'s baseline projects spending, revenues, and deficits for 10 years if current law generally stays in place. Every "savings" or "cost" figure is measured against it.',
    },
    {
      label: 'Why cuts grow',
      text: 'A program funded at $105B against a $110B baseline scores as a $5B cut — even if it spent $100B last year. Baseline comparisons are not comparisons with today.',
    },
    {
      label: 'December 2026 hook',
      text: 'CBO\'s Dec 10 report prices 64 deficit-reduction options for 2027–2036 against its February 2026 baseline, assuming enactment Jan 1, 2027.',
    },
    {
      label: 'Reality check',
      text: 'FY2026 actually closed with a $1,992.47B deficit (outlays $7,395.80B, receipts $5,403.33B) — worse than the baseline\'s $1.9T projection.',
    },
  ],
  sections,
  faqs: [
    {
      question: 'What is baseline budgeting in simple terms?',
      answer:
        'Baseline budgeting measures proposed changes against a projection of what would happen if current law stayed in place. The Congressional Budget Office projects spending, revenues, deficits, and debt for the current year and the next decade under current law; that projection is the baseline. A bill that spends less than the baseline is scored as saving money, even if spending still rises compared with today.',
    },
    {
      question: 'Why do budget "cuts" often still increase spending?',
      answer:
        'Because the baseline usually grows. Mandatory programs grow with eligibility and aging, and discretionary accounts are generally projected with inflation. If a program spent $100 billion this year, is projected at $110 billion next year, and Congress funds $105 billion, that is a $5 billion cut versus the baseline and a $5 billion increase versus this year. Both descriptions are accurate; they use different comparisons.',
    },
    {
      question: 'What is the difference between a current-law and current-policy baseline?',
      answer:
        'A current-law baseline assumes laws operate as written, so temporary tax cuts expire and temporary spending ends. A current-policy baseline assumes expiring provisions are extended. Extending a tax cut therefore looks expensive under current law and nearly free under current policy, even though the effect on actual debt is identical. CBO is required to use current law for its official baseline.',
    },
    {
      question: 'Is the CBO baseline a forecast of what will happen?',
      answer:
        'No. CBO states its baseline projections are not meant to predict future outcomes because they cannot account for future legislation. They show the path under current law as a benchmark for scoring proposals. Actual results differ: fiscal 2026 closed with a $1,992.47 billion deficit versus the February 2026 baseline projection of $1.9 trillion.',
    },
    {
      question: 'What does the current baseline project for deficits and debt?',
      answer:
        'CBO\'s February 2026 baseline projects the deficit growing from $1.9 trillion (5.8% of GDP) in 2026 to $3.1 trillion (6.7% of GDP) in 2036, with outlays rising from $7.4 trillion to $11.4 trillion and revenues from $5.6 trillion to $8.3 trillion. Debt held by the public rises from 101% of GDP to 120%, above the 1946 record of 106%.',
    },
    {
      question: 'How were CBO\'s December 2026 deficit options measured?',
      answer:
        'Each of the 64 options in Options for Reducing the Deficit: 2027 to 2036 (December 10, 2026) is measured against the February 2026 baseline updated for legislation through June 10, 2026, generally assuming enactment on January 1, 2027. For example, Medicaid caps save $289–729 billion and a value-added tax raises $2,750–4,400 billion over ten years versus that baseline — not versus today\'s spending levels.',
    },
  ],
  sources: [
    {
      name: 'Congressional Budget Office — "CBO Explains How It Develops the Budget Baseline"',
      url: 'https://www.cbo.gov/publication/59085',
    },
    {
      name: 'Congressional Budget Office — "The Budget and Economic Outlook: 2026 to 2036" (February 2026)',
      url: 'https://www.cbo.gov/publication/62105',
    },
    {
      name: 'Congressional Budget Office — "Options for Reducing the Deficit: 2027 to 2036" (December 10, 2026)',
      url: 'https://www.cbo.gov/system/files/2026-12/62259-budget-options.pdf',
    },
    {
      name: 'Bipartisan Policy Center — "The 2025 Tax Debate: All About That Base(line)"',
      url: 'https://bipartisanpolicy.org/explainer/the-2025-tax-debate-all-about-that-baseline/#:~:text=What%20is%20a%20current%20law%20baseline%3F',
    },
  ],
  relatedSlugs: [
    'how-federal-budget-process-works',
    'what-is-mandatory-vs-discretionary-spending',
    'continuing-resolution-explained',
    'federal-deficit-2026-how-big',
  ],
};
