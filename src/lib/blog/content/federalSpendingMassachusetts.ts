import type { ArticleData } from '../types';
import { estimateReadingTime } from '../types';

const sections: ArticleData['sections'] = [
  {
    id: 'the-big-picture',
    heading: "Massachusetts' $27.31 Billion Federal Footprint",
    paragraphs: [
      "On November 9, 2026, the National Institute of Allergy and Infectious Diseases awarded Boston University's National Emerging Infectious Diseases Laboratories (NEIDL) $57.5 million over five years — money to run one of only two national biocontainment labs in the country, the Boston facility where researchers study Ebola, Marburg, and Zika behind Biosafety Level 4 walls. It was the third big NIH check to land at BU in five weeks. That is the news hook for this article, and it is a fitting one for Massachusetts: no state converts federal research dollars into world-class science the way Massachusetts does, and no state shows the gap between what the federal government spends and what a population formula says it spends quite so sharply. This article follows the federal money through the labs, the missile-defense plants, the retirement checks, the Medicaid program, and the food assistance rolls.",
      "Our modeled figures put total federal spending flowing into Massachusetts at about $27.31 billion on a fiscal 2026 basis — roughly 0.37 percent of the $7.396 trillion national total, spread across 7.00 million Massachusetts residents at about $3,900 per resident. The mix is contract-heavy in the model, at $15.02 billion in prime contracts (55 percent), $9.56 billion in grants and assistance (35 percent), and $2.73 billion in other federal awards (10 percent). That profile reflects what Massachusetts is for the federal government: a research state where Harvard, MIT, and Boston University anchor the country's densest cluster of federally funded science, a defense-manufacturing state where Raytheon builds the radars and interceptors, a retirement state where one in five residents draws Social Security, and a health-care state where MassHealth covers about two million people. See the state breakdown at /states/massachusetts and the full national picture at /spending-breakdown.",
      "An important honesty note before we go further: state-level figures are modeled estimates for comparison, not audited award records. They show the order of magnitude and the composition of the federal footprint; they are not a cash register. And Massachusetts exposes the model's limits more dramatically than any state in this series so far. Social Security payments to Massachusetts residents alone run about $34.7 billion a year on an annualized basis, and the federal share of the state's Medicaid program is about $14.7 billion a year — together about $49.4 billion, more than $22 billion above the entire $27.31 billion modeled total, before a single dollar of defense contracts, research grants, or transit money is counted. Treat the $27.31 billion as a floor and a comparison tool, not a ceiling. Where a figure comes from the Treasury's Monthly Treasury Statement (MTS), it is labeled FY2026 final — October 1, 2025 through September 30, 2026. One distinction to keep straight throughout this article: Raytheon's $8 billion is a contract ceiling — the maximum the Air Force may order over a decade — not money awarded. Only $800,000 was obligated when it was announced.",
    ],
    callout: {
      type: 'info',
      text: 'All FY2026 figures are finals from the September 2026 Monthly Treasury Statement (published October 16, 2026): $7.396 trillion in outlays, $5.403 trillion in receipts, a $1.992 trillion deficit. The CBO summary released November 9, 2026 confirms the same totals. The October 2026 deficit — the first month of FY2027 — was $404 billion by the Treasury\'s own statement, released November 12, a record for the month. Federal funding runs out on December 11, 2026, when the 72-day stopgap signed in September expires.',
    },
    chart: {
      title: 'How Federal Money Reaches Massachusetts, FY2026 Basis ($B)',
      caption:
        'Modeled estimates from the site\'s Massachusetts state page (usaspending.us/states/massachusetts), FY2026 basis. The model splits the total 55/35/10 across contracts, grants, and other awards — but as the rest of this article shows, the real contract total alone is nearly as large as the whole modeled footprint.',
      type: 'bar',
      unit: '$B',
      data: [
        { label: 'Prime contracts', value: 15.02 },
        { label: 'Grants & assistance', value: 9.56 },
        { label: 'Other federal awards', value: 2.73 },
      ],
    },
  },
  {
    id: 'retirees',
    heading: '1.41 Million Checks: The Retirement Engine',
    paragraphs: [
      "The single largest federal flow into Massachusetts is also the quietest: retirement checks. As of December 2025, 1,409,032 Massachusetts residents received Social Security benefits, according to the Social Security Administration — 1,076,890 retired workers, 151,027 disabled workers, 64,737 widow(er)s and parents, 44,789 spouses, and 71,589 children. The agency paid them a combined $2.89 billion per month, or about $34.7 billion on an annualized basis. That is 20.1 percent of everyone who lives in the state — one in five Massachusetts residents. Nationally, Social Security is the largest federal outlay by far — $1,667.1 billion in FY2026 finals — and Massachusetts absorbs about 2.1 percent of it. Category detail: /categories/social-security-spending.",
      "Massachusetts' checks run larger than most states'. The average retired worker in Massachusetts received $2,220 a month in December 2025 — the sixth-highest average in the country, against a national average of $2,071 — reflecting a lifetime of covered earnings in the state's high-wage economy: biotech researchers on the Route 128 corridor, financial workers in Boston, engineers at Raytheon and GE, and teachers and nurses across the Commonwealth. The 2.8 percent cost-of-living adjustment for 2026 added about $60 a month to the average check, and the adjustment for 2027 is bigger still: on October 14, 2026, the Social Security Administration announced a 3.6 percent COLA for 2027 — the fifth-largest in 35 years — worth about $75 a month to the average retired worker nationally, and about $80 a month to the average Massachusetts retiree, taking the state average to roughly $2,300 from January 2027. On top of the retirement program, 162,498 Massachusetts residents received federally administered Supplemental Security Income payments in December 2025, totaling $122.1 million for the month — the safety net underneath the safety net.",
      "That ordinariness is the point. Massachusetts is close to the national average on Social Security — 20.1 percent of residents receive benefits, against about 20.7 percent nationally — which is exactly why the modeled total still undershoots so badly: add Medicaid's $14.7 billion federal share and the two biggest programs alone exceed the model by about $22 billion. The retirement engine is not a quirk of Massachusetts' federal story; it is the foundation, and everything else — the radars, the labs, the hospitals, the trains — sits on top of it.",
    ],
    chart: {
      title: 'Largest Federal Flows Into Massachusetts, FY2026 ($B)',
      caption:
        'Social Security annualized from SSA December 2025 monthly benefits; Defense contracts from USAspending.gov FY2026 obligations for work performed in Massachusetts; Medicaid federal share from USAFacts FY2024 (federal 56.2% of $26.2B combined); Rural Health Transformation Year 2 award from CMS, November 9, 2026.',
      type: 'bar',
      unit: '$B',
      data: [
        { label: 'Social Security (annualized)', value: 34.68 },
        { label: 'Defense contracts (FY2026)', value: 19.63 },
        { label: 'Medicaid federal share (FY2024)', value: 14.7 },
        { label: 'Rural Health Transformation, Year 2', value: 0.16 },
      ],
    },
  },
  {
    id: 'raytheon',
    heading: "Raytheon Country: The $8 Billion Ceiling That Isn't $8 Billion",
    paragraphs: [
      "The biggest Massachusetts defense headline of the autumn needs reading twice. On October 13, 2026, the Air Force Nuclear Weapons Center awarded Raytheon of Marlborough, Massachusetts, a maximum-ceiling, cost-plus-fixed-fee, indefinite-delivery/indefinite-quantity contract for the modernization and production restart of Strategic Communications Terminals — the hardened terminals that carry the president's nuclear command-and-control messages — running through October 12, 2036. The ceiling is $8 billion. The amount actually obligated at award was $800,000 in fiscal 2026 research funds. That is the distinction this article promised to keep straight: a ceiling is permission to order up to $8 billion of work over a decade, not $8 billion handed over. The contracting activity is the Air Force Nuclear Weapons Center at Hanscom Air Force Base in Bedford, Massachusetts — the same base that has anchored the state's defense electronics cluster for generations.",
      "The ceiling is not the story; the concentration is. Federal contract obligations for work performed in Massachusetts totaled $23.54 billion in fiscal 2026 — tenth in the nation, $3,349 per resident, across 98,986 awards — and the Department of Defense accounted for $19.63 billion of it, 83.4 percent. Raytheon, listed under several registrations, took $5.80 billion, $3.32 billion, $2.01 billion, and $505 million — about $11.6 billion combined, roughly half of all contract money in the state. General Electric took $1.59 billion, mostly aircraft engines built in Lynn. MIT took $1.42 billion, the Charles Stark Draper Laboratory $604 million, General Dynamics Mission Systems $596 million, and the MITRE Corporation $490 million. The work is overwhelmingly sensors and missiles: search, detection, navigation, and guidance systems alone were $6.47 billion, guided missile and space vehicle manufacturing $2.33 billion, and engineering services $2.14 billion. Nationally, defense totaled $965.2 billion in FY2026 finals. Full category data: /categories/defense-military.",
      "The pipeline keeps refilling. On October 21, 2026, the Missile Defense Agency extended Raytheon's Woburn contract for operations and sustainment of the AN/TPY-2 radar — the transportable radar that watches for ballistic missiles — raising its ceiling from $2.61 billion to $3.00 billion and obligating $112.3 million at award, with the ordering period extended two years through October 31, 2028. The radar work sits alongside Patriot missile production, the SPY-6 naval radar, and the Lower Tier Air and Missile Defense Sensor — systems whose foreign military sales, including ten Patriot fire units for Qatar, run through the same Massachusetts plants. For Massachusetts, the defense economy is a bet on one company and one customer: Raytheon builds the sensors, the Pentagon buys them, and the $8 billion ceiling is a decade-long promise that the orders will keep coming — as long as Congress keeps funding them past the December 11 deadline.",
    ],
    chart: {
      title: 'Federal Contract Obligations in Massachusetts by Agency, FY2026 ($B)',
      caption:
        'Contract obligations for work performed in Massachusetts, fiscal year 2026 (October 1, 2025 to September 30, 2026), from USAspending.gov data. Defense is 83.4% of the total; Veterans Affairs is a distant second. Source: uxcontract.com state profile.',
      type: 'bar',
      unit: '$B',
      data: [
        { label: 'Department of Defense', value: 19.63 },
        { label: 'Veterans Affairs', value: 0.94 },
        { label: 'Transportation', value: 0.76 },
        { label: 'Health & Human Services', value: 0.63 },
        { label: 'Homeland Security', value: 0.39 },
      ],
    },
  },
  {
    id: 'universities',
    heading: "The Labs: Harvard, MIT, and BU's $122.5 Million Autumn",
    paragraphs: [
      "If Raytheon is Massachusetts' defense economy, the universities are its research economy — and the autumn of 2026 was a remarkable one for Boston University. In about five weeks, BU took roughly $122.5 million from the National Institutes of Health: a $41 million, seven-year award for its Clinical & Translational Science Institute on October 5; a $24 million, five-year renewal for its Alzheimer's Disease Research Center on October 15; and the $57.5 million, five-year award for the NEIDL biocontainment lab announced on November 9. The NEIDL money pays for operations, biosecurity, and training at one of the two national biocontainment labs in the country — and it arrived just as new federal rules restricting certain pathogen research were being implemented, putting high-containment labs under closer scrutiny. The three awards together are a reminder that federal research money in Massachusetts flows to institutions, not just to projects — and that a single university can absorb more NIH funding in five weeks than most states see in a year.",
      "The scale beyond BU is larger still. Harvard University spent $1.49 billion on research and development in fiscal 2024, of which the federal government financed $673 million — nineteenth in the country. MIT spent $1.07 billion, with $595 million federally financed — thirty-third nationally. Boston University's federal science and engineering obligations alone were $344 million in fiscal 2024. Against a national science function of $39.9 billion in FY2026 finals, three universities in one metro area absorb a striking share of the country's federally financed university research — and that is before counting MIT Lincoln Laboratory, the federally funded research center in Lexington, which took $1.42 billion in Massachusetts contract obligations in fiscal 2026, or the teaching hospitals that dominate NIH funding nationally. Category detail: /categories/science-medical-research.",
      "That concentration is also a vulnerability, and Massachusetts has lived it more publicly than any other state. In April 2025, the administration froze about $2.2 billion in Harvard research grants and $60 million in contracts after Harvard refused a set of governance demands; Harvard sued, and on September 3, 2025, Judge Allison Burroughs restored the funding, finding First Amendment retaliation and calling the antisemitism rationale a smokescreen. The government's appeal was argued before the First Circuit on October 5, 2026, and a decision is pending. Harvard has won every court ruling so far, but none of the disputes is finally over. Federal research funding is discretionary spending — the part of the budget Congress votes on every year — and it is the part most exposed when deficits run at $2 trillion, net interest payments ($1,051.8 billion in FY2026 finals) now exceed defense itself, and federal funding expires on December 11. A research enterprise built on hundreds of millions of federal dollars a year at a handful of universities is in the end a bet that Washington keeps choosing to fund science.",
    ],
    chart: {
      title: "Boston University's Three NIH Awards, Autumn 2026 ($M)",
      caption:
        'NEIDL $57.5M (announced November 9, 2026, five-year award from NIAID); Clinical & Translational Science Institute $41M (October 5, seven-year award); Alzheimer\'s Disease Research Center $24M (October 15, five-year renewal). Total: about $122.5 million in five weeks. Source: Boston University.',
      type: 'bar',
      unit: '$M',
      data: [
        { label: 'NEIDL biocontainment lab (Nov 9)', value: 57.5 },
        { label: 'Clinical & Translational Science Inst. (Oct 5)', value: 41 },
        { label: "Alzheimer's Disease Research Center (Oct 15)", value: 24 },
      ],
    },
  },
  {
    id: 'masshealth',
    heading: 'MassHealth: $14.7 Billion Federal, and a $3.5 Billion Cut Coming',
    paragraphs: [
      "The largest health program in Massachusetts is also the one facing the largest federal change. MassHealth — the state's combined Medicaid and CHIP program — spent a combined $26.2 billion in state and federal money in fiscal year 2024, with the federal government covering 56.2 percent, about $14.7 billion. About two million residents rely on it, including 45 percent of all children in the state. Massachusetts gets 50 cents from the federal government for every dollar it spends on most enrollees, and up to 90 cents for roughly 400,000 people covered under the Affordable Care Act expansion. It is the biggest single reason the modeled state total undershoots: one program's federal share is more than half the entire modeled footprint. Category detail: /categories/medicaid-spending.",
      "The 2025 reconciliation law (H.R. 1) is about to shrink that share. Massachusetts estimates that once the law is fully in effect, about $3.5 billion a year in federal health-care funding will be stripped from the state — out of roughly $13 billion in current federal MassHealth revenue. The state's own estimate is that up to 300,000 residents could lose health insurance, including 175,000 to 200,000 MassHealth members; MassHealth's director says 7,500 people already lost coverage last October. The law requires eligibility checks every six months, imposes community-engagement (work, education, or volunteering) requirements on some members, limits retroactive coverage, restricts eligibility for some non-citizens, and — from October 2027 — cuts the federal funding available through health-care-related taxes that Massachusetts uses to support hospitals, community health centers, and nursing facilities.",
      "Against that squeeze, the state's rural-health program looks small but telling. On November 9, 2026, the Centers for Medicare & Medicaid Services awarded Massachusetts $158.4 million for year two of the Rural Health Transformation Program — $158,392,692, down $3.6 million, or 2.2 percent, from $162.0 million in year one, ranking 46th of 50 states. The program funds seven initiatives across the 160 cities and towns the state defines as rural — home to about 700,000 residents, roughly 10 percent of the state — from mobile health units and EMS to upgrades at the six designated rural hospitals: Athol, Martha's Vineyard, Fairview, North Adams Regional, Nantucket Cottage, and Baystate Wing. CMS noted the decrease reflects technical factors such as rural population and facility changes, not the state's performance. The $158.4 million rural-health award and the $3.5 billion Medicaid cut are the same story told twice: Washington is sending targeted grants to rural Massachusetts while the entitlement that pays for most of its care gets harder to keep.",
    ],
    callout: {
      type: 'warning',
      text: 'Medicaid figures mix vintages: the $14.7 billion federal share is FY2024 (USAFacts, from CMS data), while enrollment of about two million and the $3.5 billion annual cut estimate are current state reporting. The $13 billion federal-revenue figure used by MassHealth\'s director is the program\'s more recent gross-budget basis. Treat the $14.7 billion as the most recent published federal-only figure, not a fiscal 2026 final.',
    },
  },
  {
    id: 'snap-transit',
    heading: 'The Safety Net Shrinks While the Trains Get $2 Billion',
    paragraphs: [
      "The food side of the safety net is moving fast, and in Massachusetts it is moving faster than almost anywhere else. Roughly 160,000 Massachusetts residents have exited SNAP since the stricter federal rules took effect in November — a 15 percent fall since October, including nearly 60,000 children — and the Center on Budget and Policy Priorities found that 18 percent of the state's residents lost access to SNAP between July 2025 and June 2026, 21 percent of children, among the steepest declines in the country. Since August 2024, nearly 250,000 people in the state have lost benefits — almost one in five households — taking more than $460 million a year in grocery money out of Massachusetts. The average recipient gets $195 a month, about $6.50 a day. The causes are the same law that is squeezing MassHealth: work requirements now reach adults up to age 64 and parents of children over 14, exemptions for veterans, people experiencing homelessness, and former foster youth are gone, and some refugees and asylees lost eligibility altogether. Many who still qualify are losing benefits because the system got harder to navigate — in June 2026, 85 percent of calls to the Department of Transitional Assistance were being dropped. More on SNAP: /blog/snap-food-assistance-spending-explained.",
      "The bill for the new rules lands on the state next. From October 1, 2026, the federal government cut its share of SNAP administration costs from 50 percent to 25 percent, leaving Massachusetts to pay 75 percent — about $53 million a year in new administrative costs. From October 2027, the state starts paying a share of benefit costs itself, up to 15 percent depending on payment error rates — an estimated $106 million to $319 million a year. The state has hired 76 additional caseworkers to move the paperwork faster, but the hiring takes time, and the advocates' warning is blunt: the more hurdles to eligibility, the more likely people are to simply give up benefits they qualify for.",
      "And in the Boston corridor, the federal money arrives as trains — with a fresh headline of its own. On November 21, 2026, the Federal Transit Administration advanced the MBTA's $4.08 billion Green Line Transformation program into the Engineering phase of the Capital Investment Grants program, locking in a maximum federal share of $2.04 billion — 50 percent of the total — for a future construction grant agreement, to modernize North America's oldest subway tunnel and light rail system. It follows the Green Line Extension, the 4.7-mile light rail line from Cambridge to Medford that opened in 2022 at a total cost of $2.28 billion, of which $996 million was federal. The transit story is the mirror image of the defense story: the same federal government that may order up to $8 billion of terminals from Raytheon also underwrites half a subway modernization — and both depend on Congress choosing to keep paying past December 11.",
    ],
    callout: {
      type: 'info',
      text: 'SNAP enrollment figures come from different windows: the 160,000 exits are since October 2026 (MassLive), the 18% loss covers July 2025 to June 2026 (Center on Budget and Policy Priorities), and the 250,000 figure covers August 2024 to July 2026 (Department of Transitional Assistance caseload data). They describe the same decline from different angles, not three separate drops.',
    },
  },
  {
    id: 'per-resident',
    heading: 'Small Per-Person Number, Enormous Asterisk',
    paragraphs: [
      "By the population-based model, Massachusetts looks low per person: roughly $3,900 per resident, tied with Texas and North Carolina — below Ohio ($5,900), Illinois and Washington ($5,500 each), Pennsylvania and Virginia ($5,100 each), New York ($4,700), and Michigan and Florida ($4,300 each), and above only Georgia and California ($3,500 each). The arithmetic is straightforward: 7.00 million people is a mid-sized denominator, and the formula assigns every state a per-capita figure in a narrow band, and Massachusetts drew near the bottom of it. But the per-resident number is mostly a modeling artifact: the formula cannot see that Massachusetts concentrates an unusual amount of federal activity per head — the country's densest research cluster, the missile-defense industry, and the highest Social Security checks in the Northeast — all inside one state.",
      "But Massachusetts carries the same asterisk as Ohio, Illinois, Pennsylvania, Georgia, North Carolina, Michigan, and Washington — only larger. Social Security ($34.7 billion annualized) plus the federal share of Medicaid ($14.7 billion) already exceeds the $27.31 billion modeled total by about $22 billion before a single dollar of defense, science, transit, or food assistance is counted. Federal contract obligations alone — $23.54 billion in fiscal 2026 — are 86 percent of the entire modeled total. The real federal flow into Massachusetts is far larger than the model — how much larger, nobody can say precisely, because the Treasury does not publish a state-by-state cash register. That is the honest limit of this article and of every state spotlight in this series.",
      "For fair comparisons, benchmark Massachusetts against other large states — Ohio, Illinois, Texas, California, Florida, New York — not small states where a single lab or base makes per-capita figures soar. And remember the category mix: Massachusetts is the state where the federal government pays retirees the sixth-highest checks in the country, insures about two million people through MassHealth while preparing to cut $3.5 billion a year from it, may order up to $8 billion of nuclear communications terminals from Raytheon while obligating almost nothing yet, funds three universities that took $122.5 million from NIH in five weeks, has seen nearly one in five residents lose SNAP access, and underwrites half a $4.08 billion subway modernization — all at once, in a year when the national deficit hit $2 trillion, the first month of the new fiscal year opened with a $404 billion shortfall, and federal funding expires on December 11. The $27.31 billion is the footprint. The story is what it is made of. Compare states at /states/massachusetts and /states/connecticut.",
    ],
  },
];

export const data: ArticleData = {
  slug: 'federal-spending-massachusetts',
  title: 'Federal Spending in Massachusetts: Universities and Biotech',
  description:
    'Federal spending in Massachusetts runs about $27.3B a year on a modeled basis — but Social Security ($34.7B) and Medicaid ($14.7B) alone exceed it. Inside: BU\'s $122.5M NIH autumn, Raytheon\'s $8B ceiling, and the MassHealth squeeze.',
  keyword: 'federal spending in massachusetts',
  category: 'State Spotlights',
  datePublished: '2026-12-01',
  dateModified: '2026-12-01',
  readingTime: estimateReadingTime(sections),
  quickTakeaways: [
    { label: '$27.31B', text: 'Modeled federal spending flowing into Massachusetts on a FY2026 basis — about $3,900 per resident across 7.00 million people, with prime contracts (55%) dominating the mix. The model understates Massachusetts more than any state so far: Social Security ($34.7B annualized) plus the federal share of Medicaid ($14.7B) already exceed the modeled total by about $22B.' },
    { label: '$122.5M in 5 weeks', text: 'Boston University took about $122.5 million from NIH in five weeks this autumn: $57.5M for the NEIDL biocontainment lab (announced Nov 9), $41M for its Clinical & Translational Science Institute (Oct 5), and $24M for its Alzheimer\'s center (Oct 15).' },
    { label: '$8B ceiling, $800k obligated', text: 'On October 13, 2026 the Air Force gave Raytheon of Marlborough a contract with an $8 billion ceiling for Strategic Communications Terminals through 2036 — but only $800,000 was obligated at award. A ceiling is permission to order, not money paid.' },
    { label: '$158.4M rural health', text: 'CMS awarded Massachusetts $158,392,692 for year two of the Rural Health Transformation Program on November 9, 2026 — down 2.2% from $162.0M in year one, ranking 46th of 50 states — even as the reconciliation law prepares to strip about $3.5B a year from MassHealth.' },
  ],
  sections,
  faqs: [
    {
      question: 'How much federal spending does Massachusetts receive?',
      answer:
        'Our modeled estimate puts total federal spending flowing into Massachusetts at roughly $27.31 billion on a fiscal 2026 basis — about 0.37% of the $7.396 trillion national total, or $3,900 per resident across 7.00 million people. State-level figures are modeled estimates for comparison, not audited award records. The model understates Massachusetts more than any state in this series so far: Social Security ($34.7 billion annualized) plus the federal share of Medicaid ($14.7 billion) already exceed the modeled total by about $22 billion on their own, and federal contract obligations alone were $23.54 billion in fiscal 2026.',
    },
    {
      question: 'How many people in Massachusetts get Social Security?',
      answer:
        'As of December 2025, 1,409,032 Massachusetts residents received Social Security benefits — 1,076,890 retired workers, 151,027 disabled workers, and the rest survivors, spouses, and children — and the Social Security Administration paid them $2.89 billion per month, about $34.7 billion annualized. That is 20.1% of the state\'s population. Retired workers in Massachusetts average $2,220 a month, the sixth-highest average in the country, and the 3.6% COLA for 2027 takes that to roughly $2,300 from January 2027.',
    },
    {
      question: 'Did Raytheon really get an $8 billion contract?',
      answer:
        'Not exactly. On October 13, 2026, the Air Force Nuclear Weapons Center awarded Raytheon of Marlborough, Massachusetts, a maximum-ceiling, indefinite-delivery/indefinite-quantity contract for Strategic Communications Terminals with an $8 billion ceiling running through October 12, 2036. Only $800,000 in fiscal 2026 research funds was obligated at award. The ceiling is the maximum the Air Force may order over a decade, not money paid. Raytheon entities still dominate Massachusetts contracts, taking about $11.6 billion of the state\'s $23.54 billion in fiscal 2026 obligations.',
    },
    {
      question: 'Why did Boston University get $122.5 million from NIH?',
      answer:
        'Three separate NIH awards landed at Boston University in about five weeks in autumn 2026: $57.5 million over five years from the National Institute of Allergy and Infectious Diseases for the NEIDL biocontainment lab (announced November 9), $41 million over seven years for the Clinical & Translational Science Institute (October 5), and a $24 million five-year renewal for the Alzheimer\'s Disease Research Center (October 15). The NEIDL award funds operations, biosecurity, and training at one of only two national biocontainment labs in the country.',
    },
    {
      question: 'How big is Massachusetts’s Medicaid program, and what is happening to it?',
      answer:
        'MassHealth, the state\'s Medicaid and CHIP program, spent a combined $26.2 billion in fiscal year 2024, with the federal government covering 56.2%, about $14.7 billion. About two million residents rely on it, including 45% of all children in the state. The 2025 reconciliation law (H.R. 1) is expected to strip about $3.5 billion a year in federal health-care funding from Massachusetts once fully in effect, and the state estimates up to 300,000 residents could lose health insurance.',
    },
    {
      question: 'What is the Rural Health Transformation Program award for Massachusetts?',
      answer:
        'On November 9, 2026, the Centers for Medicare & Medicaid Services awarded Massachusetts $158,392,692 for year two of the Rural Health Transformation Program, down $3.6 million (2.2%) from $162,005,238 in year one, ranking 46th of 50 states. The program funds seven initiatives across the 160 cities and towns the state defines as rural, home to about 700,000 residents, including upgrades at six designated rural hospitals. CMS said the decrease reflects technical factors, not the state\'s performance.',
    },
  ],
  sources: [
    {
      name: 'Boston University — NIH Awards $57.5 Million to Boston University’s National Emerging Infectious Diseases Laboratories (Nov 9, 2026)',
      url: 'https://www.bu.edu/articles/2026/nih-awards-bu-infectious-diseases-laboratories/',
    },
    {
      name: 'GovConFeed — $8B Air Force Strategic Communications Terminals Restart Goes Sole-Source to Raytheon (Nov 2026)',
      url: 'https://govconfeed.com/article/raytheon-8b-strategic-communications-terminals-idiq-november-2026',
    },
    {
      name: 'Social Security Administration — Congressional Statistics, 2025: Massachusetts (December 2025)',
      url: 'https://www.ssa.gov/policy/docs/factsheets/cong_stats/2025/ma.pdf',
    },
    {
      name: 'Social Security Administration — Social Security Announces 3.6 Percent Benefit Increase for 2027 (Oct 14, 2026)',
      url: 'https://www.ssa.gov/news/en/press/releases/2026-10-14.html',
    },
    {
      name: 'uxcontract — Federal Contracts in Massachusetts (FY2026), from USAspending.gov',
      url: 'https://uxcontract.com/states/massachusetts',
    },
    {
      name: 'NSF NCSES — HERD Survey FY2024, Table 6: Total and federally financed R&D expenditures',
      url: 'https://ncses.nsf.gov/pubs/nsf26304/assets/data-tables/tables/nsf26304-tab006.pdf',
    },
    {
      name: 'Harvard Alumni for Free Speech — Harvard v. the Trump Administration: Status of the Disputes (as of Nov 18, 2026)',
      url: 'https://www.harvardalumniforfreespeech.com/news/harvardlegalupdate',
    },
    {
      name: 'Mass.gov — MassHealth Federal Updates and Impact (One Big Beautiful Bill Act)',
      url: 'https://www.mass.gov/info-details/masshealth-federal-updates-and-impact',
    },
    {
      name: 'USAFacts — How much does Medicaid cost in Massachusetts? (FY2024)',
      url: 'https://usafacts.org/answers/how-much-does-medicaid-cost-in-the-us/state/massachusetts/',
    },
    {
      name: 'Centers for Medicare & Medicaid Services — $10 Billion in Second Year of Rural Health Transformation Awards (Nov 9, 2026)',
      url: 'https://www.cms.gov/newsroom/press-releases/trump-administration-announces-10-billion-second-year-rural-health-transformation-awards-all-50',
    },
    {
      name: 'Spoonfuls — All Eyes on SNAP (updated Nov 25, 2026)',
      url: 'https://spoonfuls.org/blog/all-eyes-on-snap',
    },
    {
      name: 'Federal Transit Administration — MBTA Green Line Transformation advances to Engineering phase (Nov 21, 2026)',
      url: 'https://www.transit.dot.gov/about/news/us-department-transportation-advances-mbtas-green-line-modernization-project-next-phase',
    },
    {
      name: 'Congressional Budget Office — Monthly Budget Review: Summary for Fiscal Year 2026 (Nov 9, 2026)',
      url: 'https://www.cbo.gov/publication/61986',
    },
  ],
  relatedSlugs: ['where-does-us-federal-budget-go', 'federal-deficit-2026-how-big', 'federal-spending-washington'],
};

export { data as federalSpendingMassachusetts };
