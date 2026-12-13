import type { ArticleData } from '../types';
import { estimateReadingTime } from '../types';

const sections: ArticleData['sections'] = [
  {
    id: 'the-30-second-version',
    heading: 'How the Treasury Borrows Money, in 30 Seconds',
    paragraphs: [
      'When the federal government spends more than it collects, the Treasury Department covers the gap by selling IOUs — Treasury bills, notes, and bonds — to investors at public auctions. The buyers lend the government money today; the government promises to pay interest along the way and return the principal on a fixed date. That is the whole mechanism. Everything else — auction calendars, quarterly refundings, yield curves — is detail about how often those IOUs are sold, how long they run, and what interest rate investors demand.',
      'The scale right now is enormous. The Treasury\'s Monthly Treasury Statement, published December 10, 2026, shows a deficit of $586.6 billion in the first two months of fiscal 2027 (October and November) — receipts of $726.0 billion against outlays of $1,312.7 billion, a gap 28.2% wider than the same two months a year earlier. Every dollar of that gap, plus every dollar of old debt coming due, has to be borrowed from someone. This week alone the Treasury sold $58 billion of 3-year notes at a high yield of 4.819%, $39 billion of reopened 10-year notes at 4.977%, and $22 billion of reopened 30-year bonds at 5.300%.',
      'This explainer walks through the borrowing machine piece by piece: what the Treasury sells, how the auctions set the interest rate, how much it plans to borrow this quarter and next, why short-term bills are doing an unusual share of the work, and what all of it costs. The deficit that makes the borrowing necessary is covered at /blog/federal-deficit-2026-how-big, and the legal ceiling on the total debt is at /blog/what-is-debt-ceiling.',
    ],
    callout: {
      type: 'info',
      text: 'The Treasury does not borrow from a bank and does not print money. It sells securities to investors — pension funds, banks, money market funds, foreign governments, and individuals — who compete at auction to lend at the lowest yield they will accept.',
    },
  },
  {
    id: 'why-treasury-borrows',
    heading: 'Why the Treasury Has to Borrow at All',
    paragraphs: [
      'The federal government runs a deficit whenever outlays exceed receipts, and the Treasury must finance that deficit in cash. In fiscal 2026, which ended September 30, 2026, outlays were $7,395.8 billion and receipts were $5,403.3 billion, leaving a deficit of $1,992.5 billion, according to the Monthly Treasury Statement figures in this site\'s dataset. That $2 trillion gap did not sit on a credit card; it was borrowed, auction by auction, over the course of the year.',
      'Fiscal 2027 is starting the same way, only faster. Through November 30, 2026, the deficit totaled $586.6 billion — already 29% of the entire fiscal 2026 deficit in just two months. For every dollar of revenue collected so far this fiscal year, the government has spent about $1.81. November alone ran a $182.6 billion deficit, on receipts of $357.1 billion and outlays of $539.7 billion. One caveat: November 1, 2026 fell on a weekend, so some early-November payments were pulled into October, which flatters November and inflates October. The two-month total is the cleaner number, and it is the one the Treasury has to finance.',
      'Borrowing needs are actually larger than the deficit. The Treasury also has to repay securities as they mature — rolling old debt into new debt — and it keeps a cash balance on hand to pay bills between tax deadlines. So gross issuance in any quarter is many times the net new borrowing. The Treasury estimated it would borrow $618 billion in net marketable debt from October through December 2026, assuming an $850 billion cash balance at year-end, and expects to borrow $800 billion from January through March 2027. Those are net figures; the auctions themselves sell far more, because maturing securities must be refinanced on top.',
    ],
    chart: {
      title: 'FY2027 So Far: Receipts, Outlays, and the Gap ($B)',
      caption:
        'U.S. Treasury Monthly Treasury Statement, November 2026 (published December 10, 2026), via this site\'s MTS dataset. Fiscal year to date through November 30, 2026: receipts $726.0B, outlays $1,312.7B, deficit $586.6B — 28.2% wider than the $457.6B deficit in the same two months of FY2026.',
      type: 'bar',
      unit: '$B',
      data: [
        { label: 'Receipts', value: 726.0 },
        { label: 'Outlays', value: 1312.7 },
        { label: 'Deficit to finance', value: 586.6 },
      ],
    },
  },
  {
    id: 'what-treasury-sells',
    heading: 'What the Treasury Sells: Bills, Notes, and Bonds',
    paragraphs: [
      'The Treasury sells five types of marketable securities, distinguished mainly by how long the loan lasts. Treasury bills are the shortest: 4, 6, 8, 13, 17, 26, or 52 weeks. Bills pay no coupon. Instead they are sold at a discount to face value and repaid at full face value at maturity — buy a $1,000 bill for less than $1,000, get $1,000 back, and the difference is your interest. Bills are auctioned every week, which makes them the Treasury\'s flexible tool for raising or lowering borrowing quickly.',
      'Treasury notes run 2, 3, 5, 7, or 10 years, and Treasury bonds run 20 or 30 years. Notes and bonds work like a classic loan: a fixed interest rate set at auction, paid every six months, with the principal returned at maturity. The two smaller categories are Treasury Inflation-Protected Securities (TIPS), sold for 5, 10, and 30 years, whose principal rises with consumer-price inflation so the return is protected in real terms; and floating rate notes, 2-year securities whose interest rate resets weekly in line with the 13-week bill rate.',
      'All five can be bought in amounts as small as $100, in $100 steps, and interest is exempt from state and local income tax (though not federal tax). Individuals can buy at auction through TreasuryDirect with no fees, placing noncompetitive bids that accept whatever yield the auction produces — the same yield the largest institutions get. The noncompetitive limit is $10 million per auction, which tells you something about who the typical bidder is: most of the money comes from institutions bidding competitively, naming the yield they require.',
    ],
    bullets: [
      'Bills: 4 to 52 weeks, no coupon, sold at a discount — the flexible, weekly borrowing tool.',
      'Notes: 2, 3, 5, 7, and 10 years, fixed interest every six months.',
      'Bonds: 20 and 30 years, fixed interest every six months — the longest lock-in.',
      'TIPS: 5, 10, and 30 years, principal adjusted for inflation.',
      'Floating rate notes: 2 years, rate resets weekly with the 13-week bill.',
    ],
  },
  {
    id: 'how-auctions-work',
    heading: 'How an Auction Sets the Interest Rate',
    paragraphs: [
      'The Treasury does not set the interest rate on its debt; the market does, at auction. Each sale is announced days in advance with the amount and maturity. Bidders then submit either competitive bids, naming the yield they will accept, or noncompetitive bids, accepting the auction result. Noncompetitive bids are filled first. Competitive bids are then accepted from the lowest yield upward until the offering is covered. The highest accepted yield — the high yield, or stop-out — becomes the rate for the entire issue. Since 1998 every Treasury auction has been single-price: everyone who wins pays the same price, set by that stop-out yield, even if they bid lower.',
      'This week\'s auctions show the machine in motion. The Treasury sold $58 billion of 3-year notes at a high yield of 4.819%, $39 billion of reopened 10-year notes at 4.977%, and $22 billion of reopened 30-year bonds at 5.300%, with the 30-year drawing a bid-to-cover ratio of 2.57 — meaning investors bid for $2.57 for every $1 sold. A reopening, by the way, is not a new security: it sells more of an existing note or bond with the same maturity date and coupon, which keeps individual issues large and easy to trade. December\'s 10-year and 30-year sales are reopenings, which is why they are smaller ($39 billion and $22 billion) than November\'s new issues ($42 billion and $25 billion).',
      'The pattern of yields across maturities — the yield curve — is the price of time. This week investors demanded about 4.82% to lend for 3 years, 4.98% for 10 years, and 5.30% for 30 years. Longer loans carry more risk that inflation or rates move against the lender, so they usually cost more. For the Treasury, the choice of maturity is a trade-off: borrow short and the rate may be lower today but must be refinanced soon at whatever rate prevails then; borrow long and the rate is locked in for decades, for better or worse.',
    ],
    chart: {
      title: 'This Week\'s Treasury Auctions: Amount Sold ($B)',
      caption:
        'Treasury auctions in the week of December 7, 2026: $58B of 3-year notes at a 4.819% high yield, $39B of reopened 10-year notes at 4.977%, and $22B of reopened 30-year bonds at 5.300% (bid-to-cover 2.57). Auction sizes per the Treasury\'s November 4, 2026 quarterly refunding statement.',
      type: 'bar',
      unit: '$B',
      data: [
        { label: '3-year notes (4.819%)', value: 58 },
        { label: '10-year notes (4.977%)', value: 39 },
        { label: '30-year bonds (5.300%)', value: 22 },
      ],
    },
  },
  {
    id: 'quarterly-refunding',
    heading: 'The Quarterly Refunding: Borrowing on a Schedule',
    paragraphs: [
      'Four times a year — February, May, August, and November — the Treasury publishes its borrowing plan in a quarterly refunding statement. The most recent one, on November 4, 2026, offered $125 billion of securities ($58 billion of 3-year notes, $42 billion of 10-year notes, $25 billion of 30-year bonds) to refund approximately $97 billion of notes and bonds maturing November 15, raising about $28 billion of new cash. The rest of the quarter\'s financing comes from weekly bill auctions, cash management bills, and the regular monthly note, bond, TIPS, and floating-rate-note auctions.',
      'The headline of the November statement was what did not change: the Treasury kept nominal coupon auction sizes unchanged and said it anticipates maintaining them "for the next several quarters." In December that means $69 billion of 2-year notes, $58 billion of 3-year, $70 billion of 5-year, $44 billion of 7-year, $39 billion of 10-year, $13 billion of 20-year bonds, $22 billion of 30-year bonds, and $28 billion of 2-year floating rate notes, plus a $24 billion 5-year TIPS reopening. Regular, predictable issuance is deliberate policy: investors pay more (accept lower yields) when they know exactly what is coming, so surprise is expensive.',
      'But if coupon sizes are frozen while the deficit grows, the extra borrowing has to go somewhere — and it goes into bills. Bills were 23.4% of marketable Treasury debt at the end of November 2026, about $7.6 trillion, the highest share since January 2021 and above the roughly 20% average the Treasury Borrowing Advisory Committee has recommended over time. Treasury estimates imply about $332 billion of additional bill issuance from October through December 2026 alone, roughly half of net issuance. Borrowing short is cheaper when short rates sit below long rates, but it means more debt must be rolled over more often — the refinancing risk the long end exists to avoid.',
    ],
    chart: {
      title: 'December 2026 Coupon Auction Sizes ($B)',
      caption:
        'U.S. Department of the Treasury, Quarterly Refunding Statement, November 4, 2026. Coupon and floating-rate-note sizes held unchanged, with guidance to maintain them for the next several quarters; the balance of financing comes from weekly bill auctions.',
      type: 'bar',
      unit: '$B',
      data: [
        { label: '2-year', value: 69 },
        { label: '3-year', value: 58 },
        { label: '5-year', value: 70 },
        { label: '7-year', value: 44 },
        { label: '10-year', value: 39 },
        { label: '20-year', value: 13 },
        { label: '30-year', value: 22 },
        { label: '2-yr FRN', value: 28 },
      ],
    },
  },
  {
    id: 'who-holds-the-debt',
    heading: 'Who Ends Up Holding the Debt',
    paragraphs: [
      'All this borrowing accumulates into the national debt. On December 10, 2026, total public debt outstanding was $40.81 trillion, according to the Treasury\'s Debt to the Penny data. Of that, $33.04 trillion is debt held by the public — the marketable securities sold at auction to investors, banks, pension and money market funds, foreign governments, and the Federal Reserve. The remaining $7.77 trillion is intragovernmental debt: money the government owes to its own trust funds, above all Social Security, which by law invests its surpluses in special Treasury securities that never go to auction.',
      'The distinction matters for interest costs. Debt held by the public must be sold to investors who demand a market yield; intragovernmental debt earns a rate set by formula. The average interest rate on the Treasury\'s interest-bearing debt was 3.627% at the end of November 2026, up from 3.348% a year earlier — the whole stock of debt is gradually repricing toward today\'s higher auction yields as old, cheap securities mature and are refinanced. That slow repricing is why interest costs keep rising even when the deficit is flat.',
      'And the interest bill is now one of the largest lines in the budget. Net interest cost $210.2 billion in the first two months of fiscal 2027 — more than national defense ($205.6 billion) and Medicare ($201.1 billion) over the same period, second only to Social Security ($284.8 billion), per the Monthly Treasury Statement data in this site\'s dataset. In fiscal 2026 net interest totaled about $1,051.8 billion, more than defense. Every auction described in this article adds to that line: borrowing is not free, and at 5.300% for 30 years, this week\'s bond sale commits taxpayers to roughly $1.17 billion a year in interest on that one issue until 2056.',
    ],
    chart: {
      title: 'The $40.81 Trillion Debt: Who Holds It ($T)',
      caption:
        'U.S. Treasury, Debt to the Penny, December 10, 2026: total public debt outstanding $40.81 trillion — $33.04 trillion held by the public (sold at auction to investors) and $7.77 trillion intragovernmental (owed to federal trust funds such as Social Security).',
      type: 'bar',
      unit: '$T',
      data: [
        { label: 'Held by the public', value: 33.04 },
        { label: 'Intragovernmental', value: 7.77 },
      ],
    },
  },
  {
    id: 'what-to-watch',
    heading: 'What to Watch Next',
    paragraphs: [
      'Three dates frame the next few months of Treasury borrowing. First, the December Monthly Treasury Statement, scheduled for January 13, 2027, will show whether the deficit pace of October and November — $586.6 billion in two months — was timing noise or the start of another $2 trillion year. Second, the January-to-March quarter is expected to require $800 billion of net borrowing, the heaviest quarter in the Treasury\'s current forecast, against $618 billion this quarter. Third, the next quarterly refunding statement arrives in early February 2027, when the Treasury will either renew its "next several quarters" guidance on coupon sizes or start raising them — the decision that determines whether bills keep absorbing half of new borrowing.',
      'The deeper question is the mix. A bill share of 23.4% of marketable debt, the highest since January 2021, is not a crisis — demand for bills from money market funds is strong, and the Treasury says it is monitoring that demand. But every dollar borrowed in bills is a dollar that must be refinanced within a year, at rates nobody can forecast. The 30-year bond sold this week at 5.300% will not need refinancing until 2056; the 4-week bill sold the same week comes due before the next Monthly Treasury Statement. How the Treasury balances those two extremes — cheap and flexible versus locked-in and certain — is, in the end, what "how the Treasury borrows money" really means.',
    ],
  },
];

export const data: ArticleData = {
  slug: 'how-does-treasury-borrow-money',
  title: 'How the Treasury Borrows Money: Bills, Notes, Bonds',
  description:
    'How does the US Treasury borrow money? Bills, notes and bonds sold at auction — this week\'s $58B, $39B and $22B sales, the $586.6B deficit behind them, and why bills are 23.4% of the debt.',
  keyword: 'how does the us treasury borrow money',
  category: 'Explainers',
  datePublished: '2026-12-13',
  dateModified: '2026-12-13',
  readingTime: estimateReadingTime(sections),
  quickTakeaways: [
    {
      label: 'The mechanism',
      text: 'The Treasury covers the deficit by auctioning bills (4–52 weeks), notes (2–10 years), and bonds (20–30 years) to investors. The market sets the rate: the highest accepted yield becomes the rate for the whole issue.',
    },
    {
      label: 'This week\'s sales',
      text: '$58 billion of 3-year notes at 4.819%, $39 billion of reopened 10-year notes at 4.977%, and $22 billion of reopened 30-year bonds at 5.300% — financing a deficit already at $586.6 billion two months into FY2027.',
    },
    {
      label: 'Bills doing the work',
      text: 'Coupon auction sizes are frozen "for the next several quarters" (Nov 4 refunding), so bills absorb the growth: 23.4% of marketable debt (~$7.6 trillion) at end-November, the highest since January 2021.',
    },
    {
      label: 'The cost',
      text: 'Total debt was $40.81 trillion on December 10, 2026 ($33.04T held by the public). Net interest ran $210.2 billion in two months — more than defense ($205.6B), second only to Social Security.',
    },
  ],
  sections,
  faqs: [
    {
      question: 'How does the US Treasury borrow money?',
      answer:
        'By selling marketable securities — Treasury bills, notes, bonds, TIPS, and floating rate notes — at regular public auctions. Investors bid the yield they will accept; noncompetitive bids are filled first, then competitive bids from the lowest yield upward, and the highest accepted yield (the high yield) sets the rate for the entire issue. The proceeds cover the budget deficit, refinance maturing securities, and maintain the Treasury\'s cash balance.',
    },
    {
      question: 'What is the difference between Treasury bills, notes, and bonds?',
      answer:
        'Maturity and how interest is paid. Bills run 4, 6, 8, 13, 17, 26, or 52 weeks, pay no coupon, and are sold at a discount to face value. Notes run 2, 3, 5, 7, or 10 years and bonds run 20 or 30 years; both pay a fixed interest rate every six months and return principal at maturity. TIPS (5, 10, 30 years) adjust principal for inflation, and 2-year floating rate notes reset their rate weekly.',
    },
    {
      question: 'How much is the Treasury borrowing right now?',
      answer:
        'The Treasury estimated $618 billion of net marketable borrowing from October through December 2026 and expects $800 billion from January through March 2027. Gross auction volume is far larger because maturing securities must also be refinanced. The borrowing finances a deficit that reached $586.6 billion in the first two months of fiscal 2027 (receipts $726.0 billion, outlays $1,312.7 billion), 28.2% wider than a year earlier.',
    },
    {
      question: 'Can individuals buy Treasury securities?',
      answer:
        'Yes. Anyone can buy at auction through TreasuryDirect with no fees, in amounts from $100 in $100 steps, placing noncompetitive bids that receive the same yield as institutional winners. Noncompetitive bids are limited to $10 million per auction. Securities can also be bought and sold in the secondary market through brokers. Interest is exempt from state and local income tax.',
    },
    {
      question: 'Why is so much borrowing done in short-term bills?',
      answer:
        'Because the Treasury froze note and bond auction sizes in its November 4, 2026 quarterly refunding statement and guided that they will stay unchanged "for the next several quarters," the growth in borrowing falls on bills. Bills reached 23.4% of marketable debt (about $7.6 trillion) at the end of November 2026, the highest share since January 2021. Bills are flexible and currently cheaper than long bonds, but they must be refinanced within a year at unknown future rates.',
    },
    {
      question: 'How much interest does all this borrowing cost?',
      answer:
        'Net interest was $210.2 billion in the first two months of fiscal 2027 — more than national defense ($205.6 billion) and Medicare ($201.1 billion), second only to Social Security ($284.8 billion). The average interest rate on the Treasury\'s interest-bearing debt was 3.627% at the end of November 2026, up from 3.348% a year earlier, as maturing low-rate debt is refinanced at today\'s higher auction yields.',
    },
  ],
  sources: [
    {
      name: 'U.S. Department of the Treasury — Quarterly Refunding Statement (November 4, 2026)',
      url: 'https://home.treasury.gov/news/press-releases/sb0678',
    },
    {
      name: 'TreasuryDirect — FAQs about Treasury Marketable Securities',
      url: 'https://www.treasurydirect.gov/help-center/faqs/marketable-faqs',
    },
    {
      name: 'TreasuryDirect — When Auctions Happen (Schedules)',
      url: 'https://www.treasurydirect.gov/auctions/when-auctions-happen',
    },
    {
      name: 'U.S. Congress Joint Economic Committee — Monthly Fiscal Update: November 2026 deficit (December 2026)',
      url: 'https://www.jec.senate.gov/posts_rep/november-ends-with-183-billion-deficit-with-587-deficit-for-fy2027-to-date/',
    },
  ],
  relatedSlugs: [
    'what-is-debt-ceiling',
    'deficit-vs-debt-vs-interest-explained',
    'federal-deficit-2026-how-big',
    'us-debt-interest-vs-defense-spending',
  ],
};
