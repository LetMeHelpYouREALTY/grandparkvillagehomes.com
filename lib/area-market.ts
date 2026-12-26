/**
 * Area-level market figures for the neighborhood pages, home-valuation and investment tables.
 * Source for every figure: Rechat market data (all home types), read 2026-12-26.
 *
 * Large areas (100+ sales a month) show the November 2026 median sale price.
 * Smaller areas show 12-month figures (December 2025 to November 2026): homes sold,
 * the average sale price (total sales volume ÷ homes sold) and sale-weighted average
 * days on market, because one month's median in a small area swings with the mix of homes.
 *
 * Each area is named exactly as Rechat names it. Boundaries are Rechat's, not the HOA's or a ZIP code's
 * unless the name says ZIP.
 */

export type AreaStat = { value: string; label: string };

export type AreaMarket = {
  /** Area name as Rechat names it. */
  name: string;
  /** "median" = November 2026 median sale price; "average" = 12-month average sale price. */
  basis: "median" | "average";
  /** Price in dollars (median or average, per basis). */
  price: number;
  /** Plain-English period the price covers. */
  period: string;
  /** What the figure covers (boundary and home types). */
  scope: string;
  /** Change in the November median from November 2025 (median basis only). */
  yoy?: string;
  /** Days on market: November median (median basis) or 12-month average (average basis). */
  dom?: number;
  /** Homes sold in the period. */
  sold: number;
  /** One sentence of context for the FAQ answer. */
  context: string;
  source: { label: string; checked: string };
};

const CHECKED = "2026-12-26";
const NOV = "November 2026";
const TWELVE = "December 2025 to November 2026";
const SRC_NOV = { label: `Rechat market data, ${NOV}`, checked: CHECKED };
const SRC_12 = { label: `Rechat market data, ${TWELVE}`, checked: CHECKED };

export const areaMarket: Record<string, AreaMarket> = {
  "zip-89138": {
    name: "ZIP code 89138",
    basis: "average",
    price: 928100,
    period: "12 months to November 2026",
    scope: "ZIP 89138, which includes Grand Park and other western Summerlin neighborhoods, all home types",
    dom: 36,
    sold: 659,
    context:
      "In November 2026 alone, 43 homes sold in the ZIP at a $730,000 median, up 11.5% from $655,000 in November 2025, and 308 were listed for sale.",
    source: SRC_12,
  },
  summerlin: {
    name: "Summerlin West",
    basis: "average",
    price: 947800,
    period: "12 months to November 2026",
    scope: "Rechat's Summerlin West area, all home types",
    dom: 33,
    sold: 485,
    context:
      "Summerlin West is the western part of Summerlin, where Grand Park sits; 31 homes sold there in November 2026 at a $742,000 median.",
    source: SRC_12,
  },
  henderson: {
    name: "Henderson",
    basis: "median",
    price: 472375,
    period: NOV,
    scope: "Rechat's Henderson area, all home types",
    yoy: "-6.5%",
    dom: 37,
    sold: 238,
    context: "Over the 12 months to November 2026, 4,605 homes sold in the area.",
    source: SRC_NOV,
  },
  "north-las-vegas": {
    name: "North Las Vegas",
    basis: "median",
    price: 408000,
    period: NOV,
    scope: "Rechat's North Las Vegas area, all home types",
    yoy: "-4.0%",
    dom: 35,
    sold: 133,
    context: "Over the 12 months to November 2026, 2,593 homes sold in the area.",
    source: SRC_NOV,
  },
  "las-vegas": {
    name: "Las Vegas",
    basis: "median",
    price: 427500,
    period: NOV,
    scope: "Rechat's Las Vegas area, all home types",
    yoy: "-1.7%",
    dom: 35,
    sold: 404,
    context: "Over the 12 months to November 2026, 7,355 homes sold in the area.",
    source: SRC_NOV,
  },
  "green-valley": {
    name: "Green Valley",
    basis: "average",
    price: 545400,
    period: "12 months to November 2026",
    scope: "Rechat's Green Valley area (Henderson), all home types",
    dom: 30,
    sold: 415,
    context: "Homes there sold for about $257 a square foot on average over the same 12 months.",
    source: SRC_12,
  },
  "mountains-edge": {
    name: "Mountain's Edge",
    basis: "average",
    price: 522000,
    period: "12 months to November 2026",
    scope: "Rechat's Mountain's Edge area, all home types",
    dom: 33,
    sold: 375,
    context: "Homes there sold for about $236 a square foot on average over the same 12 months.",
    source: SRC_12,
  },
  inspirada: {
    name: "Inspirada",
    basis: "average",
    price: 586200,
    period: "12 months to November 2026",
    scope: "Rechat's Inspirada area (Henderson), all home types",
    dom: 33,
    sold: 335,
    context: "Homes there sold for about $253 a square foot on average over the same 12 months.",
    source: SRC_12,
  },
  "centennial-hills": {
    name: "Centennial Hills",
    basis: "median",
    price: 470000,
    period: NOV,
    scope: "Rechat's Centennial Hills area, all home types",
    yoy: "+5.0%",
    dom: 37,
    sold: 156,
    context: "Over the 12 months to November 2026, 2,684 homes sold in the area.",
    source: SRC_NOV,
  },
  "skye-canyon": {
    name: "Skye Canyon",
    basis: "average",
    price: 595400,
    period: "12 months to November 2026",
    scope: "Rechat's Skye Canyon area, all home types",
    dom: 40,
    sold: 317,
    context: "Homes there sold for about $263 a square foot on average over the same 12 months.",
    source: SRC_12,
  },
  "southern-highlands": {
    name: "Southern Highlands",
    basis: "average",
    price: 1070000,
    period: "12 months to November 2026",
    scope: "Rechat's Southern Highlands area, all home types",
    dom: 34,
    sold: 264,
    context:
      "The average is pulled up by a small number of high-end sales; monthly medians over the same year ran from about $500,000 to $660,000.",
    source: SRC_12,
  },
  "the-ridges": {
    name: "The Ridges",
    basis: "average",
    price: 3342400,
    period: "12 months to November 2026",
    scope: "Rechat's The Ridges area (Summerlin), all home types",
    dom: 49,
    sold: 56,
    context: "With only 56 sales in a year, a single estate sale can move this average a lot.",
    source: SRC_12,
  },
  "sun-city-summerlin": {
    name: "Sun City Summerlin",
    basis: "average",
    price: 504400,
    period: "12 months to November 2026",
    scope: "Rechat's Sun City Summerlin area, all home types",
    dom: 34,
    sold: 472,
    context: "Homes there sold for about $296 a square foot on average over the same 12 months.",
    source: SRC_12,
  },
  "sun-city-anthem": {
    name: "Sun City Anthem",
    basis: "average",
    price: 635700,
    period: "12 months to November 2026",
    scope: "Rechat's Sun City Anthem area, all home types",
    dom: 37,
    sold: 339,
    context: "Homes there sold for about $299 a square foot on average over the same 12 months.",
    source: SRC_12,
  },
  "sun-city-aliante": {
    name: "Sun City Aliante",
    basis: "average",
    price: 380500,
    period: "12 months to November 2026",
    scope: "Rechat's Sun City Aliante area, all home types",
    dom: 39,
    sold: 104,
    context: "Homes there sold for about $266 a square foot on average over the same 12 months.",
    source: SRC_12,
  },
};

function money(n: number) {
  if (n >= 1_000_000) return `$${(n / 1_000_000).toFixed(2).replace(/\.?0+$/, "")}M`;
  return `$${n.toLocaleString("en-US")}`;
}

/** "median sale price" or "average sale price", for labels. */
export function areaPriceLabel(key: string): string {
  return areaMarket[key].basis === "median" ? "median sale price" : "average sale price";
}

/** Short label for tables: "Median (Nov. 2026)" or "Average (12 mo.)". */
export function areaPriceShort(key: string): string {
  return areaMarket[key].basis === "median" ? "Median, Nov. 2026" : "Average, 12 mo.";
}

export function areaStats(key: string): AreaStat[] {
  const a = areaMarket[key];
  const stats: AreaStat[] = [
    { value: money(a.price), label: a.basis === "median" ? "Median sale price (Nov.)" : "Average sale price (12 mo.)" },
  ];
  if (a.yoy) stats.push({ value: a.yoy, label: "vs. November 2025" });
  if (a.dom) stats.push({ value: `${a.dom} days`, label: a.basis === "median" ? "Median days on market" : "Average days on market" });
  stats.push({ value: a.sold.toLocaleString("en-US"), label: a.basis === "median" ? "Homes sold (Nov.)" : "Homes sold (12 mo.)" });
  return stats;
}

/** FAQ answer for "What do homes sell for in X?" */
export function areaFaq(key: string): string {
  const a = areaMarket[key];
  const change = a.yoy ? `, ${a.yoy.startsWith("-") ? "down" : "up"} ${a.yoy.replace(/^[+-]/, "")} from November 2025` : "";
  const what =
    a.basis === "median"
      ? `The median sale price in ${a.name} was ${money(a.price)} in ${a.period}${change}, across ${a.sold.toLocaleString("en-US")} sales`
      : `${a.sold.toLocaleString("en-US")} homes sold in ${a.name} in the ${a.period}, at an average sale price of ${money(a.price)}`;
  return `${what} (${a.source.label}; ${a.scope}). ${a.context}`;
}

/** One-paragraph market summary for the body copy of a neighborhood page. */
export function areaSummary(key: string): string {
  const a = areaMarket[key];
  const parts =
    a.basis === "median"
      ? [`In ${a.name}, homes sold at a median of ${money(a.price)} in ${a.period}`]
      : [`In ${a.name}, ${a.sold.toLocaleString("en-US")} homes sold in the ${a.period} at an average of ${money(a.price)}`];
  if (a.yoy) parts.push(`${a.yoy.startsWith("-") ? "down" : "up"} ${a.yoy.replace(/^[+-]/, "")} from November 2025`);
  if (a.dom) parts.push(`with ${a.basis === "median" ? "a median" : "an average"} of ${a.dom} days on market`);
  return `${parts.join(", ")} (${a.source.label}). ${a.context}`;
}

export const areaMoney = money;

/** "down 6.5% from November 2025" or "an average of $545,400 over 12 months" — for body copy. */
export function areaYoyPhrase(key: string): string {
  const a = areaMarket[key];
  if (!a.yoy) return `${money(a.price)} on average over the ${a.period}`;
  const dir = a.yoy.startsWith("-") ? "down" : "up";
  return `${dir} ${a.yoy.replace(/^[+-]/, "")} from November 2025`;
}

/** "$472,375 median (Nov. 2026)" or "$545,400 average (12 mo.)" — for cards and lists. */
export function areaPriceTag(key: string): string {
  const a = areaMarket[key];
  return a.basis === "median" ? `${money(a.price)} median (Nov. 2026)` : `${money(a.price)} average (12 mo.)`;
}
