import type { ArticleData } from '../types';
import { estimateReadingTime } from '../types';

const sections: ArticleData['sections'] = [
  {
    id: 'the-30-second-version',
    heading: 'Sequestration in 30 Seconds',
    paragraphs: [
      'Sequestration is the federal government\'s automatic spending cut. When a budget law says spending must come down and Congress does not choose where, the law cuts it anyway — the same percentage off every non-exempt account, no votes, no debate, no picking favorites. It is the budget process\'s tripwire: designed to be so blunt and so indiscriminate that lawmakers would rather negotiate than let it fire.',
      'Right now it is firing. The fiscal 2027 mandatory sequester took effect on October 1, 2026, and will cut an estimated $38.24 billion this year: 8.3% off a small slice of defense mandatory spending, 2% off Medicare and certain other health programs, and 5.7% off other nondefense mandatory programs. The order was signed on April 3, 2026, the same day the Office of Management and Budget sent its calculations to Congress.',
      'The timing is no accident. The Congressional Budget Office reported on December 8, 2026 that the deficit already totaled $588 billion in the first two months of fiscal 2027 — $130 billion more than the same period a year earlier, including $184 billion in November alone — and today, December 10, the CBO is publishing a new report laying out options for reducing the deficit. Meanwhile the stopgap law funding the government expires on December 11. Sequestration is the one deficit-reduction tool that is already switched on, and it is worth understanding exactly what it does — and how little of the problem it actually solves. The full story of the deficit it is supposed to shrink is at /blog/federal-deficit-2026-how-big.',
    ],
    callout: {
      type: 'info',
      text: 'Sequestration cancels budgetary resources — spending authority — rather than cash already out the door. A 2% Medicare sequester does not cut anyone\'s benefits; it reduces what the government pays hospitals and doctors for each service by 2%.',
    },
  },
  {
    id: 'what-sequestration-actually-is',
    heading: 'What Sequestration Actually Is',
    paragraphs: [
      'The word comes from the Latin sequestrare, to set aside. In budget law it means the cancellation of budgetary resources: money Congress already made available is taken back, automatically, by a fixed formula. Three ingredients make a sequester. First, a law that sets a budgetary goal or limit. Second, a trigger — the goal is missed, or a limit is breached. Third, a calculation by the Office of Management and Budget, followed by a presidential order that makes the cuts official. Once the order is issued, agencies have no discretion about whether to cut; they only decide how to administer the reduced amounts.',
      'The mechanism dates to the Balanced Budget and Emergency Deficit Control Act of 1985, better known as Gramm-Rudman-Hollings after its Senate sponsors. The 1985 law set declining annual deficit targets and said that if Congress missed them, automatic cuts would close the gap. The idea was never that the cuts would actually happen — one of the law\'s authors later said the objective was to have the threat of the sequester force compromise, not to trigger it. The Supreme Court struck down part of the mechanism in 1986 (Bowsher v. Synar), Congress rewrote it in 1987, and the sequester survived as the enforcement tool of choice.',
      'There are two kinds of sequestration, and confusing them is the most common mistake in coverage. A mandatory sequester cuts mandatory spending — the benefit formulas and programs that run on autopilot, like Medicare provider payments. A discretionary sequester cuts discretionary spending — the programs Congress funds each year through appropriations — and it only fires if appropriations breach the statutory caps. The Fiscal Responsibility Act of 2023 set discretionary caps for fiscal 2024 and 2025 and a single overall limit for fiscal 2026 through 2029, enforced through congressional budget procedures; a discretionary sequester would follow only if Congress appropriated above those limits. Today, only the mandatory sequester is actually in effect.',
      'The third enforcement rule is statutory PAYGO, from the Statutory Pay-As-You-Go Act of 2010: if Congress passes laws that increase the deficit without offsets, a PAYGO sequester can fire. It has never actually been triggered — Congress has repeatedly cleared the PAYGO scorecards, most recently in November 2025 after the reconciliation bill known as the One Big Beautiful Bill added trillions to the projected deficit. Under PAYGO, Medicare cuts would be capped at 4%, twice the 2% cap that applies under the Budget Control Act sequester now in effect.',
    ],
    chart: {
      title: 'FY2027 Mandatory Sequester Cuts by Category ($B)',
      caption:
        'Office of Management and Budget, OMB Report to the Congress on the BBEDCA 251A Sequestration for Fiscal Year 2027, April 3, 2026, as summarized by the Congressional Research Service (IN12683, April 27, 2026). Total estimated reduction: $38.24 billion.',
      type: 'bar',
      unit: '$B',
      data: [
        { label: 'Defense', value: 2.93 },
        { label: 'Medicare & health', value: 27.37 },
        { label: 'Other nondefense', value: 7.93 },
      ],
    },
  },
  {
    id: 'fy2027-numbers',
    heading: 'The FY2027 Sequester by the Numbers',
    paragraphs: [
      'The Office of Management and Budget\'s April 2026 report puts $1.54 trillion in mandatory budgetary resources across 260 individual accounts on the chopping block for fiscal 2027 — and then cuts only a small fraction of it. The defense category holds $35.32 billion in sequestrable resources, cut 8.3% for $2.93 billion. Medicare and certain other health programs hold $1.37 trillion, cut at the capped rate of 2% for $27.37 billion. Other nondefense accounts hold $139.14 billion, cut 5.7% for $7.93 billion. Most of the reductions began on October 1, 2026, the first day of fiscal 2027.',
      'Two things stand out in those numbers. First, Medicare dominates everything. Nearly 89% of the sequestrable base is Medicare and related health programs, and more than 70% of the dollars actually cut come from that one category. That is not because Medicare is singled out — it is because Medicare is enormous, and because it is one of the few giant mandatory programs that is not exempt. Second, the defense cut looks large as a percentage (8.3%) but tiny in dollars ($2.93 billion), because almost all defense spending is discretionary appropriations, not mandatory spending. The mandatory sequester only reaches the small mandatory slice of the defense budget.',
      'The Medicare arithmetic is worth doing carefully, because two different figures circulate. This site\'s Treasury data puts fiscal 2026 Medicare net outlays at $1,072.6 billion — gross spending minus premiums and other offsetting collections. Two percent of that would be about $21.5 billion. The OMB\'s $27.37 billion figure is larger because its sequestrable base is broader: $1.37 trillion covering Medicare benefit payments before some offsets plus certain other health programs. The 2% cap applies to the base the law defines, not to the net outlay figure in the Treasury statement. The full Medicare story, including the gross-versus-net distinction, is at /blog/medicare-spending-growth-trend.',
      'For scale, compare with the year before. The fiscal 2026 mandatory sequester cut roughly $35.2 billion in total, including about $24.6 billion from Medicare and about $8.2 billion from other nondefense programs. The fiscal 2027 total of $38.24 billion is modestly larger, mostly because the Medicare base keeps growing. Neither year\'s figure is anywhere near the size of the deficit itself — a point the final section returns to.',
    ],
    chart: {
      title: 'The Sequestrable Base Is Mostly Medicare ($B)',
      caption:
        'Mandatory budgetary resources subject to reduction under the FY2027 sequester, by category. OMB Report to the Congress on the BBEDCA 251A Sequestration for Fiscal Year 2027, April 3, 2026, via CRS IN12683. Total base: $1.54 trillion across 260 accounts.',
      type: 'bar',
      unit: '$B',
      data: [
        { label: 'Defense', value: 35.32 },
        { label: 'Medicare & health', value: 1368.66 },
        { label: 'Other nondefense', value: 139.14 },
      ],
    },
  },
  {
    id: 'what-gets-cut-and-what-doesnt',
    heading: 'What Gets Cut — and What Does Not',
    paragraphs: [
      'Most mandatory spending never sees a sequester at all. Under current law, roughly three-quarters of mandatory spending is exempt, and only about one-quarter is subject to reduction, according to the Congressional Research Service. The exempt list is written into Sections 255 and 256 of the Balanced Budget and Emergency Deficit Control Act, and it covers the programs politicians are least willing to touch: Social Security benefit payments, Medicaid grants to states, the Children\'s Health Insurance Program, the Supplemental Nutrition Assistance Program (SNAP), Temporary Assistance for Needy Families, and veterans\' disability compensation, among others.',
      'That exemption list is the main reason the sequester\'s reach is so limited. Social Security alone cost $1,667.1 billion in fiscal 2026, and Medicaid about $1,025.6 billion — together, more than a third of all federal spending — and neither can be cut by a single dollar through sequestration. Net interest on the debt, $1,051.8 billion in fiscal 2026, is not sequestrable either: the government cannot vote to pay its bondholders 2% less. The sequester can only reach what is left, which is why a mechanism that sounds sweeping ends up trimming around 0.5% of total federal outlays.',
      'Medicare sits in the middle: not exempt, but protected by a special rule. The law caps Medicare benefit-payment reductions at 2% in any fiscal year under the Budget Control Act sequester. Hospitals, doctors, and other providers get paid 2% less for each service; beneficiaries\' premiums, deductibles, and covered services do not change. The cap is a political compromise from 2011 — Medicare was too big to exempt entirely and too sensitive to cut without a limit — and it is the reason Medicare absorbs the largest dollar cut while facing the smallest percentage cut of any category.',
      'The same logic explains the defense number. An 8.3% cut sounds severe, but it applies only to $35.32 billion of mandatory defense resources — a rounding error against the roughly $965 billion the Defense Department spent in fiscal 2026, almost all of it discretionary. If Congress wanted to cut defense through sequestration, it would need a discretionary sequester, which would require appropriations to breach the statutory caps. That has not happened. The mandatory sequester is, by design, a tool that cuts hardest where the law allows it to cut — which is mostly Medicare providers and a long tail of smaller nondefense accounts, from farm programs to federal student loan fees.',
    ],
    chart: {
      title: 'FY2026 Outlays: What the Sequester Touches ($B)',
      caption:
        'U.S. Treasury Monthly Treasury Statement, Table 9, September finals for FY2026, via this site\'s MTS dataset. Social Security ($1,667.1B) and Medicaid ($1,025.6B) are exempt from sequestration; net interest ($1,051.8B) cannot be cut; Medicare ($1,072.6B) is capped at a 2% reduction; defense ($965.1B) is almost entirely discretionary and outside the mandatory sequester.',
      type: 'bar',
      unit: '$B',
      data: [
        { label: 'Social Security (exempt)', value: 1667.1 },
        { label: 'Medicare (2% cap)', value: 1072.6 },
        { label: 'Net interest (untouchable)', value: 1051.8 },
        { label: 'Medicaid (exempt)', value: 1025.6 },
        { label: 'Defense (mostly discretionary)', value: 965.1 },
      ],
    },
  },
  {
    id: 'a-short-history',
    heading: 'A Short History: From Gramm-Rudman to 2013',
    paragraphs: [
      'Sequestration has been threatened far more often than it has been used. The original Gramm-Rudman law was supposed to balance the budget by 1991 through automatic cuts; Congress missed the targets, amended the law, and eventually abandoned deficit targets altogether in 1990 in favor of discretionary spending caps enforced by a different kind of sequester. The mechanism then went quiet for two decades — the caps-and-PAYGO regime of the 1990s produced surpluses, and the tool gathered dust.',
      'It returned with the Budget Control Act of 2011, born of the debt ceiling crisis of that summer. The Act created a Joint Select Committee on Deficit Reduction — the "supercommittee" — charged with finding at least $1.2 trillion in deficit reduction over ten years, and set sequestration as the penalty if it failed. The committee failed. On March 1, 2013, the President ordered the sequestration of $85.3 billion in budgetary resources: 7.8% off non-exempt defense discretionary funding, 5.0% off nondefense discretionary funding, 2.0% off Medicare, 5.1% off other nondefense mandatory programs, and 7.9% off defense mandatory programs. Because the cuts had to be squeezed into the seven months remaining in the fiscal year, the effective rates were roughly 13% for defense and 9% for nondefense programs — the origin of the furloughs, flight delays, and canceled programs that defined the 2013 sequester in public memory.',
      'The 2013 sequester was supposed to be a one-year event followed by lower discretionary caps. Instead, Congress kept extending the mandatory half. Subsequent legislation stretched it from its original FY2013–FY2021 window through fiscal 2032 for all nonexempt mandatory spending, with Medicare reductions continuing into part of fiscal 2033. The discretionary half was replaced by new caps and then by the Fiscal Responsibility Act framework. What began as a doomsday device became a permanent, low-grade feature of the budget: every year since 2013, the OMB has calculated the percentages and the President has ordered the cuts.',
      'The one interruption came during the pandemic. The CARES Act suspended the Medicare sequester from May 1, 2020 through March 30, 2022, to keep money flowing to hospitals; the cut returned at 1% for April through June 2022, then back to the full 2% from July 1, 2022. The suspension is a useful reminder of the mechanism\'s real character: Congress can switch it off whenever the politics demand it, which is exactly what its designers hoped would never be necessary — and exactly what happens whenever the cuts bite hard enough to matter.',
    ],
  },
  {
    id: 'does-it-work',
    heading: 'Does Sequestration Actually Reduce the Deficit?',
    paragraphs: [
      'Measured against the deficit, the honest answer is: barely. The fiscal 2027 sequester will cut an estimated $38.24 billion. The fiscal 2026 deficit was $1,992.5 billion, on outlays of $7,395.8 billion and receipts of $5,403.3 billion, according to the Treasury\'s Monthly Treasury Statement. The sequester equals about 1.9% of one year\'s deficit and about 0.5% of one year\'s spending. The first two months of fiscal 2027 alone produced a $588 billion deficit, according to the CBO\'s December 8 Monthly Budget Review — more than fifteen times the entire year\'s sequester. Net interest alone ran $216 billion in those two months, up 17% from a year earlier, while customs duties fell 38% to $39 billion. The sequester is trimming the edges of a budget whose growth is driven by the very programs it cannot touch.',
      'Its defenders make a different argument: the point was never the dollars, it was the discipline. The threat of sequestration forced the 2011 deal, the caps that followed, and a decade of budget negotiations conducted in its shadow. The Congressional Budget Office estimated that the 2013–2021 sequester lowered spending by roughly $1.1 trillion against pre-sequester levels — real money, achieved mostly through the discretionary caps rather than the annual mandatory cuts. And the mandatory sequester does impose a genuine, recurring cost on Medicare providers, who have now absorbed a 2% payment cut every year for a decade, with no end in sight until at least 2032.',
      'The critics\' case is simpler: a tool that cannot touch Social Security, Medicaid, or interest — the three forces driving the deficit — cannot fix the deficit. It cuts blindly, penalizing efficient programs and wasteful ones alike, and it lets Congress claim to have "cut spending" while the deficit grows. The CBO\'s new report on deficit-reduction options, published today, is the other side of that argument: real deficit reduction means choosing — raising revenue, slowing benefit growth, or cutting discretionary programs by name — and sequestration exists precisely because choosing is hard.',
      'What to watch next: the stopgap funding law expires December 11, so the immediate question is whether Congress passes full-year appropriations or another continuing resolution — and whether those appropriations stay within the Fiscal Responsibility Act limits, which is what would keep a discretionary sequester off the table. The November Monthly Treasury Statement, expected this month, will show whether October\'s $404.1 billion deficit was a timing quirk or the start of another $2 trillion year. And the CBO\'s deficit-reduction options, out today, will show what actual choices look like. Sequestration will keep running in the background either way — automatic, unglamorous, and far too small for the job it was built to do.',
    ],
    chart: {
      title: 'The Sequester vs. the Deficit ($B)',
      caption:
        'FY2027 mandatory sequester: OMB, April 3, 2026, via CRS IN12683. FY2026 deficit: U.S. Treasury Monthly Treasury Statement, Table 9, September finals ($1,992.5B), via this site\'s MTS dataset. The full-year sequester equals about 1.9% of one year\'s deficit.',
      type: 'bar',
      unit: '$B',
      data: [
        { label: 'FY2027 sequester', value: 38.24 },
        { label: 'FY2026 deficit', value: 1992.5 },
      ],
    },
  },
];

export const data: ArticleData = {
  slug: 'what-is-sequestration',
  title: 'Sequestration, Explained: Automatic Budget Cuts',
  description:
    'What is sequestration? A plain-English explainer: the FY2027 automatic cuts of $38.24 billion, why Medicare is capped at 2%, what is exempt, and why it barely dents a $2 trillion deficit.',
  keyword: 'what is sequestration',
  category: 'Explainers',
  datePublished: '2026-12-10',
  dateModified: '2026-12-10',
  readingTime: estimateReadingTime(sections),
  quickTakeaways: [
    {
      label: 'The FY2027 cut',
      text: 'The mandatory sequester in effect since October 1, 2026 cuts an estimated $38.24 billion: defense 8.3% ($2.93B), Medicare and health 2% ($27.37B), other nondefense 5.7% ($7.93B).',
    },
    {
      label: 'Why it is small',
      text: 'About three-quarters of mandatory spending is exempt — Social Security, Medicaid, SNAP and veterans\' disability cannot be cut — so the sequester trims about 0.5% of federal outlays.',
    },
    {
      label: 'Medicare\'s cap',
      text: 'Medicare is not exempt, but the law caps its cut at 2% a year. Providers get paid 2% less per service; benefits and premiums do not change.',
    },
    {
      label: 'Against the deficit',
      text: 'The $38.24 billion sequester equals about 1.9% of the $1,992.5 billion FY2026 deficit. The first two months of FY2027 alone ran a $588 billion deficit (CBO, Dec 8, 2026).',
    },
  ],
  sections,
  faqs: [
    {
      question: 'What is sequestration in simple terms?',
      answer:
        'Sequestration is an automatic, across-the-board cut to federal spending. When a budget law\'s goal is missed or a spending limit is breached, the Office of Management and Budget calculates a uniform percentage cut for every non-exempt account, and the President orders it into effect. No further vote is needed, and agencies cannot choose which programs to spare.',
    },
    {
      question: 'How much is the FY2027 sequester cutting?',
      answer:
        'An estimated $38.24 billion, according to the OMB\'s April 3, 2026 report to Congress: $2.93 billion from defense mandatory accounts (an 8.3% cut), $27.37 billion from Medicare and certain other health programs (capped at 2%), and $7.93 billion from other nondefense mandatory accounts (a 5.7% cut). The cuts apply to $1.54 trillion in budgetary resources across 260 accounts, and most began on October 1, 2026.',
    },
    {
      question: 'Is Social Security affected by sequestration?',
      answer:
        'No. Social Security benefit payments are explicitly exempt from sequestration under the Balanced Budget and Emergency Deficit Control Act, as are Medicaid, SNAP, the Children\'s Health Insurance Program, Temporary Assistance for Needy Families, and veterans\' disability compensation. Roughly three-quarters of all mandatory spending is exempt, which is why the sequester\'s reach is so limited.',
    },
    {
      question: 'Why is Medicare only cut by 2%?',
      answer:
        'The law caps Medicare benefit-payment reductions at 2% per year under the Budget Control Act sequester — a political compromise from 2011, since Medicare was too large to exempt and too sensitive to cut without a limit. The 2% applies to what the government pays providers for each service, not to benefits: premiums, deductibles, and covered services do not change. Under the separate statutory PAYGO rule, the Medicare cap would be 4%.',
    },
    {
      question: 'Does sequestration reduce the deficit?',
      answer:
        'Only slightly. The FY2027 sequester cuts about $38.24 billion against a FY2026 deficit of $1,992.5 billion — roughly 1.9% of one year\'s deficit. It cannot touch the main drivers of the deficit: Social Security and Medicaid are exempt, and interest on the debt cannot be cut by law. The CBO estimated the 2013–2021 sequester lowered spending by about $1.1 trillion against pre-sequester levels, mostly through the discretionary spending caps rather than the annual mandatory cuts.',
    },
    {
      question: 'When does sequestration end?',
      answer:
        'Not soon. The mandatory sequester was originally scheduled for fiscal 2013 through 2021, but Congress has extended it repeatedly; under current law it runs through fiscal 2032 for all nonexempt mandatory spending, with Medicare reductions continuing into part of fiscal 2033. Congress can suspend or change it at any time — it did so for Medicare during the pandemic — but the default is that the cuts happen every year.',
    },
  ],
  sources: [
    {
      name: 'Congressional Research Service — "The FY2027 Mandatory Spending Sequester" (IN12683, April 27, 2026)',
      url: 'https://www.everycrsreport.com/files/2026-04-27_IN12683_08b32705d26a02c5807d2f90c0779e17a01ed892.pdf',
    },
    {
      name: 'Congressional Research Service — "The Annual Mandatory Spending Sequester Through FY2033" (R48880)',
      url: 'https://www.everycrsreport.com/reports/R48880.html',
    },
    {
      name: 'Congressional Budget Office — "Monthly Budget Review: November 2026" (December 8, 2026)',
      url: 'https://www.cbo.gov/publication/61987',
    },
    {
      name: 'Congressional Research Service — "Sequestration as a Budget Enforcement Process: Frequently Asked Questions" (R42972, March 4, 2025)',
      url: 'https://www.congress.gov/crs_external_products/R/PDF/R42972/R42972.16.pdf',
    },
  ],
  relatedSlugs: [
    'what-is-mandatory-vs-discretionary-spending',
    'federal-deficit-2026-how-big',
    'deficit-vs-debt-vs-interest-explained',
    'what-is-debt-ceiling',
  ],
};
