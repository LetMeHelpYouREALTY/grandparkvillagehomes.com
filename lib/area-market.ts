/**
 * Neighborhood-level market figures for the neighborhood pages, home-valuation and investment tables.
 * Update monthly with /lib/vegas-market.ts. Every figure carries its own period and source,
 * because sub-area data comes out on different schedules.
 *
 * "sold" = median closed price. Area boundaries follow each source (city, plat names, or ZIP codes).
 */

export type AreaStat = { value: string; label: string };

export type AreaMarket = {
  name: string;
  /** Median closed price, in dollars. */
  median: number;
  /** Plain-English period the median covers. */
  period: string;
  /** What the median covers (boundary). */
  scope: string;
  yoy?: string;
  /** Source gives an approximate figure. */
  approx?: boolean;
  dom?: number;
  /** Extra card when YoY or DOM is missing. */
  extra?: AreaStat;
  /** One sentence of context for the FAQ answer. */
  context: string;
  source: { label: string; url: string; checked: string };
};

const CHECKED = "2026-12-09";

/** NREG market-report pages group each month by MLS sold date, which on their feed is the contract date. */
const NREG_SCOPE_NOTE = "single-family homes, by month under contract";

export const areaMarket: Record<string, AreaMarket> = {
  summerlin: {
    name: "Summerlin",
    median: 736000,
    period: "October 2026",
    scope: `Summerlin ZIP codes, ${NREG_SCOPE_NOTE}`,
    yoy: "+9.0%",
    dom: 38,
    context:
      "Nevada Real Estate Group counted 136 Summerlin single-family sales for that month, 13.4% fewer than a year earlier, and the median home took 38 days to go under contract.",
    source: {
      label: "Nevada Real Estate Group — Summerlin market report (MLS sold data)",
      url: "https://www.nevadarealestategroup.com/market-report/cities/summerlin/",
      checked: CHECKED,
    },
  },
  henderson: {
    name: "Henderson",
    median: 490000,
    period: "October 2026",
    scope: `MLS city of Henderson, ${NREG_SCOPE_NOTE}`,
    yoy: "-6.7%",
    dom: 40,
    context:
      "Nevada Real Estate Group counted 261 Henderson single-family sales for that month, 24.1% fewer than a year earlier, and homes took 6 days longer to go under contract.",
    source: {
      label: "Nevada Real Estate Group — Henderson market report (MLS sold data)",
      url: "https://www.nevadarealestategroup.com/market-report/cities/henderson/",
      checked: CHECKED,
    },
  },
  "north-las-vegas": {
    name: "North Las Vegas",
    median: 429000,
    period: "October 2026",
    scope: `MLS city of North Las Vegas, ${NREG_SCOPE_NOTE}`,
    yoy: "-1.8%",
    dom: 27,
    context:
      "Nevada Real Estate Group counted 165 North Las Vegas single-family sales for that month, 19.5% fewer than a year earlier, and the median home went under contract in 27 days.",
    source: {
      label: "Nevada Real Estate Group — North Las Vegas market report (MLS sold data)",
      url: "https://www.nevadarealestategroup.com/market-report/cities/north-las-vegas/",
      checked: CHECKED,
    },
  },
  "green-valley": {
    name: "Green Valley",
    median: 502500,
    period: "October 2026",
    scope: `Green Valley ZIP codes, ${NREG_SCOPE_NOTE}`,
    yoy: "-13.4%",
    dom: 38,
    context: "Homes took about 8 days longer to go under contract than a year earlier, and the month's 114 sales were 32.1% fewer.",
    source: {
      label: "Nevada Real Estate Group — Green Valley market report (MLS sold data)",
      url: "https://www.nevadarealestategroup.com/market-report/cities/green-valley/",
      checked: CHECKED,
    },
  },
  "mountains-edge": {
    name: "Mountains Edge",
    median: 495000,
    period: "October 2026",
    scope: `Mountains Edge ZIP codes, ${NREG_SCOPE_NOTE}`,
    yoy: "-3.9%",
    dom: 33,
    extra: { value: "39", label: "Homes sold (Oct.)" },
    context:
      "Nevada Real Estate Group counted 39 Mountains Edge single-family sales for that month, 17.0% fewer than a year earlier, and homes went under contract 26 days faster.",
    source: {
      label: "Nevada Real Estate Group — Mountains Edge market report (MLS sold data)",
      url: "https://www.nevadarealestategroup.com/market-report/cities/mountains-edge/",
      checked: CHECKED,
    },
  },
  inspirada: {
    name: "Inspirada",
    median: 544375,
    period: "12 months to Sept. 30, 2026",
    scope: "Inspirada and South Edge plats, ZIP 89044",
    dom: 34,
    extra: { value: "390", label: "Closings (12 mo.)" },
    context:
      "Those 390 sales ran from $350,000 to $1,150,000; detached homes had a $609,450 median and townhomes $423,000.",
    source: {
      label: "Nevada Real Estate Group — Inspirada buyer's guide (MLS pull, Nov. 20, 2026)",
      url: "https://www.nevadarealestategroup.com/blog/inspirada-henderson-buyers-lifestyle-guide-2026",
      checked: CHECKED,
    },
  },
  "centennial-hills": {
    name: "Centennial Hills",
    median: 482500,
    period: "November 2026",
    scope: "Centennial Hills, houses, condos and townhomes",
    yoy: "-3.0%",
    dom: 28,
    extra: { value: "$522,500", label: "Houses only (Nov.)" },
    context:
      "Over the 12 months to November 2026, 1,705 homes sold at a $485,000 median, so one month's median moves with the mix of homes that closed.",
    source: {
      label: "The Rivlin Group — Centennial Hills market report (MLS closed sales)",
      url: "https://therivlingroup.com/market-report/centennial-hills/",
      checked: CHECKED,
    },
  },
  "skye-canyon": {
    name: "Skye Canyon",
    median: 510000,
    period: "June 5 to Dec. 7, 2026",
    scope: "ZIP 89166",
    extra: { value: "$435K–$580K", label: "Middle half of sales" },
    context:
      "That figure covers 365 tracked sales across ZIP 89166, which also includes Trilogy Sunstone and part of Providence, so treat it as a corridor figure.",
    source: {
      label: "Resideline — ZIP 89166 market snapshot (closed sales sample)",
      url: "https://resideline.com/market/89166/",
      checked: CHECKED,
    },
  },
  "southern-highlands": {
    name: "Southern Highlands",
    median: 630000,
    period: "12 months to Sept. 30, 2026",
    scope: "Southern Highlands closings, all home types, age-restricted homes excluded",
    extra: { value: "290", label: "Closings (12 mo.)" },
    context:
      "Resale houses alone had a $627,500 median, and the median price per square foot across all 290 sales was $261.",
    source: {
      label: "Nevada Real Estate Group — Southern Highlands vs. Summerlin (MLS pull, Nov. 22, 2026)",
      url: "https://www.nevadarealestategroup.com/blog/southern-highlands-vs-summerlin",
      checked: CHECKED,
    },
  },
  "the-ridges": {
    name: "The Ridges",
    median: 3300000,
    period: "12 months to Sept. 21, 2026",
    scope: "Summerlin Village 18",
    extra: { value: "$778", label: "Median price per sq ft" },
    dom: undefined,
    context: "The 39 closings in that window ran from $927,000 to $16,000,000.",
    source: {
      label: "Nevada Real Estate Group — The Ridges buyer's guide (MLS)",
      url: "https://www.nevadarealestategroup.com/blog/the-ridges-summerlin-complete-guide-2026",
      checked: CHECKED,
    },
  },
};

function money(n: number) {
  if (n >= 1_000_000) return `$${(n / 1_000_000).toFixed(2).replace(/\.?0+$/, "")}M`;
  return `$${n.toLocaleString("en-US")}`;
}

export function areaStats(key: string): AreaStat[] {
  const a = areaMarket[key];
  const stats: AreaStat[] = [{ value: money(a.median), label: "Median sold price" }];
  if (a.yoy) stats.push({ value: a.yoy, label: "vs. a year earlier" });
  if (a.dom) stats.push({ value: `${a.dom} days`, label: "Median days on market" });
  if (a.extra) stats.push(a.extra);
  return stats;
}

/** FAQ answer for "What is the current median home price in X?" */
export function areaFaq(key: string): string {
  const a = areaMarket[key];
  const change = a.yoy ? `, ${a.yoy.startsWith("-") ? "down" : "up"} ${a.yoy.replace(/^[+-]/, "")} from a year earlier` : "";
  const about = a.approx ? "about " : "";
  return `The median sold price in ${a.name} was ${about}${money(a.median)} (${a.period}; ${a.scope})${change}. ${a.context}`;
}

/** One-paragraph market summary for the body copy of a neighborhood page. */
export function areaSummary(key: string): string {
  const a = areaMarket[key];
  const about = a.approx ? "about " : "";
  const parts = [`In ${a.name}, homes sold at a median of ${about}${money(a.median)} (${a.period}; ${a.scope})`];
  if (a.yoy) parts.push(`${a.yoy.startsWith("-") ? "down" : "up"} ${a.yoy.replace(/^[+-]/, "")} from a year earlier`);
  if (a.dom) parts.push(`with a median of ${a.dom} days on market`);
  return `${parts.join(", ")}. ${a.context}`;
}

export const areaMoney = money;

/** "down 2.2% year over year in October 2026" — for body copy. */
export function areaYoyPhrase(key: string): string {
  const a = areaMarket[key];
  if (!a.yoy) return `as of ${a.period}`;
  const dir = a.yoy.startsWith("-") ? "down" : "up";
  return `${dir} ${a.yoy.replace(/^[+-]/, "")} year over year in ${a.period}`;
}
