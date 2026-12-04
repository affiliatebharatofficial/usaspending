import type { ArticleData } from '../types';
import { estimateReadingTime } from '../types';

const sections: ArticleData['sections'] = [
  {
    id: 'the-big-picture',
    heading: "Colorado's $32.33 Billion Federal Footprint",
    paragraphs: [
      "On November 11, 2026, Gen. Stephen Whiting stood in Huntsville, Alabama, and announced that 200 U.S. Space Command personnel are now permanently assigned to Redstone Arsenal — a year-end staffing target reached about six weeks early, up from zero when President Trump announced the headquarters move on September 2, 2025. The milestone is the news hook for this article, and it is a fitting one for Colorado: no state in this series is watching a bigger piece of its federal economy walk out the door, and no state is fighting the move harder — Colorado sued the administration on October 29, 2025, and amended the suit on January 8, 2026, to add new grievances. This article follows the federal money through the space bases, the missile-warning mountain, the retirement checks, the Medicaid program, the research labs, and the public lands.",
      "Our modeled figures put total federal spending flowing into Colorado at about $32.33 billion on a fiscal 2026 basis — roughly 0.44 percent of the $7.396 trillion national total, spread across 5.88 million Colorado residents at about $5,500 per resident. The mix is contract-heavy in the model, at $17.78 billion in prime contracts (55 percent), $11.31 billion in grants and assistance (35 percent), and $3.23 billion in other federal awards (10 percent). That profile reflects what Colorado is for the federal government: a space-and-defense state where Lockheed Martin builds satellites and the Air Force and Space Force run five major installations, a retirement state where Social Security is the fastest-growing caseload in the country, a health-care state where Health First Colorado covers about 1.1 million people, a research state anchored by CU Boulder and the National Laboratory of the Rockies, and a public-lands state where the federal government owns more than a third of the ground. See the state breakdown at /states/colorado and the full national picture at /spending-breakdown.",
      "An important honesty note before we go further: state-level figures are modeled estimates for comparison, not audited award records. They show the order of magnitude and the composition of the federal footprint; they are not a cash register. And Colorado exposes the model's limits immediately, in the same way Illinois, Ohio, Pennsylvania, Georgia, North Carolina, Michigan, Washington, and Massachusetts did. Social Security paid Colorado residents $24.3 billion in 2025, and the federal share of the state's Medicaid program was $8.16 billion in fiscal year 2024 — $32.5 billion combined, already more than the entire $32.33 billion modeled total, before a single dollar of defense contracts, research grants, or transit money is counted. The real federal flow into Colorado is far larger: USAspending.gov prime-award data puts all federal awards with work in Colorado at $70.66 billion in fiscal 2026, or $11,753 per resident. Treat the $32.33 billion as a floor and a comparison tool, not a ceiling. Where a figure comes from the Treasury's Monthly Treasury Statement (MTS), it is labeled FY2026 final — October 1, 2025 through September 30, 2026. One distinction to keep straight throughout this article: a contract ceiling or total award value is the maximum that may be ordered, not money paid — and a task order's headline value is not the amount obligated at award.",
    ],
    callout: {
      type: 'info',
      text: 'All FY2026 figures are finals from the September 2026 Monthly Treasury Statement (published October 16, 2026): $7.396 trillion in outlays, $5.403 trillion in receipts, a $1.992 trillion deficit. The CBO summary released November 9, 2026 confirms the same totals. The October 2026 deficit — the first month of FY2027 — was $404 billion by the Treasury\'s own statement, released November 12, a record for the month. Federal funding runs out on December 11, 2026, when the 72-day stopgap signed in September expires.',
    },
    chart: {
      title: 'How Federal Money Reaches Colorado, FY2026 Basis ($B)',
      caption:
        'Modeled estimates from the site\'s Colorado state page (usaspending.us/states/colorado), FY2026 basis. The model splits the total 55/35/10 across contracts, grants, and other awards — but as the rest of this article shows, the real award total is more than twice the modeled figure.',
      type: 'bar',
      unit: '$B',
      data: [
        { label: 'Prime contracts', value: 17.78 },
        { label: 'Grants & assistance', value: 11.31 },
        { label: 'Other federal awards', value: 3.23 },
      ],
    },
  },
  {
    id: 'space-command',
    heading: 'Space Command Leaves — But the Mountain Stays',
    paragraphs: [
      "The move is real, and it is moving fast. President Trump announced on September 2, 2025 that U.S. Space Command headquarters would relocate from Peterson Space Force Base in Colorado Springs to Redstone Arsenal in Huntsville, Alabama — reversing the Biden administration's 2023 decision to keep it in Colorado and returning to Trump's original 2021 plan. The first personnel transition took place on April 15, 2026, when the command took operational control of its first facility at Redstone. On November 11, 2026, Gen. Stephen Whiting, the command's commander, told reporters at a Veterans Day event in Huntsville that 200 personnel are now working permanently at Redstone — the year-end 2026 target, reached about six weeks early, up from zero when the move was announced. The command aims for 900 personnel in Huntsville by the end of 2028 and a permanent headquarters for about 1,800 people, with groundbreaking planned for 2027 and completion around late 2031 or 2032. About 1,400 of the command's roughly 1,700 positions are involved in the relocation. Whiting, who plans to retire in January 2027, said the November 11 visit would likely be his last in uniform.",
      "Colorado is not letting it go quietly. On October 29, 2025, Attorney General Phil Weiser sued the Trump administration in federal court in Denver, arguing the relocation was punishment for Colorado's mail-in voting system — the president said at the September 2 announcement that Colorado's mail-in voting was a big factor in the decision — and that the move violated statutory basing procedures and notice requirements to Congress. On January 8, 2026, Weiser amended the suit to add further claims: the administration's actions on food benefits, an effort to dismantle the National Center for Atmospheric Research in Boulder, and cuts to federal funds, including a December 16 announcement terminating $109 million in transportation funding for Colorado and planning to end another $615 million in Department of Energy funding for the state. The suit asks a judge to declare the move unconstitutional and unlawful and to block it. Not everyone in Colorado backs the fight: the Colorado Springs Chamber & Economic Development Corporation plans an amicus brief opposing the suit, arguing it could harm military readiness, and Rep. Jeff Crank, who represents Colorado Springs in Congress, supports the chamber's position — a split that says plenty about how the region is hedging its bets.",
      "What the move does not take is the mission that made Colorado Springs the space capital in the first place. NORAD and U.S. Northern Command remain headquartered at Peterson Space Force Base. Schriever Space Force Base runs space operations and missile warning, Buckley Space Force Base hosts Space Delta 4, the missile-warning wing, Fort Carson is home to the 4th Infantry Division, and the Air Force Academy sits north of the city. And the most famous installation of all — Cheyenne Mountain — is not going anywhere: on December 1, 2026, Space Systems Command at Peterson awarded Amentum an $84.5 million sole-source bridge task order to keep operating and sustaining the computer systems NORAD uses at Cheyenne Mountain to warn of missile, air, and space attacks, through December 20, 2027. Only $8.3 million in fiscal 2027 operations and maintenance funds was obligated at award, and the work spans Cheyenne Mountain and Peterson in Colorado, Offutt Air Force Base in Nebraska, and Vandenberg Space Force Base in California — so the $84.5 million is not Colorado-only money. The bridge covers the gap until Amentum's roughly $572 million seven-year follow-on contract, won in September 2026 and running through September 2033, takes over. The headquarters may be moving to Alabama, but the mountain that watches the skies stays in Colorado.",
      "And while the headquarters leaves, something is moving in the other direction. The Space Force's Infrastructure Portfolio Acquisition Executive — the office that buys and builds the service's test ranges, training infrastructure and facilities — has relocated from Los Angeles to Peterson Space Force Base in Colorado Springs. Col. Richard R. Beckman took charge of the office on August 6, 2026, leading a 300-member team that executes a $500 million annual budget over a $4 billion infrastructure portfolio. Rep. Jeff Crank has suggested the move could bring about 500 jobs in total, most already moved or stood up — treat that as his estimate; the verified team size is 300. The same expansion brought a second announcement in June 2026: the Defense Department plans a $250 million Space Force Operations Facility at Schriever Space Force Base, expected to support about 2,500 civilian jobs — announced and expected, with no construction schedule released yet, so it is a pipeline, not a payroll.",
    ],
    chart: {
      title: 'U.S. Space Command Personnel at Redstone Arsenal',
      caption:
        'Zero personnel at Redstone when the move was announced in September 2025; 200 permanently assigned by November 11, 2026 (Gen. Whiting); 900 targeted by the end of 2028; about 1,800 when the permanent headquarters opens around late 2031 or 2032. Source: U.S. Space Command (spacecom.mil) and Huntsville Commerce Report.',
      type: 'bar',
      unit: 'personnel',
      data: [
        { label: 'Sep 2025 (announcement)', value: 0 },
        { label: 'Nov 2026 (now)', value: 200 },
        { label: 'End of 2028 (target)', value: 900 },
        { label: 'Permanent HQ, ~2031-32', value: 1800 },
      ],
    },
  },
  {
    id: 'defense-contracts',
    heading: 'Lockheed Country: Satellites, GPS, and the Orion Capsule',
    paragraphs: [
      "If the headquarters is leaving, the factories are not. Federal contract obligations for work performed in Colorado totaled $14.54 billion in fiscal 2026 across 23,258 awards — $2,518 per resident — and the Department of Defense accounted for $8.00 billion of it, 55 percent. Veterans Affairs was second at $1.60 billion, the Department of Energy third at $1.09 billion, NASA fourth at $1.03 billion, Homeland Security at $585.9 million, and the General Services Administration at $494.4 million. The largest contractor in the state is Lockheed Martin, at $2.31 billion in fiscal 2026 obligations — 15.9 percent of all contract money in Colorado — and the biggest awards with work in the state are the ones that define Colorado's space economy: Lockheed's Orion crew capsule program, a $15.58 billion total award value for the design, development, test, and evaluation of the spacecraft that will carry astronauts around the Moon; the GPS III Follow-On program, a $4.62 billion total award value for the next generation of navigation satellites built in Littleton; Bechtel National's $4.56 billion award for the Pueblo chemical-agent destruction program; and Sierra Nevada's $3.42 billion Survivable Airborne Operations Center award. Those are total award values across the life of each contract, not single-year spending — the distinction this article promised to keep straight. Nationally, defense totaled $965.2 billion in FY2026 finals. Full category data: /categories/defense-military.",
      "The pipeline keeps refilling even as the headquarters leaves. On November 30, 2026, the Space Force awarded Raytheon of Aurora, Colorado, a $13.3 million modification to its GPS Next Generation Operational Control System (OCX) contract — a study of whether GPS monitoring station equipment built for OCX can be reused. Only $2.28 million in fiscal 2026 research funds was obligated at award, work runs through March 31, 2027, and the modification lifts the contract's cumulative face value to $4.65 billion. The study exists because OCX itself was cancelled: in April 2026 the Space Force terminated Raytheon's long-delayed GPS ground-control program after years of technical problems and cost overruns that had pushed its cost to about $6.27 billion. The $13.3 million is a small salvage operation on a very expensive failure — and a reminder that Colorado's space economy is built on programs that can be cancelled as fast as they can be awarded. The same December 1 contract announcements that carried the Raytheon modification also carried the $84.5 million Amentum bridge for Cheyenne Mountain, awarded by Space Systems Command at Peterson — the two awards, announced on the same day, are Colorado's defense story in miniature: one contract keeps the mountain running, the other studies what to salvage from a cancelled program.",
      "The defense footprint is wider than the space programs. Fort Carson anchors the Army presence in the state, the Department of Veterans Affairs obligated $6.53 billion in Colorado in fiscal 2026 — the fourth-largest agency total in the state, covering benefits as well as contracts, including the Rocky Mountain Regional VA Medical Center in Aurora — and the Department of Energy's $1.09 billion in contracts flows largely to the Golden laboratory discussed below. But the concentration is the story: one company, Lockheed Martin, takes about one dollar in six of all contract money in the state, and the two largest programs — Orion and GPS III — are both space programs whose futures depend on NASA and Space Force budgets that Congress must keep funding past December 11. Colorado's defense economy is a bet on space, and the headquarters move is the first test of whether that bet survives losing the command itself.",
    ],
    chart: {
      title: 'Federal Contract Obligations in Colorado by Agency, FY2026 ($B)',
      caption:
        'Contract obligations for work performed in Colorado, fiscal year 2026 (October 1, 2025 to September 30, 2026), from USAspending.gov data. Defense is 55% of the total. Source: uxcontract.com state profile.',
      type: 'bar',
      unit: '$B',
      data: [
        { label: 'Department of Defense', value: 8.0 },
        { label: 'Veterans Affairs', value: 1.6 },
        { label: 'Department of Energy', value: 1.09 },
        { label: 'NASA', value: 1.03 },
        { label: 'Homeland Security', value: 0.59 },
      ],
    },
  },
  {
    id: 'retirees',
    heading: 'The Fastest-Growing Retirement State in America',
    paragraphs: [
      "The single largest federal flow into Colorado is also the quietest: retirement checks — and Colorado's is growing faster than any other state's. As of December 2025, 1,035,297 Colorado residents received Social Security benefits, according to the Social Security Administration — 831,752 retired workers, 76,220 disabled workers, 51,038 widow(er)s and parents, 33,118 spouses, and 43,169 children. The agency paid them a combined $2.11 billion per month, or about $25.3 billion on an annualized basis, and $24.3 billion in total benefits across calendar year 2025 — $20.2 billion in retirement benefits, $2.4 billion to survivors, and $1.7 billion in disability. That is 17.2 percent of everyone who lives in the state. Nationally, Social Security is the largest federal outlay by far — $1,667.1 billion in FY2026 finals — and Colorado absorbs about 1.5 percent of it. Category detail: /categories/social-security-spending.",
      "What makes Colorado stand out is the growth. Colorado added 48,222 Social Security beneficiaries in 2025, a 4.89 percent increase — the fastest caseload growth in the country — as retirees kept moving to the state and the Baby Boom kept aging into benefits. Colorado's checks also run larger than most states': the average retired worker in Colorado received $2,163.50 a month in December 2025 — the eleventh-highest average in the country, against a national average of $2,071.30 — reflecting a lifetime of covered earnings in the state's high-wage economy: aerospace engineers in the Denver metro, energy workers on the Western Slope, and professionals in Boulder and Fort Collins. The 2.8 percent cost-of-living adjustment for 2026 added about $60 a month to the average check, and the adjustment for 2027 is bigger still: on October 14, 2026, the Social Security Administration announced a 3.6 percent COLA for 2027 — the fifth-largest in 35 years — worth about $75 a month to the average retired worker nationally, and about $78 a month to the average Colorado retiree, taking the state average to roughly $2,241 from January 2027. On top of the retirement program, 67,184 Colorado residents received federally administered Supplemental Security Income payments in December 2025, totaling $49.0 million for the month — the safety net underneath the safety net.",
      "That growth is the point. Colorado is younger than the national average on Social Security — 17.2 percent of residents receive benefits, against about 20.7 percent nationally — which is exactly why the modeled total still undershoots so badly: add Medicaid's $8.16 billion federal share and the two biggest programs alone exceed the model before a single dollar of defense contracts, research grants, or transit money is counted. The retirement engine is not a quirk of Colorado's federal story; it is the foundation, and it is growing faster here than anywhere else in America — which means the gap between what the model says Colorado gets and what it actually gets will only widen.",
    ],
  },
  {
    id: 'health-medicaid',
    heading: 'Health First Colorado: $8.16 Billion Federal, and a $12 Billion Cut Coming',
    paragraphs: [
      "The largest health program in Colorado is also the one facing the largest federal change. Health First Colorado — the state's Medicaid program — spent a combined $13.92 billion in state and federal money in fiscal year 2024, with the federal government covering 59 percent, about $8.16 billion, and the state covering $5.76 billion. About 1.1 million residents rely on it, roughly 18 percent of the state's population. Colorado gets 50 cents from the federal government for every dollar it spends on most enrollees, the minimum matching rate allowed under federal law, and up to 90 cents for people covered under the Affordable Care Act expansion. It is the biggest single reason the modeled state total undershoots: one program's federal share is more than a quarter of the entire modeled footprint. Category detail: /categories/medicaid-spending.",
      "The 2025 reconciliation law (H.R. 1) is about to shrink that share. KFF estimates the law will cut about $12 billion in federal Medicaid money from Colorado over 2025–2034 — about 14 percent of what the state would otherwise have received — and the state's own health department has warned that by 2031–32 Colorado could lose $1.5 billion to $3.9 billion a year in federal money. The law requires eligibility checks every six months, imposes community-engagement (work, education, or volunteering) requirements on some members, limits retroactive coverage, restricts eligibility for some non-citizens, and cuts the federal funding available through health-care-related taxes that states use to support hospitals. Colorado's Medicaid spending has already doubled in under a decade, the program overspent its budget two years running, and the state's General Fund share of Medicaid has grown about 19 percent a year since 2021–22. The $12 billion cut lands on a program that was already straining the state budget.",
      "Against that squeeze, the state's rural-health program looks small but telling. On November 9, 2026, the Centers for Medicare & Medicaid Services awarded Colorado $197,164,933 for year two of the Rural Health Transformation Program — $197.2 million, down $2,940,671, or 1.47 percent, from $200,105,604 in year one. The program, run by the Colorado Department of Health Care Policy and Financing, funds ten initiatives across the 52 of Colorado's 64 counties classified as rural or frontier, home to about 800,000 residents — from chronic disease prevention and EMS to telehealth, workforce training, and rural value-based care. Colorado's year-two award sits in the middle of the national pack: Texas got $282.0 million, Montana $239.7 million, Georgia $221.7 million, Arizona $165.0 million, and Massachusetts $158.4 million. The $197.2 million rural-health award and the $12 billion Medicaid cut are the same story told twice: Washington is sending targeted grants to rural Colorado while the entitlement that pays for most of its care gets harder to keep.",
    ],
    callout: {
      type: 'warning',
      text: 'Medicaid figures mix vintages: the $8.16 billion federal share is FY2024 (KFF, from CMS data), while enrollment of about 1.1 million and the $12 billion cut estimate are current state and KFF reporting. The $14.7 billion combined figure from USAFacts (MACPAC, including administration) is slightly higher than KFF\'s $13.92 billion benefits total — the two measure different scopes. Treat the $8.16 billion as the most recent published federal-only figure, not a fiscal 2026 final.',
    },
  },
  {
    id: 'public-lands-research',
    heading: 'A Third of the State Is Federal Land — and the Labs Are Under Pressure',
    paragraphs: [
      "More than a third of Colorado belongs to the federal government: 24.1 million acres, 36.3 percent of the state's 66.5 million acres, according to the Congressional Research Service — the ninth-highest share in the country. The Forest Service manages 14.49 million acres, the Bureau of Land Management 8.34 million, the National Park Service 679,000, the Defense Department 421,000, and the Fish and Wildlife Service 183,000. That land is the other half of Colorado's federal story: four national parks — Rocky Mountain, Mesa Verde, Great Sand Dunes, and Black Canyon of the Gunnison — plus eleven national forests, and on the Western Slope, counties where nearly two-thirds of the land is federally owned. The land does not generate the cash flows that contracts and benefits do, but it is why the federal government is Colorado's largest landlord, and why federal land policy — grazing, energy leasing, wildfire, recreation — is state politics in Colorado in a way it is not in most states.",
      "The same federal presence that owns the land also funds the science on it — and that science is under pressure from two directions at once. The National Renewable Energy Laboratory in Golden, the nation's only federal laboratory dedicated to renewable energy, was renamed the National Laboratory of the Rockies by the Department of Energy on December 1, 2025, with a fiscal 2025 budget of about $1.1 billion and roughly 3,675 staff. The lab has cut 114 positions in May 2026 and 134 more later in the year, and the department's fiscal 2027 budget proposal would cut its funding by about 52 percent, roughly $264 million. The University of Colorado Boulder, meanwhile, spent $775.6 million on research and development in fiscal 2025, of which the federal government financed $585.0 million — 75.4 percent, ranking 32nd nationally in federal funding — with NASA, the Department of Commerce (including NOAA), and the National Science Foundation its largest sponsors. Federal research funding is discretionary spending — the part of the budget Congress votes on every year — and it is the part most exposed when deficits run at $2 trillion, net interest payments ($1,051.8 billion in FY2026 finals) now exceed defense itself, and federal funding expires on December 11. A research enterprise built on hundreds of millions of federal dollars a year at one university and one national lab is in the end a bet that Washington keeps choosing to fund science — and the amended Colorado lawsuit's claim that the administration is trying to dismantle the National Center for Atmospheric Research in Boulder shows that bet is now being tested in court.",
      "The food side of the safety net is moving in the same direction as everywhere else, only faster than the national average in one respect and slower in another. In July 2026, about 574,600 Coloradans received SNAP benefits — roughly 9.6 percent of the population — down 5.2 percent from a year earlier, with about $112.2 million in benefits paid that month across roughly 317,000 households, an average of about $194 per person. The November benefits were paused during the federal shutdown, when the Agriculture Department directed states to hold the month's payments — the state warned more than 600,000 Coloradans could be affected. The causes are the same law that is squeezing Medicaid: work requirements now reach adults up to age 64 and parents of children over 14, exemptions for veterans, people experiencing homelessness, and former foster youth are gone, and some refugees and asylees lost eligibility altogether. From October 1, 2026, the federal government also cut its share of SNAP administration costs from 50 percent to 25 percent, leaving Colorado to pay 75 percent. More on SNAP: /blog/snap-food-assistance-spending-explained.",
    ],
    chart: {
      title: 'Federal Land in Colorado by Agency (Million Acres)',
      caption:
        'Federal land administered by five agencies in Colorado, as of September 30, 2024 — 24.12 million acres, 36.3% of the state. Source: Congressional Research Service Report R42346 (updated September 14, 2026).',
      type: 'bar',
      unit: 'M acres',
      data: [
        { label: 'Forest Service', value: 14.49 },
        { label: 'Bureau of Land Management', value: 8.34 },
        { label: 'National Park Service', value: 0.68 },
        { label: 'Department of Defense', value: 0.42 },
        { label: 'Fish & Wildlife Service', value: 0.18 },
      ],
    },
  },
  {
    id: 'per-resident',
    heading: 'Small Per-Person Number, Enormous Asterisk',
    paragraphs: [
      "By the population-based model, Colorado looks mid-pack per person: roughly $5,500 per resident, tied with Illinois and Washington — below Ohio ($5,900), and above Pennsylvania and Virginia ($5,100 each), New York ($4,700), Michigan and Florida ($4,300 each), Massachusetts, Texas, and North Carolina ($3,900 each), and Georgia and California ($3,500 each). The arithmetic is straightforward: 5.88 million people is a mid-sized denominator, and the formula assigns every state a per-capita figure in a narrow band, and Colorado drew near the top of it. But the per-resident number is mostly a modeling artifact: the formula cannot see that Colorado concentrates an unusual amount of federal activity per head — the country's densest cluster of military space installations, the fastest-growing Social Security caseload in America, and a third of the state in federal land — all inside one state.",
      "But Colorado carries the same asterisk as Illinois, Ohio, Pennsylvania, Georgia, North Carolina, Michigan, Washington, and Massachusetts — only larger. Social Security ($24.3 billion paid in 2025) plus the federal share of Medicaid ($8.16 billion) already exceeds the $32.33 billion modeled total by about $200 million before a single dollar of defense, science, transit, or food assistance is counted — and on an annualized basis the Social Security figure alone is $25.3 billion, pushing the two-program total to about $33.5 billion. Federal contract obligations alone — $14.54 billion in fiscal 2026 — are 45 percent of the entire modeled total, and the real award total of $70.66 billion is more than double it. The real federal flow into Colorado is far larger than the model — how much larger, nobody can say precisely, because the Treasury does not publish a state-by-state cash register. That is the honest limit of this article and of every state spotlight in this series.",
      "For fair comparisons, benchmark Colorado against other mid-sized states — Washington, Massachusetts, Michigan, North Carolina — not small states where a single lab or base makes per-capita figures soar. And remember the category mix: Colorado is the state where the federal government is moving a combatant command headquarters to Alabama while keeping the missile-warning mountain, paying the fastest-growing retirement caseload in the country, insuring about 1.1 million people through Health First Colorado while preparing to cut $12 billion from it, funding $585 million of university research in Boulder while proposing to halve the budget of the national lab in Golden, and owning more than a third of the ground — all at once, in a year when the national deficit hit $2 trillion, the first month of the new fiscal year opened with a $404 billion shortfall, and federal funding expires on December 11. The $32.33 billion is the footprint. The story is what it is made of. Compare states at /states/colorado and /states/arizona.",
    ],
  },
];

export const data: ArticleData = {
  slug: 'federal-spending-colorado',
  title: 'Federal Spending in Colorado: Space Command and Public Lands',
  description:
    'Federal spending in Colorado runs about $32.3B a year on a modeled basis — but Social Security ($24.3B) and Medicaid ($8.2B) alone exceed it. Inside: Space Command\'s move to Huntsville, the $84.5M Cheyenne Mountain contract, and a third of the state in federal land.',
  keyword: 'federal spending in colorado',
  category: 'State Spotlights',
  datePublished: '2026-12-04',
  dateModified: '2026-12-04',
  readingTime: estimateReadingTime(sections),
  quickTakeaways: [
    { label: '$32.33B', text: 'Modeled federal spending flowing into Colorado on a FY2026 basis — about $5,500 per resident across 5.88 million people, with prime contracts (55%) dominating the mix. The model understates Colorado badly: Social Security ($24.3B paid in 2025) plus the federal share of Medicaid ($8.16B) already exceed the modeled total, and real prime awards were $70.66B in FY2026.' },
    { label: '200 personnel, 6 weeks early', text: 'On November 11, 2026, Gen. Stephen Whiting announced 200 U.S. Space Command personnel are now permanently assigned to Redstone Arsenal in Huntsville — the year-end target, met about six weeks early, up from zero when the move was announced in September 2025. Colorado sued on October 29, 2025 to block it.' },
    { label: '$84.5M keeps the mountain running', text: 'On December 1, 2026, Space Systems Command awarded Amentum an $84.5 million bridge task order to operate NORAD\'s Cheyenne Mountain attack-warning systems through December 20, 2027 — only $8.3 million was obligated at award, and the work spans Colorado, Nebraska, and California.' },
    { label: '36.3% federal land', text: 'The federal government owns 24.1 million acres of Colorado — 36.3% of the state — the ninth-highest share in the country: 14.49 million acres of Forest Service land and 8.34 million of Bureau of Land Management land.' },
    { label: '$197.2M rural health', text: 'CMS awarded Colorado $197,164,933 for year two of the Rural Health Transformation Program on November 9, 2026 — down 1.47% from $200.1M in year one — funding ten initiatives across 52 rural and frontier counties, even as the reconciliation law prepares to cut about $12B from the state\'s Medicaid program over a decade.' },
  ],
  sections,
  faqs: [
    {
      question: 'How much federal spending does Colorado receive?',
      answer:
        'Our modeled estimate puts total federal spending flowing into Colorado at roughly $32.33 billion on a fiscal 2026 basis — about 0.44% of the $7.396 trillion national total, or $5,500 per resident across 5.88 million people. State-level figures are modeled estimates for comparison, not audited award records. The model understates Colorado: Social Security ($24.3 billion paid in 2025) plus the federal share of Medicaid ($8.16 billion) already exceed the modeled total, and USAspending.gov prime-award data puts all federal awards with work in Colorado at $70.66 billion in fiscal 2026, or $11,753 per resident.',
    },
    {
      question: 'Is Space Command really leaving Colorado?',
      answer:
        'Yes — the headquarters is moving to Redstone Arsenal in Huntsville, Alabama. President Trump announced the relocation on September 2, 2025. On November 11, 2026, Gen. Stephen Whiting announced 200 personnel are now permanently assigned to Redstone, the year-end target met about six weeks early, with 900 targeted by the end of 2028 and a permanent headquarters for about 1,800 people expected around late 2031 or 2032. Colorado sued on October 29, 2025 to block the move, arguing it was retaliation for the state\'s mail-in voting system. But NORAD, U.S. Northern Command, Schriever, Buckley, Fort Carson, and the Air Force Academy stay in Colorado, as does Cheyenne Mountain.',
    },
    {
      question: 'What is the Amentum Cheyenne Mountain contract?',
      answer:
        'On December 1, 2026, Space Systems Command at Peterson Space Force Base awarded Amentum Technology Inc. an $84,484,985 sole-source bridge task order to keep operating and sustaining the computer systems NORAD uses at Cheyenne Mountain to warn of missile, air, and space attacks, through December 20, 2027. Only $8,304,908 in fiscal 2027 operations and maintenance funds was obligated at award. The work takes place at Cheyenne Mountain and Peterson in Colorado, Offutt Air Force Base in Nebraska, and Vandenberg Space Force Base in California — so the $84.5 million is not Colorado-only money. It bridges to Amentum\'s roughly $572 million seven-year follow-on contract, won in September 2026 and running through September 2033.',
    },
    {
      question: 'How many people in Colorado get Social Security?',
      answer:
        'As of December 2025, 1,035,297 Colorado residents received Social Security benefits — 831,752 retired workers, 76,220 disabled workers, and the rest survivors, spouses, and children — and the Social Security Administration paid them $2.11 billion per month, about $25.3 billion annualized, and $24.3 billion across calendar year 2025. That is 17.2% of the state\'s population. Colorado added 48,222 beneficiaries in 2025, a 4.89% increase — the fastest caseload growth in the country. Retired workers in Colorado average $2,163.50 a month, the eleventh-highest average in the country, and the 3.6% COLA for 2027 takes that to roughly $2,241 from January 2027.',
    },
    {
      question: 'How big is Colorado’s Medicaid program, and what is happening to it?',
      answer:
        'Health First Colorado, the state\'s Medicaid program, spent a combined $13.92 billion in fiscal year 2024, with the federal government covering 59%, about $8.16 billion. About 1.1 million residents rely on it, roughly 18% of the state\'s population. The 2025 reconciliation law (H.R. 1) is estimated to cut about $12 billion in federal Medicaid money from Colorado over 2025–2034, about 14% of what the state would otherwise have received. Separately, CMS awarded Colorado $197.2 million for year two of the Rural Health Transformation Program on November 9, 2026, down 1.47% from $200.1 million in year one.',
    },
    {
      question: 'How much of Colorado is federal land?',
      answer:
        'The federal government owns 24.1 million acres of Colorado — 36.3% of the state\'s 66.5 million acres, the ninth-highest share in the country, according to the Congressional Research Service. The Forest Service manages 14.49 million acres, the Bureau of Land Management 8.34 million, the National Park Service 679,000, the Defense Department 421,000, and the Fish and Wildlife Service 183,000. The state has four national parks — Rocky Mountain, Mesa Verde, Great Sand Dunes, and Black Canyon of the Gunnison — and eleven national forests.',
    },
  ],
  sources: [
    {
      name: 'U.S. Space Command — U.S. Space Command Achieves Key Milestone with 200 Personnel on Redstone Arsenal (Nov 2026)',
      url: 'http://www.spacecom.mil/Newsroom/News/Article-Display/Article/4649893/us-space-command-achieves-key-milestone-with-200-personnel-on-redstone-arsenal/',
    },
    {
      name: 'Huntsville Commerce Report — Space Command Huntsville: 200 Personnel Now at Redstone (Nov 2026)',
      url: 'https://www.huntsvillecommerce.com/u-s-space-command-has-200-personnel-in-huntsville-whiting-says/',
    },
    {
      name: 'U.S. Space Force — New leadership takes charge of Space Force Infrastructure PAE (Aug 6, 2026)',
      url: 'https://www.af.mil/News/Commentaries/Article/4565504/new-leadership-takes-charge-of-space-force-infrastructure-pae/',
    },
    {
      name: 'Business Facilities — Space Force Shifts $4B Infrastructure Portfolio To Colorado Base (Aug 20, 2026)',
      url: 'https://businessfacilities.com/space-force-shifts-4b-infrastructure-portfolio-to-colorado-base/',
    },
    {
      name: 'U.S. Department of War — Contracts for Dec. 1, 2026 (Amentum $84.5M; Raytheon $13.3M)',
      url: 'https://www.war.gov/News/Contracts/Contract/Article/4662062/contracts-for-dec-1-2026/',
    },
    {
      name: 'Military Times — Colorado sues Trump administration over Space Command move to Alabama (Oct 31, 2025)',
      url: 'https://www.militarytimes.com/news/your-military/2025/10/31/colorado-attorney-general-sues-over-space-command-move-to-alabama/',
    },
    {
      name: 'Colorado Attorney General — Weiser fights back against Trump’s revenge campaign on Colorado (Jan 8, 2026)',
      url: 'https://coag.gov/press-releases/weiser-fights-back-against-trumps-revenge-campaign-on-colorado/',
    },
    {
      name: 'HHS / CMS — Trump Administration Announces $10 Billion in Second Year of Rural Health Transformation Awards (Nov 9, 2026)',
      url: 'https://www.hhs.gov/press-room/trump-administration-awards-10-billion-rural-health-transformation-program-year-two.html',
    },
    {
      name: 'Social Security Administration — Congressional Statistics, 2025: Colorado (December 2025)',
      url: 'https://www.ssa.gov/policy/docs/factsheets/cong_stats/2025/co.pdf',
    },
    {
      name: 'Social Security Administration — Annual Statistical Supplement, 2026, Table 5.J1 (Colorado benefits paid, 2025)',
      url: 'https://www.ssa.gov/policy/docs/statcomps/supplement/2026/5j.html',
    },
    {
      name: 'Social Security Administration — Social Security Announces 3.6 Percent Benefit Increase for 2027 (Oct 14, 2026)',
      url: 'https://www.ssa.gov/news/en/press/releases/2026-10-14.html',
    },
    {
      name: 'KFF — Federal and State Share of Medicaid Spending, FY2024 (Colorado: $8.16B federal)',
      url: 'https://www.kff.org/medicaid/state-indicator/federalstate-share-of-spending/',
    },
    {
      name: 'uxcontract — Federal Contracts in Colorado (FY2026), from USAspending.gov',
      url: 'https://uxcontract.com/states/colorado',
    },
    {
      name: 'SpendQuery — Federal contracts and spending in Colorado, FY2026 ($70.66B)',
      url: 'https://spendquery.com/place?code=CO',
    },
    {
      name: 'Congressional Research Service — Federal Land Ownership: Overview and Data (R42346, updated Sept 2026)',
      url: 'https://preservepublicland.org/lists/federal-land-by-state/',
    },
    {
      name: 'University of Colorado Boulder — CU Boulder research fact sheet (FY2024: $495.4M federal)',
      url: 'https://www.colorado.edu/news/formedia/cu-boulder-research-fact-sheet',
    },
    {
      name: 'NSF HERD Survey FY2025 — University of Colorado Boulder research expenditures ($775.6M; $585.0M federal)',
      url: 'https://streamlyne.com/herd-visualizer/institutions/university-of-colorado-boulder/',
    },
    {
      name: 'Wikipedia — National Renewable Energy Laboratory (renamed National Laboratory of the Rockies, Dec 1, 2025; FY2025 budget $1.1B)',
      url: 'https://en.wikipedia.org/wiki/National_Renewable_Energy_Laboratory',
    },
    {
      name: 'PV Tech — US proposes 52% cut to National Laboratory of the Rockies funding (FY2027 budget proposal)',
      url: 'https://www.pv-tech.org/us-doe-proposes-52-cut-to-national-laboratory-of-the-rockies-funding/',
    },
    {
      name: 'USDA Food and Nutrition Service — SNAP: Number of Persons Participating (July 2026: Colorado 574,601)',
      url: 'https://fns-prod.azureedge.us/sites/default/files/resource-files/snap-persons-10.pdf',
    },
    {
      name: 'Congressional Budget Office — Monthly Budget Review: Summary for Fiscal Year 2026 (Nov 9, 2026)',
      url: 'https://www.cbo.gov/publication/61986',
    },
  ],
  relatedSlugs: ['where-does-us-federal-budget-go', 'federal-deficit-2026-how-big', 'federal-spending-washington'],
};

export { data as federalSpendingColorado };
