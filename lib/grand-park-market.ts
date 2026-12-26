/**
 * Grand Park village — builder prices and sales data.
 * Update this one file each month; the home page, market report and Grand Park pages read from it.
 *
 * Builder prices are "from" base prices before lot premiums and options, read on the day shown in `source`:
 * the builder's own community page where it lists a plan price, otherwise Summerlin's latest article.
 * Sales figures are Rechat market data for ZIP 89138 (Rechat has no Grand Park area of its own).
 */

export type Collection = {
  name: string;
  builder: string;
  homeType: string;
  sqftLow: number;
  sqftHigh: number;
  priceFrom: number;
  priceNote: string;
  /** True when priceFrom is the builder's exact listed plan price (not a rounded "from the $X00,000s"). */
  exact: boolean;
  source: string;
};

export const grandParkMarket = {
  month: "December 2026",
  updated: "2026-12-26",
  nextUpdate: "January 2027",
  zip: "89138",
  neighborhoods: 11,
  floorplans: "70+",
  sqftRange: "1,430–4,731",
  lowLabel: "the $400,000s",
  highLabel: "nearly $2 million",

  collections: [
    { name: "The Groves at Caldwell Park", builder: "KB Home", homeType: "Townhomes", sqftLow: 1430, sqftHigh: 1947, priceFrom: 400000, priceNote: "from the $400,000s", exact: false, source: "summerlin.com (Nov 30, 2026), read Dec 26, 2026" },
    { name: "The Landings at Caldwell Park", builder: "KB Home", homeType: "Single-family", sqftLow: 1832, sqftHigh: 2466, priceFrom: 550000, priceNote: "from the mid- to high $500,000s", exact: false, source: "summerlin.com (Nov 30, 2026), read Dec 26, 2026" },
    { name: "Iris Glen", builder: "Richmond American Homes", homeType: "Paired homes", sqftLow: 2040, sqftHigh: 2450, priceFrom: 574950, priceNote: "from $574,950", exact: true, source: "richmondamerican.com, read Dec 26, 2026" },
    { name: "Alton", builder: "KB Home", homeType: "Single-family", sqftLow: 1634, sqftHigh: 3063, priceFrom: 600000, priceNote: "from the $600,000s", exact: false, source: "summerlin.com (Oct 13, 2026), read Dec 26, 2026" },
    { name: "Aberdeen Collection I", builder: "Tri Pointe Homes", homeType: "Two-story single-family", sqftLow: 1869, sqftHigh: 2279, priceFrom: 645000, priceNote: "from $645,000", exact: true, source: "tripointehomes.com, read Dec 26, 2026" },
    { name: "Aberdeen Collection II", builder: "Tri Pointe Homes", homeType: "Two-story single-family", sqftLow: 2450, sqftHigh: 2687, priceFrom: 720000, priceNote: "from $720,000", exact: true, source: "tripointehomes.com, read Dec 26, 2026" },
    { name: "Brantley", builder: "Pulte Homes", homeType: "Gated single-family", sqftLow: 2194, sqftHigh: 4731, priceFrom: 879990, priceNote: "from $879,990", exact: true, source: "pulte.com, read Dec 26, 2026" },
    { name: "Edgewood", builder: "Tri Pointe Homes", homeType: "Single-family (move-in-ready homes)", sqftLow: 1995, sqftHigh: 2644, priceFrom: 889800, priceNote: "move-in-ready homes from $889,800", exact: true, source: "tripointehomes.com, read Dec 26, 2026" },
    { name: "Ashland", builder: "Taylor Morrison", homeType: "Single-story", sqftLow: 2450, sqftHigh: 3306, priceFrom: 1039990, priceNote: "from $1,039,990", exact: true, source: "taylormorrison.com, read Dec 26, 2026" },
    { name: "Primrose Park", builder: "Richmond American Homes", homeType: "Two-story single-family", sqftLow: 3410, sqftHigh: 3690, priceFrom: 1127950, priceNote: "from $1,127,950", exact: true, source: "richmondamerican.com, read Dec 26, 2026" },
    { name: "Carlisle Peak", builder: "Tri Pointe Homes", homeType: "Two-story single-family", sqftLow: 3590, sqftHigh: 4283, priceFrom: 1404000, priceNote: "from $1,404,000", exact: true, source: "tripointehomes.com, read Dec 26, 2026" },
    { name: "Glenrock", builder: "Toll Brothers", homeType: "Gated single-family", sqftLow: 2897, sqftHigh: 4557, priceFrom: 1412995, priceNote: "from $1,412,995", exact: true, source: "tollbrothers.com, read Dec 26, 2026" },
    { name: "Arcadia", builder: "SHAWOOD", homeType: "Two-story single-family", sqftLow: 3176, sqftHigh: 3399, priceFrom: 1450000, priceNote: "from just under $1.5 million", exact: false, source: "summerlin.com (Nov 30, 2026), read Dec 26, 2026" },
    { name: "Carlisle Ridge", builder: "Tri Pointe Homes", homeType: "Single- and two-story", sqftLow: 3234, sqftHigh: 4147, priceFrom: 1649000, priceNote: "from $1,649,000", exact: true, source: "tripointehomes.com, read Dec 26, 2026" },
    { name: "Fairview", builder: "Lennar", homeType: "Single-story with NextGen suite", sqftLow: 3793, sqftHigh: 3972, priceFrom: 1880000, priceNote: "from just under $1.9 million", exact: false, source: "summerlin.com (Nov 30, 2026), read Dec 26, 2026" },
  ] satisfies Collection[],

  /** A quick move-in home a builder lists now. */
  quickMoveIn: { label: "Grey Crest plan at Glenrock (Toll Brothers)", sqft: 3083, beds: 3, price: 1449995, source: "tollbrothers.com base price for the plan, read Dec 26, 2026; 2 quick move-in homes listed" },

  /** Rechat market data, ZIP 89138, all home types (the whole ZIP, not Grand Park alone). */
  zipStats: {
    novMedian: 730000,
    novMedianYearAgo: 655000,
    novYoY: "+11.5%",
    novSold: 43,
    novDom: 42,
    novPricePerSqft: 353,
    novActive: 308,
    novPending: 21,
    novSaleToList: "95.1%",
    twelveSold: 659,
    twelveAverage: 928100,
    twelveDom: 36,
    twelvePricePerSqft: 340,
    period: "December 2025 to November 2026",
    source: "Rechat market data, ZIP 89138, November 2026 (read Dec 26, 2026)",
  },

  sources: [
    { label: "Summerlin — Where holiday magic happens: Grand Park great rooms (Nov 30, 2026)", url: "https://summerlin.com/where-holiday-magic-happens-summerlins-great-rooms-take-center-stage/", checked: "2026-12-26" },
    { label: "Summerlin — Grand Park village teeming with new home options (Oct 13, 2026)", url: "https://summerlin.com/summerlins-grand-park-village-teeming-with-new-home-options/", checked: "2026-12-26" },
    { label: "Summerlin — Ten Summerlin neighborhoods reaching final inventory (Sept 14, 2026)", url: "https://summerlin.com/ten-summerlin-neighborhoods-reaching-final-inventory/", checked: "2026-12-26" },
    { label: "Summerlin — History timeline (Council Park and Terrace Park, Dec 2025)", url: "https://summerlin.com/about/history/", checked: "2026-12-26" },
    { label: "Taylor Morrison — Ashland at Summerlin", url: "https://www.taylormorrison.com/nv/las-vegas/las-vegas-valley/ashland-at-summerlin", checked: "2026-12-26" },
    { label: "Toll Brothers — Glenrock", url: "https://www.tollbrothers.com/luxury-homes-for-sale/Nevada/Glenrock", checked: "2026-12-26" },
    { label: "Tri Pointe Homes — Aberdeen, Carlisle and Edgewood", url: "https://www.tripointehomes.com/nv/las-vegas/carlisle-peak", checked: "2026-12-26" },
    { label: "Richmond American Homes — Primrose Park at Summerlin", url: "https://www.richmondamerican.com/nevada/las-vegas-new-homes/las-vegas/primrose-park-at-summerlin", checked: "2026-12-26" },
    { label: "Richmond American Homes — Iris Glen at Summerlin", url: "https://www.richmondamerican.com/nevada/las-vegas-new-homes/las-vegas/iris-glen-at-summerlin", checked: "2026-12-26" },
    { label: "Pulte Homes — Brantley", url: "https://www.pulte.com/homes/nevada/las-vegas/las-vegas/brantley-211519", checked: "2026-12-26" },
    { label: "Rechat market data — ZIP 89138, November 2026", url: "", checked: "2026-12-26" },
  ],
};
