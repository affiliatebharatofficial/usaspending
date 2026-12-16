import type { ArticleData } from '../types';
import { estimateReadingTime } from '../types';

const sections: ArticleData['sections'] = [
  {
    id: 'the-30-second-version',
    heading: 'Continuing Resolutions in 30 Seconds',
    paragraphs: [
      'A continuing resolution — a CR — is the federal government\'s stopgap funding law. When Congress has not finished the regular appropriations bills that fund agencies for the year, a CR keeps those agencies running, mostly at the prior year\'s funding levels, until a stated date. It buys time. It is not a full-year budget, it does not set new priorities, and when it expires without a replacement, the affected agencies lose their legal authority to spend — which is what a government shutdown actually is.',
      'That is exactly what happened this month. The stopgap law funding most of the government, the Continuing Appropriations and Extensions Act, 2027 (P.L. 119-103), ran only through Friday, December 11, 2026. The House passed a new stopgap, H.R. 1520, on December 9 by 344–74; the Senate cleared it late on December 11 by 82–14, hours before funding expired; and the President signed it on Saturday, December 12. There was no December shutdown. Most agencies are now funded through Friday, March 19, 2027.',
      'The December law also finished part of the job: two of the twelve annual appropriations bills — Legislative Branch and Military Construction / Veterans Affairs — received full-year fiscal 2027 funding. The other ten bills are running on the stopgap. This article explains what a continuing resolution does, how the December deal is structured, what happens if March 19 arrives with no new law, and why a CR, for all the drama around it, controls only a slice of the $1.31 trillion the government has already spent this fiscal year.',
    ],
    callout: {
      type: 'info',
      text: 'The current deadline is March 19, 2027 — not December 11, 2026. The December date was the old stopgap\'s expiry; H.R. 1520, signed December 12, moved it. Any coverage still counting down to December 11 is out of date.',
    },
  },
  {
    id: 'what-a-cr-actually-is',
    heading: 'What a Continuing Resolution Actually Is',
    paragraphs: [
      'Most federal agencies are funded one year at a time through twelve regular appropriations acts. The fiscal year begins on October 1, and in theory all twelve bills are law by then. In practice, that almost never happens: the Congressional Research Service counts only four fiscal years since FY1977 — FY1977, FY1989, FY1995, and FY1997 — in which every regular bill was enacted by October 1. The continuing resolution exists to bridge the gap between the calendar Congress is supposed to follow and the one it actually follows.',
      'A CR usually does not appropriate a specific dollar figure for each account. Instead it provides a "rate for operations": agencies may keep operating at the rate provided in the prior year\'s appropriations acts, under the prior year\'s terms and conditions, prorated for the period the CR covers. The current law does exactly this, pointing back to the fiscal 2026 appropriations acts. The Office of Management and Budget then apportions the money gradually over the CR\'s duration, so an agency cannot spend a full year\'s rate in the first month.',
      'Three other features matter. First, duration: a CR can last a single day or the rest of the fiscal year, and it ends early for any agency whose regular bill is enacted in the meantime. Second, no new starts: CR funds generally cannot be used for activities that were not funded in the prior year, so new programs wait. Third, anomalies: exceptions written into the CR that change the amount, duration, or purpose of funding for specific accounts where the flat prior-year rate would produce the wrong result — a program that needs to spend faster to maintain participation, for example. Anomalies are how Congress keeps control of the details even while funding by formula. It is also why "funded at FY2026 levels" always needs the word "mostly": the current law carries a list of exceptions and extensions alongside the flat rate.',
      'CRs are the norm, not the exception. Congress has enacted one or more in nearly every fiscal year since FY1977, and full-year CRs — stopgaps that end up funding most or all of the government for the entire year — were used for FY2007, FY2011, FY2013, and FY2025. The December 2026 law is a hybrid: a part-year CR for ten bills, stapled to two finished full-year bills. That structure is sometimes called a "minibus plus CR," and it is increasingly how Congress clears the easiest bills first while pushing the hardest ones to a later deadline.',
    ],
  },
  {
    id: 'the-december-2026-timeline',
    heading: 'December 2026: How the Deadline Moved',
    paragraphs: [
      'Fiscal 2027 began on October 1, 2026 with none of the twelve regular appropriations bills enacted, so the government opened the year on a stopgap: P.L. 119-103, the Continuing Appropriations and Extensions Act, 2027, funding agencies through December 11. That gave Congress ten weeks to finish the bills. It did not — by early December, the House had passed only a few of its bills and the Senate none — so the choice narrowed to another stopgap or a funding lapse.',
      'The endgame moved fast. On Wednesday, December 9, the House passed H.R. 1520 — the Further Continuing Appropriations, Legislative Branch, Military Construction and Veterans Affairs, and Extensions Act, 2027 — by 344–74, a lopsided bipartisan margin. On Friday, December 11, the last day of funding under the old law, the Senate agreed to the same text by 82–14. The President signed it the next day, Saturday, December 12. The law amends the September stopgap by striking the December 11 date and inserting March 19, 2027, so the same rate-for-operations formula now runs for roughly three more months.',
      'Counted in days, the stopgap structure of fiscal 2027 looks like this: the original CR covered 72 days (October 1 through December 11), the December extension adds 98 days (December 12 through March 19), and 195 days of the fiscal year — March 20 through September 30 — remain unfunded for the ten unfinished bills. In other words, when the new Congress convenes in January, more than half the fiscal year will still need either regular appropriations bills or yet another CR. The December deal did not solve the funding problem; it rescheduled it.',
    ],
    chart: {
      title: 'FY2027 Funding by Stopgap: Days Covered and Days Left',
      caption:
        'P.L. 119-103 funded agencies October 1–December 11, 2026 (72 days); H.R. 1520, signed December 12, 2026, extends continuing appropriations for the ten unfinished bills through March 19, 2027 (98 more days). March 20–September 30, 2027 (195 days) remains unfunded for those bills. Legislative Branch and Military Construction / Veterans Affairs are funded for the full year.',
      type: 'bar',
      unit: 'days',
      data: [
        { label: 'First CR (Oct 1–Dec 11)', value: 72 },
        { label: 'Extension (Dec 12–Mar 19)', value: 98 },
        { label: 'Still unfunded (Mar 20–Sep 30)', value: 195 },
      ],
    },
  },
  {
    id: 'two-done-ten-on-the-stopgap',
    heading: 'Two Bills Done, Ten on the Stopgap',
    paragraphs: [
      'H.R. 1520 contains two different kinds of funding. Divisions B and C enact full-year fiscal 2027 appropriations for the Legislative Branch — Congress itself and its support agencies — and for Military Construction and Veterans Affairs. Those agencies now know their budgets through September 30, 2027 and can plan, hire, and sign contracts accordingly. The other ten bills — including Defense, Labor–Health and Human Services–Education, and Homeland Security — run on continuing appropriations at mostly fiscal 2026 levels through March 19, 2027, or until their own bill is enacted, whichever comes first.',
      'It is worth being precise about what the stopgap does and does not control, because shutdown coverage often implies the whole federal budget is at stake. A CR provides discretionary appropriations authority — the roughly one-quarter of federal spending Congress votes on each year. It does not set total federal outlays. Social Security, Medicare, and Medicaid benefits flow under permanent law, and interest on the debt is paid regardless; none of those stop or start with a CR. This site\'s Treasury data puts fiscal 2027 outlays at $1,312.68 billion through November 30, 2026, against receipts of $726.04 billion — a deficit of $586.64 billion in the first two months alone. The stopgap fight is over the discretionary slice of that spending, not the whole $1.31 trillion.',
      'That distinction cuts both ways. A CR lapse would not stop Social Security checks or Medicare payments, which is why shutdowns are partial by design. But the discretionary slice is where the visible government lives — defense operations, border enforcement, national parks, federal courts, food inspection, air traffic control — so a lapse is immediately felt even though most dollars keep flowing. The mandatory-versus-discretionary split behind this is explained at /blog/what-is-mandatory-vs-discretionary-spending.',
    ],
    chart: {
      title: 'FY2027 So Far: Outlays, Receipts, Deficit ($B)',
      caption:
        'U.S. Treasury Monthly Treasury Statement, November 2026 (published December 10, 2026), fiscal year-to-date through November 30, 2026, via this site\'s MTS dataset. A continuing resolution controls discretionary appropriations authority only; it does not by itself set these totals, most of which are mandatory spending and interest.',
      type: 'bar',
      unit: '$B',
      data: [
        { label: 'Outlays (Oct–Nov)', value: 1312.68 },
        { label: 'Receipts (Oct–Nov)', value: 726.04 },
        { label: 'Deficit (Oct–Nov)', value: 586.64 },
      ],
    },
  },
  {
    id: 'what-happens-on-march-19',
    heading: 'What Happens If March 19 Passes With No Law',
    paragraphs: [
      'If March 19, 2027 ends without regular appropriations or another CR for the ten unfinished bills, those agencies enter a funding lapse — a partial shutdown. The legal trigger is the Antideficiency Act, which generally bars federal officials from obligating money Congress has not appropriated. Attorney General opinions in 1980 and 1981 interpreted the Act strictly: when appropriations lapse, agencies must shut down affected activities, with narrow exceptions for protecting human life and property and for constitutional functions.',
      'In practice, the workforce splits in two. Excepted employees — air traffic controllers, federal law enforcement, border personnel, VA hospital staff — keep working but are not paid until funding resumes. Non-excepted employees are furloughed: sent home, barred from working, and also unpaid during the lapse, though Congress has consistently provided retroactive back pay afterward. Because two bills are already funded for the full year, a March lapse would spare the legislative branch and veterans\' programs while closing or curtailing much of the rest — the definition of a partial shutdown.',
      'History says lapses are common and occasionally very long. The Congressional Research Service counts 21 funding gaps since FY1977, ranging from one day to 42 full days. The longest was the most recent: the fiscal 2026 gap that began October 1, 2025 and ran 42 full days before ending November 12, 2025. Before that came the 34-full-day partial shutdown of December 2018–January 2019, the 21-day shutdown of 1995–1996, and the 16-day shutdown of October 2013. That record is the real reason December\'s votes were so lopsided: both parties have fresh evidence of how long a lapse can last once it starts, and neither wanted another one over Christmas.',
    ],
    chart: {
      title: 'The Longest Federal Funding Gaps (full days)',
      caption:
        'Congressional Research Service, "Federal Funding Gaps: A Brief Overview" (RS20348, updated December 18, 2025): 21 funding gaps since FY1977, ranging from one day to 42 full days. The FY2026 gap (October 1–November 12, 2025) is the longest on record.',
      type: 'bar',
      unit: 'days',
      data: [
        { label: 'FY2026 (Oct–Nov 2025)', value: 42 },
        { label: 'FY2019 (Dec 2018–Jan 2019)', value: 34 },
        { label: 'FY1996 (Dec 1995–Jan 1996)', value: 21 },
        { label: 'FY2014 (Oct 2013)', value: 16 },
      ],
    },
  },
  {
    id: 'cr-vs-sequestration-vs-debt-ceiling',
    heading: 'CR vs. Sequestration vs. the Debt Ceiling',
    paragraphs: [
      'Three different budget mechanisms get blurred together in deadline coverage, and they do three different things. A continuing resolution is about permission to spend: without appropriations — regular or continuing — agencies have no legal authority to obligate money, and a lapse follows. Sequestration is about automatic cuts: when a budget law\'s limits are breached, a fixed percentage is cancelled from non-exempt accounts, as with the $38.24 billion mandatory sequester now in effect for fiscal 2027 (explained at /blog/what-is-sequestration). The debt ceiling is about borrowing: it limits how much the Treasury can borrow to pay for spending Congress has already authorized (explained at /blog/what-is-debt-ceiling).',
      'The distinctions matter because each failure looks different. A CR lapse closes offices and furloughs workers but does not change benefit formulas or the government\'s ability to pay its bondholders. Sequestration trims payments — Medicare providers, for instance, are paid 2% less — but keeps every agency open. A debt-ceiling breach would threaten default on obligations already incurred, which neither of the other two does. December\'s fight was purely the first kind: a spending-authority deadline, settled with a stopgap.',
      'What to watch next: the new Congress convenes January 3, 2027 with ten bills unfinished and about eleven weeks until March 19. Watch whether appropriators move the remaining bills as a package or in pieces, whether another CR is needed in March, and whether the final discretionary totals change from the fiscal 2026 rates the stopgap is holding. Meanwhile the underlying arithmetic keeps running — a $586.64 billion deficit in the first two months of the fiscal year — entirely unaffected by which stopgap is in force. The CR decides whether the government stays open. It does not decide what the government costs.',
    ],
  },
];

export const data: ArticleData = {
  slug: 'continuing-resolution-explained',
  title: 'Continuing Resolutions: How Shutdowns Are Avoided',
  description:
    'What is a continuing resolution? How the December 2026 stopgap (H.R. 1520) funds 10 of 12 bills through March 19, 2027 — and what happens if it lapses.',
  keyword: 'what is a continuing resolution',
  category: 'Explainers',
  datePublished: '2026-12-16',
  dateModified: '2026-12-16',
  readingTime: estimateReadingTime(sections),
  quickTakeaways: [
    {
      label: 'The current deadline',
      text: 'H.R. 1520, signed December 12, 2026, funds most agencies through March 19, 2027. The old December 11 deadline is gone — House 344–74 (Dec 9), Senate 82–14 (Dec 11).',
    },
    {
      label: '2 of 12 done',
      text: 'Legislative Branch and Military Construction / Veterans Affairs got full-year FY2027 funding. The other 10 bills run on the stopgap at mostly FY2026 levels.',
    },
    {
      label: 'What a CR controls',
      text: 'Discretionary appropriations authority only — about a quarter of federal spending. FY2027 outlays already total $1,312.68B through November 30, with a $586.64B deficit; a CR does not set those totals.',
    },
    {
      label: 'If March 19 lapses',
      text: 'A partial shutdown for the ten unfinished bills: excepted employees work without pay, others are furloughed. The longest funding gap on record ran 42 full days (Oct–Nov 2025).',
    },
  ],
  sections,
  faqs: [
    {
      question: 'What is a continuing resolution in simple terms?',
      answer:
        'A continuing resolution (CR) is a stopgap funding law. When Congress has not enacted the regular appropriations bills for the year, a CR keeps agencies operating, mostly at the prior year\'s funding levels and under the prior year\'s terms, until a stated date or until the regular bills pass. It buys time; it is not a full-year budget and generally bars new programs from starting.',
    },
    {
      question: 'When does the current continuing resolution expire?',
      answer:
        'March 19, 2027. The previous stopgap (P.L. 119-103) expired December 11, 2026, but H.R. 1520 — passed by the House 344–74 on December 9 and the Senate 82–14 on December 11, and signed December 12 — extended continuing appropriations for the ten unfinished FY2027 bills through March 19, 2027, or until each bill is enacted, whichever comes first.',
    },
    {
      question: 'Which agencies have full-year funding for FY2027?',
      answer:
        'Two of the twelve appropriations bills were enacted in full in H.R. 1520: Legislative Branch, and Military Construction / Veterans Affairs. Those agencies are funded through September 30, 2027. The other ten bills — including Defense and Homeland Security — are funded by the stopgap at mostly FY2026 levels through March 19, 2027.',
    },
    {
      question: 'What happens if a continuing resolution expires?',
      answer:
        'The affected agencies enter a funding lapse, commonly called a government shutdown. Under the Antideficiency Act, agencies cannot obligate money Congress has not appropriated, so non-excepted employees are furloughed and many services stop, while excepted employees — such as air traffic controllers and federal law enforcement — keep working without pay until funding resumes. Mandatory programs like Social Security and Medicare continue, since they do not depend on annual appropriations.',
    },
    {
      question: 'How is a continuing resolution different from sequestration and the debt ceiling?',
      answer:
        'They are three separate mechanisms. A CR provides permission to spend; without it, agencies shut down. Sequestration is an automatic percentage cut to non-exempt accounts when budget limits are breached — the FY2027 mandatory sequester cuts an estimated $38.24 billion, mostly from Medicare provider payments. The debt ceiling limits how much the Treasury may borrow to pay for spending already authorized. Only a debt-ceiling breach threatens default.',
    },
    {
      question: 'How often does Congress use continuing resolutions?',
      answer:
        'Almost every year. The Congressional Research Service counts only four fiscal years since FY1977 (FY1977, FY1989, FY1995, FY1997) in which all regular appropriations bills were enacted by October 1, and CRs have been enacted in nearly every other year — sometimes for the full year, as in FY2007, FY2011, FY2013, and FY2025. There have been 21 funding gaps since FY1977, the longest lasting 42 full days in October–November 2025.',
    },
  ],
  sources: [
    {
      name: 'The White House — "Congressional Bill H.R. 1520 Signed into Law" (December 12, 2026)',
      url: 'https://www.whitehouse.gov/briefings-statements/2026/12/congressional-bill-h-r-1520-signed-into-law/',
    },
    {
      name: 'National Association of Counties — "Congress passes CR and separate short-term bills to fund the government and delay OMB rule through Mar. 19" (December 2026)',
      url: 'https://www.naco.org/news/congress-passes-cr-and-separate-short-term-bills-fund-government-and-delay-omb-rule-through',
    },
    {
      name: 'Congressional Research Service — "Federal Funding Gaps: A Brief Overview" (RS20348, updated December 18, 2025)',
      url: 'https://www.congress.gov/crs_external_products/RS/PDF/RS20348/RS20348.46.pdf',
    },
    {
      name: 'Bipartisan Policy Center — "What You Need to Know About Continuing Resolutions"',
      url: 'https://bipartisanpolicy.org/explainer/what-to-know-about-continuing-resolutions/',
    },
  ],
  relatedSlugs: [
    'what-is-mandatory-vs-discretionary-spending',
    'what-is-sequestration',
    'what-is-debt-ceiling',
    'how-federal-budget-process-works',
  ],
};
