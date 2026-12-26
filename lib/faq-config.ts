import { vegasMarket } from "@/lib/vegas-market";
/**
 * Domain-aware FAQ sets for Dr. Jan Duffy's real estate network.
 * Keyed by DomainConfig.pageType — each pageType gets targeted Q&A
 * that matches what real visitors on that domain are actually asking.
 */

export interface FAQ {
  question: string;
  answer: string;
}

// ─── PAGE-TYPE FAQ SETS ────────────────────────────────────────────────────

export const FAQ_BY_PAGE_TYPE: Record<string, FAQ[]> = {
  community: [
    {
      question: "What is the current median home price in this community?",
      answer:
        "Medians move with recent closed sales. Call or text Dr. Jan at (702) 500-1942 for a current MLS pull on the streets and floor plans you care about.",
    },
    {
      question: "How long do homes stay on the market here?",
      answer:
        "Days on market vary by price, condition, and how the home is priced against recent comps. Dr. Jan reviews live MLS timing for the specific homes you are considering.",
    },
    {
      question: "Are there HOA fees in this community?",
      answer:
        "Many master-planned Las Vegas communities have HOA dues. Dr. Jan will confirm the current amount, what it covers, and any special assessments for a specific address before you write an offer.",
    },
    {
      question: "What new construction options are available?",
      answer:
        "Builder inventory and incentives change often. Dr. Jan helps you compare active collections, lot premiums, and option packages so you can tour with a clear budget.",
    },
    {
      question: "Can I use a buyer's agent for new construction?",
      answer:
        "Yes. An independent buyer's agent like Dr. Jan reviews the builder contract, upgrades, and incentives, and represents your interests while on-site sales staff represent the builder. Call (702) 500-1942 before your first model visit.",
    },
    {
      question: "What schools serve this community?",
      answer:
        "School assignments are based on your specific address. Dr. Jan can provide the assigned school names for any home you're considering in this community.",
    },
  ],

  luxury: [
    {
      question: "What defines 'luxury' in the Las Vegas real estate market?",
      answer:
        "In Las Vegas, luxury typically starts at $1M+ with guard-gated access, premium finishes, and resort-style amenities. The top tier — $3M+ — includes custom builds, golf-front lots, and Strip view penthouses. Dr. Jan specializes in all tiers and knows which listings offer true value vs. inflated pricing.",
    },
    {
      question: "Are luxury homes in Las Vegas a good investment?",
      answer:
        "No one can promise appreciation. In The Ridges in Summerlin, 56 homes sold in the 12 months to November 2026 at an average of about $3.3 million (Rechat market data). Nevada has no state income tax, which many out-of-state buyers weigh. Dr. Jan pulls recent sales for the exact neighborhood before you decide.",
    },
    {
      question: "How discreet is the buying process for high-value properties?",
      answer:
        "Very. Dr. Jan regularly handles off-market transactions and can structure showings privately. Many luxury listings in Las Vegas never appear on the public MLS — call (702) 500-1942 for confidential access.",
    },
    {
      question: "What financing options exist for luxury properties?",
      answer:
        "Jumbo loans, portfolio lending, and cash purchases are all common in the luxury segment. Dr. Jan works with specialized luxury mortgage advisors who understand high-value transactions and can close quickly without disrupting your privacy.",
    },
    {
      question: "How long do luxury homes typically take to sell?",
      answer:
        "It depends on the neighborhood and the price. In The Ridges, homes took about 49 days on average to sell over the 12 months to November 2026 (Rechat market data). Dr. Jan checks recent sales near your price before setting a list price.",
    },
    {
      question: "Can I tour luxury homes without committing?",
      answer:
        "Absolutely. Dr. Jan arranges private, no-pressure showings at your convenience. Many luxury sellers require pre-qualification before showings — she handles that process discreetly so you can tour freely.",
    },
  ],

  "55plus": [
    {
      question:
        "What are the age requirements for 55+ communities in Las Vegas?",
      answer:
        "Federal law (HUD's Housing for Older Persons Act) requires that 80% of occupied units have at least one resident who is 55+. Most Las Vegas communities enforce this strictly. Dr. Jan knows the exact rules for Sun City Summerlin, Del Webb, Trilogy, and Heritage at Stonebridge.",
    },
    {
      question: "What amenities do Las Vegas 55+ communities offer?",
      answer:
        "Top communities offer golf courses, resort pools, fitness centers, tennis and pickleball courts, social clubs, arts studios, and on-site restaurants. Sun City Summerlin has 3 golf courses and 5 recreation centers. Heritage at Stonebridge has a 27,000 sq ft clubhouse. Dr. Jan Duffy can match your lifestyle priorities to the right community.",
    },
    {
      question: "Are 55+ homes more affordable than standard neighborhoods?",
      answer:
        "It depends on the community. Over the 12 months to November 2026, homes in Sun City Aliante averaged about $380,500, Sun City Summerlin about $504,400 and Sun City Anthem about $635,700 (Rechat market data, all home types). Dr. Jan pulls recent sales for the community and floor plan you are considering.",
    },
    {
      question: "Can family members under 55 visit or live with me?",
      answer:
        "Visiting family is always welcome. Permanent residents under 55 are permitted under the 20% rule, but this varies by community. Spouses under 55 are typically allowed if the primary resident qualifies. Dr. Jan will clarify the exact rules for your target community before you purchase.",
    },
    {
      question: "How is the resale market for 55+ homes?",
      answer:
        "Strong and growing. Baby Boomers are retiring in record numbers and Nevada's tax advantages make Las Vegas a top relocation destination. Dr. Jan has sold more Sun City Summerlin homes than any other agent and sees consistent demand — often with multiple offers on well-priced listings.",
    },
    {
      question:
        "What's the difference between Sun City, Del Webb, and Trilogy?",
      answer:
        "Sun City Summerlin (built 1988–2003) is the most established — larger lots, mature landscaping, proven community culture. Del Webb communities are newer with modern floor plans. Trilogy at Sunstone is the newest, with luxury-level amenities. Dr. Jan offers a free community comparison consultation — call (702) 500-1942.",
    },
  ],

  search: [
    {
      question: "How current is your MLS data?",
      answer:
        "Dr. Jan pulls directly from the Las Vegas MLS, which updates every 15 minutes. Unlike public portals that can lag 24–72 hours, you'll see new listings, price drops, and status changes in real time when working with her directly.",
    },
    {
      question: "What's the fastest way to find a home before it sells?",
      answer:
        "Sign up for a personalized RealScout search. Dr. Jan sets up automated alerts matched to your exact criteria — you get notified the moment a qualifying home hits the market, often before buyers using public portals even see it.",
    },
    {
      question: "What is the current Las Vegas market like for buyers?",
      answer:
        `In ${vegasMarket.month}, Las Vegas had nearly ${vegasMarket.lvr.monthsSupply} months of supply, up from about ${vegasMarket.lvr.monthsSupplyLastYear} a year earlier (Las Vegas REALTORS). Well-priced homes still sell: ${vegasMarket.lvr.soldWithin30} sold within 30 days. Higher price points give buyers more negotiating room. Dr. Jan adjusts strategy by price point and neighborhood.`,
    },
    {
      question: "Do I need a pre-approval before I start looking?",
      answer:
        "Not to start looking — but you'll need one before making an offer. Dr. Jan recommends getting pre-approved early so you're ready to move fast on good properties. She works with trusted local lenders who can turn pre-approvals around in 24 hours.",
    },
    {
      question: "Are there homes available under $400K in Las Vegas?",
      answer:
        "Yes — the North Las Vegas and East Las Vegas submarkets have solid inventory under $400K. Condos and townhomes in Henderson and Summerlin also hit this price point. Dr. Jan will show you exactly what's available in your budget right now — call (702) 500-1942.",
    },
    {
      question: "How do I make a competitive offer in Las Vegas?",
      answer:
        "Strong pre-approval, clean contract terms, flexible close date, and realistic pricing. Dr. Jan's offer strategy — refined over 500+ transactions — consistently wins in competitive situations. She'll advise on escalation clauses, appraisal gaps, and seller concessions specific to each listing.",
    },
  ],

  lifestyle: [
    {
      question: "Why are people moving from California to Las Vegas?",
      answer:
        "Nevada has no state income tax, and home prices are lower than in many California markets: the Las Vegas Valley single-family median was $476,000 in November 2026 (Las Vegas REALTORS). Dr. Jan can compare costs for a specific address with you.",
    },
    {
      question:
        "Which Las Vegas neighborhoods should California relocators compare?",
      answer:
        "Start with Summerlin on the west side, plus Green Valley and MacDonald Ranch in Henderson. Compare commute times, HOA fees, home sizes, and amenities for each, and check drive times to Harry Reid International Airport if you will still fly to California for work.",
    },
    {
      question:
        "How does the buying process work if I'm relocating from out of state?",
      answer:
        "Dr. Jan specializes in relocation buyers. She conducts live video tours, sends detailed neighborhood comparisons, and can represent you through the entire process remotely if needed. Most relocation clients close without ever physically visiting until moving day.",
    },
    {
      question: "What should I compare when choosing a Las Vegas neighborhood?",
      answer:
        "Compare commute times, HOA fees, home and lot sizes, and amenities such as parks and recreation centers. For schools, check each address's zone with the Clark County School District. Dr. Jan gives every relocation client a side-by-side comparison before they tour.",
    },
    {
      question: "What hidden costs should I know about moving to Nevada?",
      answer:
        "Nevada has no state income tax, and property tax rates differ by county and assessed value. HOA dues vary by community. Dr. Jan can walk a relocation client through a cost comparison for a specific address before they commit.",
    },
    {
      question: "How fast can I close if I find the right home?",
      answer:
        "Cash buyers can close in 7–10 days. Financed buyers typically close in 21–30 days. Dr. Jan's network of local title companies and lenders can expedite the process significantly — important if you have a lease ending or a job start date to hit.",
    },
  ],

  investment: [
    {
      question: "What are typical cap rates for Las Vegas rental properties?",
      answer:
        "Returns depend on the price, rent and costs of each property, so Dr. Jan runs the numbers property by property before you buy — call (702) 500-1942.",
    },
    {
      question: "Is Las Vegas a landlord-friendly state?",
      answer:
        "Nevada has no state income tax. Rental rules and eviction steps are set by state law and can change, so check current rules with a Nevada attorney or property manager before you buy a rental.",
    },
    {
      question: "What neighborhoods have the best rental demand?",
      answer:
        "Henderson and Summerlin command premium rents from long-term tenants. North Las Vegas offers lower entry prices with solid cash flow. Areas near UNLV, the Medical District, and the Strip benefit from short-term rental demand. Dr. Jan maps rental comps by zip code to find the best yield-to-price ratio.",
    },
    {
      question: "Should I buy a short-term or long-term rental property?",
      answer:
        "It depends on your time and on local rules: short-term rentals face city and county limits and need active management. Dr. Jan can compare both options for a specific property.",
    },
    {
      question: "How do I identify undervalued investment properties?",
      answer:
        "Dr. Jan watches for estate sales, divorce sales, and out-of-state owners who've let properties sit. She also tracks price-per-square-foot anomalies by neighborhood. Her investor clients get off-market alerts before properties hit the public MLS.",
    },
    {
      question: "What are the tax benefits of Las Vegas investment properties?",
      answer:
        "Depreciation, mortgage interest deduction, repair deductions, and no Nevada state income tax on rental income. Combined with 1031 exchange options for California investors moving capital to Nevada, the tax advantages are substantial. Dr. Jan works alongside your CPA to structure purchases optimally.",
    },
  ],
};

// ─── DOMAIN-SPECIFIC OVERRIDES ────────────────────────────────────────────
// For key domains where generic pageType FAQs aren't quite right

export const FAQ_DOMAIN_OVERRIDES: Record<string, FAQ[]> = {
  "heritagestoneridgevalue.com": [
    {
      question: "How do I get an accurate Heritage Stonebridge home valuation?",
      answer:
        "Dr. Jan pulls live Heritage Stonebridge comps — every sale in the past 6 months, adjusted for upgrades, floor plan, and lot position. She does this free with no obligation. Call (702) 500-1942 for your personalized valuation.",
    },
    {
      question: "What's my Heritage Stonebridge home worth right now?",
      answer:
        "Heritage Stonebridge values shift with season and interest rates. The most accurate number comes from recent closed sales in your specific floor plan. Dr. Jan has sold more homes in this community than any other agent — she knows what buyers are paying right now.",
    },
    {
      question:
        "How is Heritage Stonebridge priced compared to other 55+ Summerlin communities?",
      answer:
        "Prices depend on the floor plan and lot. Dr. Jan pulls recent Heritage at Stonebridge sales next to Sun City Summerlin sales so you can compare like for like.",
    },
    {
      question: "What upgrades add the most value in Heritage Stonebridge?",
      answer:
        "It depends on what buyers in the community are paying for right now. Dr. Jan advises sellers on which upgrades to highlight and which to price around.",
    },
    {
      question: "How long does it take to sell a Heritage Stonebridge home?",
      answer:
        "It depends on price and condition. Well-priced homes sell faster; overpriced ones sit. Dr. Jan checks recent sale times in the community before you list.",
    },
    {
      question:
        "Can I sell my Heritage Stonebridge home if it has an HOA lien?",
      answer:
        "Yes — liens are typically resolved at closing from sale proceeds. Dr. Jan has handled HOA lien situations before and works with a title team that resolves these efficiently. Call (702) 500-1942 for a confidential consultation.",
    },
  ],

  "yourdivorcerealtor.com": [
    {
      question: "Can I sell my home during a divorce?",
      answer:
        "Yes. A divorce doesn't stop a sale — it just requires both spouses to agree or a court order. Dr. Jan handles court-ordered sales with complete discretion. She's worked with family law attorneys across Las Vegas and understands the documentation required.",
    },
    {
      question: "What happens if my spouse and I disagree on the sale price?",
      answer:
        "Dr. Jan provides an independent, third-party CMA that both attorneys can rely on. If necessary, the court can appoint a real estate professional — Dr. Jan is experienced in this process and presents data clearly for legal proceedings.",
    },
    {
      question: "How confidential is the selling process?",
      answer:
        "Completely. Dr. Jan does not discuss client situations with anyone outside the transaction. She can schedule showings around your schedule, handle all communication through attorneys if preferred, and structure the process to minimize stress.",
    },
    {
      question: "How quickly can we close a divorce property sale?",
      answer:
        "Timeline depends on court requirements and financing. Cash sales can close in 10–14 days. Financed transactions close in 21–30 days. Dr. Jan coordinates with both parties' legal teams to meet court deadlines.",
    },
    {
      question: "Who pays the real estate commission in a divorce sale?",
      answer:
        "Commission is paid from sale proceeds and split between both parties as part of the net distribution — it comes out before either party receives their share. Your attorney handles the final distribution accounting.",
    },
    {
      question: "What if the home is underwater or has equity issues?",
      answer:
        "Dr. Jan has handled short sales, equity disputes, and contested valuations. She works with both attorneys to present accurate market data and help navigate options including short sale negotiation if needed.",
    },
  ],

  "grandparkvillagehomes.com": [
    {
      question: "What is Grand Park Village in Summerlin?",
      answer:
        "Grand Park is one of Summerlin's newest villages, west of the 215 Beltway and north of Far Hills Avenue in Las Vegas ZIP 89138. Summerlin lists 11 neighborhoods and more than 70 floor plans across the village, from 1,430 to 4,731 square feet (summerlin.com, Oct. 13, 2026).",
    },
    {
      question: "What do new homes cost in Grand Park Village?",
      answer:
        "Builder base prices run from the $400,000s for KB Home's townhomes at The Groves at Caldwell Park to just under $1.9 million at Lennar's Fairview (summerlin.com, Nov. 30, 2026). Builder pages read on December 26, 2026 list, for example, Ashland by Taylor Morrison from $1,039,990 and Glenrock by Toll Brothers from $1,412,995. Lot premiums and design options add to these base prices.",
    },
    {
      question: "Which builders sell new homes in Grand Park Village?",
      answer:
        "KB Home (Caldwell Park, Alton), Richmond American Homes (Iris Glen, Primrose Park), Tri Pointe Homes (Aberdeen, Edgewood, Carlisle), Pulte Homes (Brantley), Taylor Morrison (Ashland), Toll Brothers (Glenrock), SHAWOOD (Arcadia) and Lennar (Fairview), per Summerlin's Oct. 13 and Nov. 30, 2026 articles.",
    },
    {
      question: "How much of Grand Park is open?",
      answer:
        "Summerlin plans Grand Park at more than 90 acres, built in phases. The 21-acre first phase, Council Park at Grand Park, opened in December 2025 with baseball fields, pickleball and basketball courts, a splash pad, a playground and adult exercise stations. Terrace Park, 2.6 acres with a play area and pickleball courts, opened the same month. The remaining phases are still being planned, with no date published (summerlin.com).",
    },
    {
      question: "What are homes selling for in ZIP 89138?",
      answer:
        "In November 2026, 43 homes sold in ZIP 89138 at a $730,000 median, up 11.5% from November 2025, with a median of 42 days on market. Over the 12 months to November 2026, 659 homes sold at an average of $928,100 (Rechat market data, all home types). The ZIP includes more than Grand Park, so Dr. Jan pulls Grand Park sales for the floor plan you like.",
    },
    {
      question: "How much land is left to build in Summerlin?",
      answer:
        "Howard Hughes reported 1,978 acres of residential land still to sell in Summerlin at the end of 2025, with residential sell-out projected for 2043. Summerlin covers about 22,500 acres and has been building since 1990.",
    },
    {
      question: "What helps on a first Grand Park builder tour?",
      answer:
        "Bring a pre-approval or proof of funds, your must-have layout list, and target move-in timing. Call Dr. Jan Duffy at (702) 500-1942 before your first visit so she can be registered as your agent and track lot premiums and option prices at each sales office.",
    },
  ],

  "speedycashhomeoffers.com": [
    {
      question: "How fast can I get a cash offer?",
      answer:
        "Dr. Jan's cash buyer network can provide a preliminary offer within 24 hours of receiving basic property information. Formal written offers typically arrive within 48–72 hours. No showings, no repairs, no open houses required.",
    },
    {
      question: "Is a cash offer always lower than the market price?",
      answer:
        "Usually, yes: a cash buyer is paying for speed and certainty. Dr. Jan also presents a traditional listing option so you can compare the net difference and make the decision that's right for your situation.",
    },
    {
      question: "What types of homes qualify for a cash offer?",
      answer:
        "Any residential property in Las Vegas — regardless of condition, tenant situation, or title issues. Distressed properties, probate homes, inherited properties, and homes needing major repairs all qualify. Call (702) 500-1942 for a no-obligation assessment.",
    },
    {
      question: "Are there fees or commissions with a cash sale?",
      answer:
        "Dr. Jan's cash buyer program charges no seller commission. Closing costs are typically covered by the buyer. Your net proceeds are clearly stated in the offer with no surprises.",
    },
    {
      question: "Can I sell if I'm behind on payments or facing foreclosure?",
      answer:
        "Yes — and time matters. A cash sale can close before a foreclosure completes, protecting your credit and potentially leaving you with equity proceeds. Dr. Jan has helped numerous Las Vegas homeowners avoid foreclosure through a fast, confidential sale.",
    },
    {
      question: "What if I change my mind after accepting an offer?",
      answer:
        "You have a 3-day right of rescission under Nevada law. Dr. Jan ensures you fully understand the terms before signing and never pressures a decision.",
    },
  ],
};

// ─── LOOKUP FUNCTION ──────────────────────────────────────────────────────

export function getFaqsForDomain(pageType: string, domain: string): FAQ[] {
  // Domain-specific override takes priority
  if (FAQ_DOMAIN_OVERRIDES[domain]) {
    return FAQ_DOMAIN_OVERRIDES[domain];
  }
  // Fall back to pageType set
  return FAQ_BY_PAGE_TYPE[pageType] ?? FAQ_BY_PAGE_TYPE["search"];
}
