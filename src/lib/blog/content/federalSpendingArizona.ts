import type { ArticleData } from '../types';
import { estimateReadingTime } from '../types';

const sections: ArticleData['sections'] = [
  {
    id: 'the-big-picture',
    heading: "Arizona's $43.84 Billion Federal Footprint",
    paragraphs: [
      "On November 30, 2026, U.S. Customs and Border Protection issued three design-build delivery orders worth a combined $457.3 million for new Border Patrol stations at Three Points, Casa Grande, and Sonoita, Arizona — the largest single day of federal contract awards in the country that week, and the news hook for this article. Hensel Phelps took the largest share, $185.9 million for the Three Points station; Walsh Federal won $158.8 million for Casa Grande; BL Harbert International won $112.7 million for Sonoita. All three orders run through September 1, 2029, and all three show $0 outlayed so far — the money is obligated, the stations are not yet built, and the spending will arrive over the next three years. This article follows the federal money through the border stations, the missile factories in Tucson, the retirement checks, the Medicaid program, the shrinking river, and the public lands.",
      "Our modeled figures put total federal spending flowing into Arizona at about $43.84 billion on a fiscal 2026 basis — roughly 0.59 percent of the $7.396 trillion national total, spread across 7.43 million Arizona residents at about $5,900 per resident. The mix is contract-heavy in the model, at $24.11 billion in prime contracts (55 percent), $15.35 billion in grants and assistance (35 percent), and $4.38 billion in other federal awards (10 percent). That profile reflects what Arizona is for the federal government: a border-and-defense state where Raytheon builds missiles and the Defense Department buys three-quarters of everything, a retirement state where more than one Arizonan in five draws Social Security, a health-care state where AHCCCS covers about one resident in four, a desert state whose water is allocated by federal decision, and a public-lands state where the federal government owns more than a third of the ground. See the state breakdown at /states/arizona and the full national picture at /spending-breakdown.",
      "An important honesty note before we go further: state-level figures are modeled estimates for comparison, not audited award records. They show the order of magnitude and the composition of the federal footprint; they are not a cash register. And Arizona exposes the model's limits immediately, in the same way Illinois, Ohio, Pennsylvania, Georgia, North Carolina, Michigan, Washington, Massachusetts, and Colorado did. Social Security paid Arizona residents $36.75 billion in 2025, and the federal share of the state's Medicaid program was $15.12 billion in fiscal year 2024 — $51.87 billion combined, already about $8 billion more than the entire $43.84 billion modeled total, before a single dollar of defense contracts, research grants, or transit money is counted. The real federal flow into Arizona is far larger: USAspending.gov data puts federal contract obligations for work performed in Arizona at $34.73 billion in fiscal 2026 alone, or $4,856 per resident. Treat the $43.84 billion as a floor and a comparison tool, not a ceiling. Where a figure comes from the Treasury's Monthly Treasury Statement (MTS), it is labeled FY2026 final — October 1, 2025 through September 30, 2026. One distinction to keep straight throughout this article: a contract ceiling or total award value is the maximum that may be ordered, not money paid — and a task order's headline value is not the amount obligated at award.",
    ],
    callout: {
      type: 'info',
      text: 'All FY2026 figures are finals from the September 2026 Monthly Treasury Statement (published October 16, 2026): $7.396 trillion in outlays, $5.403 trillion in receipts, a $1.992 trillion deficit. The CBO summary released November 9, 2026 confirms the same totals. The October 2026 deficit — the first month of FY2027 — was $404 billion by the Treasury\'s own statement, released November 12, a record for the month. Federal funding runs out on December 11, 2026, when the stopgap signed in September expires — four days from this article\'s publication. The November MTS is expected around December 10.',
    },
    chart: {
      title: 'How Federal Money Reaches Arizona, FY2026 Basis ($B)',
      caption:
        'Modeled estimates from the site\'s Arizona state page (usaspending.us/states/arizona), FY2026 basis. The model splits the total 55/35/10 across contracts, grants, and other awards — but as the rest of this article shows, the real award total is far larger than the modeled figure.',
      type: 'bar',
      unit: '$B',
      data: [
        { label: 'Prime contracts', value: 24.11 },
        { label: 'Grants & assistance', value: 15.35 },
        { label: 'Other federal awards', value: 4.38 },
      ],
    },
  },
  {
    id: 'border-stations',
    heading: 'Three New Border Patrol Stations in One Day',
    paragraphs: [
      "The three stations are the week's biggest federal construction story, and the details are unusually complete. Each order is a firm-fixed-price design-build delivery order under a separate parent indefinite-delivery, indefinite-quantity (IDIQ) contract, each competed under full and open competition, and each with a near-identical scope statement: design and build a Border Patrol station. Hensel Phelps Construction Co., based in Greeley, Colorado, holds order 70B01C27F00000003 for the Three Points station at $185,861,990, competed with three offers, place of performance in Pima County. Walsh Federal LLC holds order 70B01C27F00000033 for the Casa Grande station at $158,773,670, with four offers, in Pinal County. BL Harbert International LLC holds order 70B01C27F00000004 for the Sonoita station at $112,667,733. All three started November 30, 2026, and end September 1, 2029.",
      "The Three Points project has the most public detail so far. In September 2026, KOLD 13 News in Tucson reported that CBP planned to build the station in Pima County along State Route 86, to accommodate additional agents, increase arrests of people entering illegally, and stop human and drug trafficking. The November 30 order puts a builder and a price on the project KOLD described — but the public records reviewed so far do not say whether the environmental assessment has been finalized or when construction will start on site. And the $457.3 million is an obligation, not a payment: $0 has been outlayed on any of the three orders, so the cash will follow appropriations releases and construction progress over the next three years, and the awards are exposed to continuing-resolution timing while federal funding is set to expire on December 11.",
      "The stations are not the only border construction in Arizona. Fisher Sand & Gravel Co. holds a $2.83 billion total award value from Customs and Border Protection to construct vertical border barrier, awarded December 17, 2025 and running through August 31, 2028 — the largest single border-construction award in the state. And Homeland Security is the second-largest buyer of contract work in Arizona overall: the department obligated $6.45 billion in the state in fiscal 2026, 18.6 percent of all Arizona contract obligations, behind only the Defense Department's $26.14 billion. The border is not a side story in Arizona's federal economy. It is the second-largest line in it.",
    ],
    chart: {
      title: 'The Three Border Patrol Station Awards, November 30, 2026 ($M)',
      caption:
        'Design-build delivery orders issued by U.S. Customs and Border Protection on November 30, 2026, for a combined $457.3 million. All three run through September 1, 2029, and all three show $0 outlayed so far. Source: USAspending.gov award records, via GovConFeed and DKA.',
      type: 'bar',
      unit: '$M',
      data: [
        { label: 'Three Points (Hensel Phelps)', value: 185.86 },
        { label: 'Casa Grande (Walsh Federal)', value: 158.77 },
        { label: 'Sonoita (BL Harbert)', value: 112.67 },
      ],
    },
  },
  {
    id: 'defense-contracts',
    heading: 'Tucson Builds the Missiles',
    paragraphs: [
      "Federal contract obligations for work performed in Arizona totaled $34.73 billion in fiscal 2026 across 19,915 awards — $4,856 per resident, the fifth-highest total of any state or territory — and the Department of Defense accounted for $26.14 billion of it, 75.3 percent. The largest contractor in the state is Raytheon, at $11.24 billion in fiscal 2026 obligations — 32.4 percent of all contract money in Arizona — followed by TriWest Healthcare Alliance at $5.55 billion, Boeing at $4.78 billion, and Fisher Sand & Gravel at $4.51 billion. The biggest awards with work in the state are the ones that define Arizona's defense economy: TriWest's $9.23 billion TRICARE managed care support contract for the West Region, Boeing's $7.47 billion advance procurement for AH-64E Apache remanufactured helicopters, Raytheon's $3.38 billion AMRAAM Lots 39–40 award from July 2025, and Raytheon's $3.31 billion SM-3 Block IIA award. Those are total award values across the life of each contract, not single-year spending — the distinction this article promised to keep straight. Nationally, defense totaled $965.2 billion in FY2026 finals. Full category data: /categories/defense-military.",
      "The autumn of 2026 added two more ceilings to Tucson's order book, and both need the same careful reading. On September 25, 2026, the Department of War awarded Raytheon a five-year multi-year contract, with two option years, valued at up to $20.7 billion to produce Advanced Medium-Range Air-to-Air Missiles (AMRAAM) — announced September 28 as part of the department's Arsenal of Freedom push. It is the largest AMRAAM procurement in the missile's four-decade history, nearly six times the previous record, a $3.5 billion award in July 2025. But $20.7 billion is a ceiling, not money spent: only about $154.3 million in foreign military sales funds and about $85,715 in fiscal 2026 Air Force weapons procurement funds — roughly $154.4 million, or 0.75 percent of the ceiling — were obligated at award. The contract, covering AMRAAM Production Lots 41 through 47 and running through June 30, 2033, is sole-source and partly undefinitized, which lets work begin before final prices are agreed. It follows a February 4, 2026 framework agreement under which Raytheon committed to produce at least 1,900 AMRAAMs a year, and Congress has not yet appropriated the money for the full commitment — Reuters called the award provisional. All production runs through Tucson.",
      "Two weeks later came the second ceiling. On October 8, 2026, the Missile Defense Agency awarded Raytheon a five-year contract, with two option years, valued at up to $6.3 billion for the production and sustainment of Standard Missile-3 Block IB (SM-3 IB) interceptors — the Navy's ballistic-missile defense interceptor, built to destroy short- to intermediate-range ballistic missiles in flight. The base value is about $4.4 billion, with nearly $2 billion in options, running through October 31, 2034, with production primarily in Tucson and Huntsville, Alabama. As with AMRAAM, the ceiling is not the spend: the announcement sets no missile quantity, and the amount the government ultimately obligates depends on future appropriations. Together, the two ceilings put up to $27 billion of missile production on Tucson's books in the space of two weeks — and both are promises about the future, not checks already written. The Apache side of the story is just as large: Boeing's Arizona work includes a $3.48 billion full-rate production award for Apache Lots 12 through 15 and a $2.30 billion award for new-build AH-64E helicopters for foreign military sale customers — 96 for Poland, two for Egypt, eight for Kuwait.",
    ],
    chart: {
      title: 'Federal Contract Obligations in Arizona by Agency, FY2026 ($B)',
      caption:
        'Contract obligations for work performed in Arizona, fiscal year 2026 (October 1, 2025 to September 30, 2026), from USAspending.gov data. Defense is 75.3% of the total; Homeland Security is 18.6%. Source: uxcontract.com state profile.',
      type: 'bar',
      unit: '$B',
      data: [
        { label: 'Department of Defense', value: 26.14 },
        { label: 'Homeland Security', value: 6.45 },
        { label: 'General Services Admin.', value: 0.63 },
        { label: 'Veterans Affairs', value: 0.44 },
        { label: 'Department of the Interior', value: 0.33 },
      ],
    },
  },
  {
    id: 'retirees',
    heading: '1.58 Million Retirement Checks',
    paragraphs: [
      "The single largest federal flow into Arizona is also the quietest: retirement checks — and Arizona's is one of the biggest caseloads in the country. As of December 2025, 1,576,812 Arizona residents received Social Security benefits, according to the Social Security Administration — 1,255,039 retired workers, 126,749 disabled workers, 77,709 widow(er)s and parents, 42,194 spouses, and 75,121 children. The agency paid them a combined $3.13 billion per month, and $36.75 billion in total benefits across calendar year 2025 — $30.18 billion in retirement benefits, $3.65 billion to survivors, and $2.92 billion in disability. That is 21.2 percent of everyone who lives in the state. Nationally, Social Security is the largest federal outlay by far — $1,667.1 billion in FY2026 finals — and Arizona absorbs about 2.2 percent of it. Category detail: /categories/social-security-spending.",
      "Arizona's checks run a little larger than most states': the average retired worker in Arizona received $2,111.91 a month in December 2025, against a national average of $2,071.30 — the 21st-highest average in the country — reflecting a lifetime of covered earnings in the state's economy. The 2.8 percent cost-of-living adjustment for 2026 added about $59 a month to the average check, and the adjustment for 2027 is bigger still: on October 14, 2026, the Social Security Administration announced a 3.6 percent COLA for 2027 — the fifth-largest in 35 years — worth about $75 a month to the average retired worker nationally, and about $76 a month to the average Arizona retiree, taking the state average to roughly $2,188 from January 2027. On top of the retirement program, 112,755 Arizona residents received federally administered Supplemental Security Income payments in December 2025, totaling $84.8 million for the month — the safety net underneath the safety net.",
      "That caseload is the point. Arizona is slightly older than the national average on Social Security — 21.2 percent of residents receive benefits, against about 20.7 percent nationally — which is exactly why the modeled total still undershoots so badly: add Medicaid's $15.12 billion federal share and the two biggest programs alone exceed the model by about $8 billion before a single dollar of defense contracts, research grants, or transit money is counted. The retirement engine is not a quirk of Arizona's federal story; it is the foundation, and it keeps growing as retirees keep moving to the desert — which means the gap between what the model says Arizona gets and what it actually gets will only widen.",
    ],
  },
  {
    id: 'health-medicaid',
    heading: 'AHCCCS: $15.1 Billion Federal, and a $42.6 Billion Cut Coming',
    paragraphs: [
      "The largest health program in Arizona is also the one facing the largest federal change. AHCCCS — the Arizona Health Care Cost Containment System, the state's Medicaid program — spent a combined $19.97 billion in state and federal money in fiscal year 2024, with the federal government covering 76 percent, about $15.12 billion, and the state covering $4.84 billion. Just under 1.8 million residents rely on it as of April 2026, roughly one Arizonan in four, and about 84 percent of them get their care through private managed-care plans. Arizona's federal matching rate is 63.81 percent for fiscal year 2027, down from 64.34 percent in fiscal 2026 and 64.89 percent in fiscal 2025 — the federal share is already drifting down before the big cuts arrive. It is the second-biggest reason the modeled state total undershoots: one program's federal share is more than a third of the entire modeled footprint. Category detail: /categories/medicaid-spending.",
      "The 2025 reconciliation law (H.R. 1) is about to shrink that share sharply, and Arizona is among the hardest-hit states. RAND's state-level analysis, revised in June 2026, estimates the law will cut Arizona's total Medicaid funds by $42.6 billion over 2025–2034 — an 18.9 percent reduction, one of the three largest percentage cuts in the country, alongside Iowa and Nevada — and leave 327,400 fewer people enrolled in 2034. State officials put the federal-only reduction at about $34 billion over the decade, and the University of Arizona's rural health center has warned the changes could leave as many as 400,000 Arizonans uninsured. The biggest single driver is the law's squeeze on state-directed payments to hospitals: KFF estimates $3.0 billion of Arizona's federal Medicaid payments for hospital services would exceed the law's new limits once fully implemented. The eligibility changes arrive first: from January 1, 2027, expansion adults aged 19 to 64 must work, volunteer, or attend school at least 80 hours a month — about 398,615 Arizonans in the Proposition 204 and Adult Expansion groups, as of AHCCCS's November 2026 enrollment report — with eligibility checks every six months and shorter retroactive coverage. CMS is allowing states to delay enforcement by up to six months, but it is not yet clear whether Arizona will take the delay.",
      "Against that squeeze, the state's rural-health program looks small but telling. On November 9, 2026, the Centers for Medicare & Medicaid Services awarded Arizona $165,014,474 for year two of the Rural Health Transformation Program — $165.0 million, down $1,974,482, or 1.18 percent, from $166,988,956 in year one, when Arizona ranked 45th of 50 states. The program, run by AHCCCS with the state health department and the Office of Economic Opportunity, funds four initiatives — workforce training, priority health needs, access to care, and the financial resilience of rural providers — across the seven fully rural counties (Apache, Gila, Graham, Greenlee, La Paz, Navajo, and Santa Cruz) and the rural-designated areas inside the state's other eight counties. The two years together total $332.0 million. The $165.0 million rural-health award and the $42.6 billion Medicaid cut are the same story told twice: Washington is sending targeted grants to rural Arizona while the entitlement that pays for most of its care gets harder to keep.",
    ],
    callout: {
      type: 'warning',
      text: 'Medicaid figures mix vintages: the $15.12 billion federal share is FY2024 (KFF, from CMS data), while enrollment of just under 1.8 million is April 2026 and the $42.6 billion cut estimate is RAND\'s June 2026 revision. The $20.4 billion combined figure from USAFacts (MACPAC, including administration) is slightly higher than KFF\'s $19.97 billion benefits total — the two measure different scopes. Treat the $15.12 billion as the most recent published federal-only figure, not a fiscal 2026 final.',
    },
  },
  {
    id: 'water-and-lands',
    heading: 'Less River, More Federal Land — and the Steepest SNAP Drop in America',
    paragraphs: [
      "Arizona's water is allocated by federal decision, and the latest decision is the biggest cut the state has ever taken. On August 21, 2026, the Department of the Interior signed a Record of Decision adopting a new operating framework for Lake Powell and Lake Mead through 2036, with binding operating guidelines for 2027 and 2028. The guidelines declare a shortage in both years and require the three Lower Basin states to cut consumptive use to 6.25 million acre-feet a year — 1.25 million acre-feet less than normal. Arizona takes the largest share of the cut: 760,000 acre-feet a year, about 60 percent of the total reduction and roughly 27 percent of the state's 2.8 million acre-foot Colorado River allocation, leaving Arizona with 2.04 million acre-feet. California gives up 440,000 acre-feet and Nevada 50,000; the four Upper Basin states face no mandatory cuts at all. On top of the mandatory reductions, the three Lower Basin states committed to conserve an additional 700,000 acre-feet between them across the two years, including 300,000 acre-feet Arizona volunteered through the Central Arizona Project. The guidelines took effect October 1, 2026. The decision is also in court: Nevada sued the Interior Department on August 24, and the Central Arizona Project itself has joined the litigation — so the headline number is real, but some of the details are not final. In practice the cuts fall mainly on agricultural users and Central Arizona Project supplies, not on municipal taps.",
      "The river behind the decision is at record lows. Lake Mead ended September 2026 at 1,037.80 feet, its lowest month-end level since March 1937, when the reservoir was still filling for the first time, holding about 27 percent of its capacity. By December 4, 2026, the lake had recovered to 1,041.44 feet, and the November 24-Month Study projects it ending calendar year 2026 at about 1,040.26 feet before falling again through spring 2027. Lake Powell upstream stood at 3,541.39 feet on November 29, 28 percent full, and the whole river system held 35 percent of capacity — down from 38 percent a year earlier. The 2026 water year's unregulated inflow to Lake Powell was 3.72 million acre-feet, just 39 percent of average. Arizona's water future is, in the most literal sense, a federal number.",
      "So is much of Arizona's ground. More than a third of the state belongs to the federal government: 27.96 million acres, 38.5 percent of Arizona's 72.69 million acres, according to the Congressional Research Service — the eighth-highest share in the country. The Bureau of Land Management manages 12.06 million acres, the Forest Service 11.18 million, the National Park Service 2.66 million, the Fish and Wildlife Service 1.68 million, and the Defense Department 378,000. That land is the other half of Arizona's federal story: the Grand Canyon, eleven national forests' worth of desert and mountain, and the military ranges at Yuma and Fort Huachuca. The land does not generate the cash flows that contracts and benefits do, but it is why the federal government is Arizona's largest landlord, and why federal land policy — grazing, energy leasing, wildfire, recreation, and the bases themselves — is state politics in Arizona in a way it is not in most states.",
      "The food side of the safety net is moving faster in Arizona than anywhere else in the country. In July 2026, about 433,841 Arizonans received SNAP benefits — roughly 5.8 percent of the population — down 50.8 percent from 882,419 a year earlier, the steepest drop of any state, with about $82.7 million in benefits paid that month across roughly 231,538 households. August was little better: 447,945 people, down 48.8 percent from a year earlier. The figures are preliminary and subject to significant revision, and the USDA tables give no reason for the fall — but the timing matches the 2025 reconciliation law, which extended work requirements to adults aged 55 to 64 and parents of children over 14, and Arizona's own account of additional verification requirements. From October 1, 2026, the federal government also cut its share of SNAP administration costs from 50 percent to 25 percent, leaving Arizona to pay 75 percent. More on SNAP: /blog/snap-food-assistance-spending-explained.",
    ],
    chart: {
      title: 'Federal Land in Arizona by Agency (Million Acres)',
      caption:
        'Federal land administered by five agencies in Arizona, as of September 30, 2024 — 27.96 million acres, 38.5% of the state. Source: Congressional Research Service Report R42346 (updated September 14, 2026).',
      type: 'bar',
      unit: 'M acres',
      data: [
        { label: 'Bureau of Land Management', value: 12.06 },
        { label: 'Forest Service', value: 11.18 },
        { label: 'National Park Service', value: 2.66 },
        { label: 'Fish & Wildlife Service', value: 1.68 },
        { label: 'Department of Defense', value: 0.38 },
      ],
    },
  },
  {
    id: 'per-resident',
    heading: 'The Highest Per-Person Number in the Series — With the Same Asterisk',
    paragraphs: [
      "By the population-based model, Arizona looks like the top of the table per person: roughly $5,900 per resident, tied with Ohio for the highest figure of any large state in this series — above Colorado, Illinois, and Washington ($5,500 each), Pennsylvania and Virginia ($5,100 each), New York ($4,700), Michigan and Florida ($4,300 each), Massachusetts, Texas, and North Carolina ($3,900 each), and Georgia and California ($3,500 each). The arithmetic is straightforward: 7.43 million people is a large denominator, and the formula assigns every state a per-capita figure in a narrow band, and Arizona drew the top of it. But the per-resident number is mostly a modeling artifact: the formula cannot see that Arizona concentrates an unusual amount of federal activity per head — the country's densest cluster of missile production, three new border stations in a single day, the steepest SNAP decline in America, and more than a third of the state in federal land — all inside one state.",
      "But Arizona carries the same asterisk as Illinois, Ohio, Pennsylvania, Georgia, North Carolina, Michigan, Washington, Massachusetts, and Colorado — only larger. Social Security ($36.75 billion paid in 2025) plus the federal share of Medicaid ($15.12 billion) already exceeds the $43.84 billion modeled total by about $8 billion before a single dollar of defense, science, transit, or food assistance is counted — and on an annualized basis the Social Security figure alone is $37.6 billion, pushing the two-program total to about $52.7 billion. Federal contract obligations alone — $34.73 billion in fiscal 2026 — are 79 percent of the entire modeled total. The real federal flow into Arizona is far larger than the model — how much larger, nobody can say precisely, because the Treasury does not publish a state-by-state cash register. That is the honest limit of this article and of every state spotlight in this series.",
      "For fair comparisons, benchmark Arizona against other large states — Texas, Florida, Ohio, Illinois — not small states where a single lab or base makes per-capita figures soar. And remember the category mix: Arizona is the state where the federal government is building three border stations in a single day while the missile ceilings in Tucson reach $27 billion, paying 1.58 million retirement checks while preparing to cut $42.6 billion from the health program that covers one resident in four, cutting its river water by 760,000 acre-feet a year while owning more than a third of the ground — all at once, in a year when the national deficit hit $2 trillion, the first month of the new fiscal year opened with a $404 billion shortfall, and federal funding expires on December 11. The $43.84 billion is the footprint. The story is what it is made of. Compare states at /states/arizona and /states/colorado.",
    ],
  },
];

export const data: ArticleData = {
  slug: 'federal-spending-arizona',
  title: 'Federal Spending in Arizona: Border, Bases, and Water',
  description:
    'Federal spending in Arizona runs about $43.8B a year on a modeled basis — but Social Security ($36.8B) and Medicaid ($15.1B) alone exceed it by $8B. Inside: the $457.3M Border Patrol stations awarded November 30, Raytheon\'s $20.7B AMRAAM ceiling, and a 760,000 acre-foot cut to the state\'s Colorado River water.',
  keyword: 'federal spending in arizona',
  category: 'State Spotlights',
  datePublished: '2026-12-07',
  dateModified: '2026-12-07',
  readingTime: estimateReadingTime(sections),
  quickTakeaways: [
    { label: '$43.84B', text: 'Modeled federal spending flowing into Arizona on a FY2026 basis — about $5,900 per resident across 7.43 million people, tied with Ohio for the highest per-capita figure of any large state in this series, with prime contracts (55%) dominating the mix. The model understates Arizona badly: Social Security ($36.75B paid in 2025) plus the federal share of Medicaid ($15.12B) already exceed the modeled total by about $8B, and real contract obligations were $34.73B in FY2026.' },
    { label: '$457.3M in one day', text: 'On November 30, 2026, CBP issued three design-build orders for new Border Patrol stations — Three Points ($185.9M, Hensel Phelps), Casa Grande ($158.8M, Walsh Federal), and Sonoita ($112.7M, BL Harbert) — all running through September 1, 2029, all with $0 outlayed so far.' },
    { label: '$27B of missile ceilings', text: 'Raytheon\'s Tucson plant holds two new ceilings from autumn 2026: up to $20.7B for AMRAAM production (awarded September 25, announced September 28; only about $154.4M obligated at award) and up to $6.3B for SM-3 IB interceptors (October 8). Both are ceilings, not money spent.' },
    { label: '1.58M retirees', text: '1,576,812 Arizonans received Social Security in December 2025 — 21.2% of the state — paid $3.13 billion a month and $36.75 billion across 2025. The average retired worker gets $2,111.91 a month, rising to about $2,188 with the 3.6% COLA in January 2027.' },
    { label: '760,000 acre-feet less water', text: 'The Interior Department\'s August 21, 2026 decision caps Lower Basin states at 6.25 million acre-feet a year in 2027–2028; Arizona\'s cut of 760,000 acre-feet a year is about 27% of its Colorado River allocation. Lake Mead ended September 2026 at 1,037.80 feet, its lowest month-end since 1937.' },
    { label: '38.5% federal land', text: 'The federal government owns 27.96 million acres of Arizona — 38.5% of the state — the eighth-highest share in the country: 12.06 million acres of Bureau of Land Management land and 11.18 million of national forest.' },
  ],
  sections,
  faqs: [
    {
      question: 'How much federal spending does Arizona receive?',
      answer:
        'Our modeled estimate puts total federal spending flowing into Arizona at roughly $43.84 billion on a fiscal 2026 basis — about 0.59% of the $7.396 trillion national total, or $5,900 per resident across 7.43 million people. State-level figures are modeled estimates for comparison, not audited award records. The model understates Arizona: Social Security ($36.75 billion paid in 2025) plus the federal share of Medicaid ($15.12 billion) already exceed the modeled total by about $8 billion, and USAspending.gov data puts federal contract obligations for work performed in Arizona at $34.73 billion in fiscal 2026 alone, or $4,856 per resident.',
    },
    {
      question: 'What are the three new Border Patrol stations in Arizona?',
      answer:
        'On November 30, 2026, U.S. Customs and Border Protection issued three firm-fixed-price design-build delivery orders worth a combined $457.3 million: $185,861,990 to Hensel Phelps for a station at Three Points in Pima County, $158,773,670 to Walsh Federal for Casa Grande in Pinal County, and $112,667,733 to BL Harbert International for Sonoita. Each was competed under full and open competition. All three run through September 1, 2029, and all three show $0 outlayed so far — the money is obligated, but construction and payments will follow over the next three years.',
    },
    {
      question: 'How big is Raytheon\'s missile business in Tucson?',
      answer:
        'Raytheon is Arizona\'s largest federal contractor, with $11.24 billion in fiscal 2026 contract obligations — 32.4% of all contract money in the state. In autumn 2026 it added two ceilings: up to $20.7 billion for AMRAAM air-to-air missiles (awarded September 25, announced September 28, covering Production Lots 41–47 through June 30, 2033, with at least 1,900 missiles a year promised under a February 2026 framework) and up to $6.3 billion for SM-3 IB interceptors (October 8, base value about $4.4 billion, through October 2034). Both are ceilings, not money spent — only about $154.4 million, 0.75% of the AMRAAM ceiling, was obligated at award.',
    },
    {
      question: 'How many people in Arizona get Social Security?',
      answer:
        'As of December 2025, 1,576,812 Arizona residents received Social Security benefits — 1,255,039 retired workers, 126,749 disabled workers, and the rest survivors, spouses, and children — and the Social Security Administration paid them $3.13 billion per month and $36.75 billion across calendar year 2025. That is 21.2% of the state\'s population. Retired workers in Arizona average $2,111.91 a month, the 21st-highest average in the country, and the 3.6% COLA for 2027 takes that to roughly $2,188 from January 2027.',
    },
    {
      question: 'How big is Arizona\'s Medicaid program, and what is happening to it?',
      answer:
        'AHCCCS, Arizona\'s Medicaid program, spent a combined $19.97 billion in fiscal year 2024, with the federal government covering 76%, about $15.12 billion. Just under 1.8 million residents rely on it, roughly one Arizonan in four. The 2025 reconciliation law (H.R. 1) is estimated by RAND to cut Arizona\'s total Medicaid funds by $42.6 billion over 2025–2034 — an 18.9% reduction, among the largest in the country — and leave 327,400 fewer people enrolled in 2034. From January 1, 2027, expansion adults must meet an 80-hour-a-month work, volunteering, or schooling requirement. Separately, CMS awarded Arizona $165.0 million for year two of the Rural Health Transformation Program on November 9, 2026, down 1.18% from $167.0 million in year one.',
    },
    {
      question: 'How much of Arizona is federal land, and how much water is it losing?',
      answer:
        'The federal government owns 27.96 million acres of Arizona — 38.5% of the state, the eighth-highest share in the country, according to the Congressional Research Service: 12.06 million acres of Bureau of Land Management land, 11.18 million of national forest, 2.66 million of national parks, and 1.68 million of wildlife refuges. On water, the Interior Department\'s August 21, 2026 decision caps the three Lower Basin states at 6.25 million acre-feet a year in 2027 and 2028; Arizona\'s cut is 760,000 acre-feet a year, about 27% of its 2.8 million acre-foot Colorado River allocation. Lake Mead ended September 2026 at 1,037.80 feet, its lowest month-end since 1937.',
    },
  ],
  sources: [
    {
      name: 'GovConFeed — $457M in CBP Design-Build Orders Will Put Three New Border Patrol Stations in Southern Arizona (Dec 2026)',
      url: 'https://govconfeed.com/article/cbp-457m-arizona-border-patrol-stations-hensel-phelps-walsh-harbert-december-2026',
    },
    {
      name: 'DKA — Largest Federal Contract Awards, Nov 24–Dec 1 (Dec 1, 2026)',
      url: 'https://dkawins.com/intel/border-station-builds-lead-185m-week-of-new-federal-awards-2026-12-01',
    },
    {
      name: 'U.S. Department of War — Department of War and RTX Accelerate AMRAAM Production Through $20.7B Award (Sep 28, 2026)',
      url: 'https://www.war.gov/News/Releases/Release/Article/4613107/department-of-war-and-rtx-accelerate-advanced-medium-range-air-to-air-missile-p/',
    },
    {
      name: 'Janes — Raytheon, DoD announce USD20.7 billion agreement to accelerate AMRAAM production (Sep 28, 2026)',
      url: 'https://www.janes.com/defence-intelligence-insights/defence-news/weapons/raytheon-dod-announce-usd207-billion-agreement-to-accelerate-amraam-production',
    },
    {
      name: 'RTX — RTX\'s Raytheon awarded $6.3 billion multi-year contract for SM-3 IB interceptors (Oct 8, 2026)',
      url: 'https://www.rtx.com/news/news-center/2026/10/08/rtxs-raytheon-awarded-6-3-billion-multi-year-contract-for-sm-3-ib-interceptors',
    },
    {
      name: 'uxcontract — Federal Contracts in Arizona (FY2026), from USAspending.gov',
      url: 'https://uxcontract.com/states/arizona',
    },
    {
      name: 'Social Security Administration — Congressional Statistics, 2025: Arizona (December 2025)',
      url: 'https://www.ssa.gov/policy/docs/factsheets/cong_stats/2025/az.pdf',
    },
    {
      name: 'Social Security Administration — Annual Statistical Supplement, 2026, Table 5.J1 (Arizona benefits paid, 2025)',
      url: 'https://www.ssa.gov/policy/docs/statcomps/supplement/2026/5j.html',
    },
    {
      name: 'Social Security Administration — Social Security Announces 3.6 Percent Benefit Increase for 2027 (Oct 14, 2026)',
      url: 'https://www.ssa.gov/news/en/press/releases/2026-10-14.html',
    },
    {
      name: 'KFF — Federal and State Share of Medicaid Spending, FY2024 (Arizona: $15.12B federal)',
      url: 'https://www.kff.org/medicaid/state-indicator/federalstate-share-of-spending/',
    },
    {
      name: 'RAND — State-Level Impacts of Key Medicaid Provisions in the One Big Beautiful Bill Act (revised June 2026)',
      url: 'https://www.rand.org/pubs/research_reports/RRA4098-1.html',
    },
    {
      name: 'KFF — At Least 37 States Have Medicaid State Directed Payments That Could Be Reduced by the 2025 Reconciliation Law (Arizona: $3.0B)',
      url: 'https://www.kff.org/medicaid/analysis-at-least-37-states-have-medicaid-state-directed-payments-for-hospital-services-that-could-be-reduced-by-the-2025-reconciliation-law-limits/',
    },
    {
      name: 'Arizona Center for Rural Health — Leaders, experts gathered to assess Arizona\'s health care landscape (Arizona: $34B federal Medicaid reduction; up to 400,000 uninsured)',
      url: 'https://crh.arizona.edu/news/leaders-experts-gathered-assess-arizonas-health-care-landscape-heres-what-they-had-say',
    },
    {
      name: 'HHS / CMS — Trump Administration Announces $10 Billion in Second Year of Rural Health Transformation Awards (Nov 9, 2026)',
      url: 'https://content.govdelivery.com/accounts/USCMS/bulletins/4322600',
    },
    {
      name: 'Rural Health Transformation Program — Arizona state profile (Year 2: $165.0M)',
      url: 'https://www.ruralhealthtransformation.org/states/arizona',
    },
    {
      name: 'WaterVerge — Interior finalizes the post-2026 Colorado River rules (Aug 21, 2026)',
      url: 'https://www.waterverge.com/news/colorado-river-post-2026-framework-record-of-decision-2026/',
    },
    {
      name: 'Eos — The Colorado River Basin Is Running Out of Water (Aug 26, 2026)',
      url: 'https://eos.org/articles/the-colorado-river-basin-is-running-out-of-water-not-everyone-is-happy-with-the-governments-suggested-solution',
    },
    {
      name: 'Congressional Research Service — Federal Land Ownership: Overview and Data (R42346, updated Sept 2026)',
      url: 'https://preservepublicland.org/lists/federal-land-by-state/',
    },
    {
      name: 'USDA Food and Nutrition Service — SNAP: Number of Persons Participating (July 2026: Arizona 433,841)',
      url: 'https://fns-prod.azureedge.us/sites/default/files/resource-files/snap-persons-10.pdf',
    },
    {
      name: 'Congressional Budget Office — Monthly Budget Review: Summary for Fiscal Year 2026 (Nov 9, 2026)',
      url: 'https://www.cbo.gov/publication/61986',
    },
    {
      name: 'U.S. Treasury — Monthly Treasury Statement, October 2026 (FY2027 FYTD: $404B deficit)',
      url: 'https://fiscaldata.treasury.gov/static-data/published-reports/mts/MonthlyTreasuryStatement_202610.pdf',
    },
  ],
  relatedSlugs: ['where-does-us-federal-budget-go', 'federal-deficit-2026-how-big', 'federal-spending-colorado'],
};

export { data as federalSpendingArizona };
