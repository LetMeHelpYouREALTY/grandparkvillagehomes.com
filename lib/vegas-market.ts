/**
 * Las Vegas valley market data for /market-report.
 * Update monthly after Las Vegas REALTORS releases its stats (first week of the month).
 */

export const vegasMarket = {
  month: "November 2026",
  /** Month name alone, for sentences ("in November"). */
  monthShort: "November",
  /** Same month a year earlier, for YoY labels. */
  yearAgoMonth: "November 2025",
  updated: "2026-12-09",
  nextUpdate: "January 2027 (December figures)",

  /** Las Vegas REALTORS, November 2026, released 2026-12-08. Existing homes, Southern Nevada MLS. */
  lvr: {
    sfMedian: 476000,
    sfMedianYoY: "-2.7%",
    sfMedianMoM: "+0.2%",
    sfRecord: 490000,
    sfRecordMonths: "May and June 2026",
    condoMedian: 263500,
    condoMedianYoY: "-13.3%",
    totalSales: 1602,
    sfSalesYoY: "-15.5%",
    condoSalesYoY: "-20.3%",
    /** LVR: "nearly a seven-month housing supply". */
    monthsSupply: 7,
    monthsSupplyLastYear: 5,
    sfNoOffer: 7753,
    sfNoOfferYoY: "+10.2%",
    condoNoOffer: 2779,
    soldWithin30: "47.3%",
    soldWithin60: "69.2%",
    cashShare: "26.7%",
    cashShareLastYear: "23.0%",
    distressedShare: "1.3%",
  },

  /** Freddie Mac PMMS, week of 2026-12-03. */
  rate: { thirtyYear: 7.21, yearAgo: 6.19, asOf: "2026-12-03" },

  /**
   * Nevada Real Estate Group market-report pages, single-family homes, October 2026 (latest settled month).
   * NREG groups these months by MLS sold date, which on its feed is the contract date.
   */
  areas: [
    { area: "Las Vegas (city)", median: 470000, yoy: "-2.5%", dom: 29 },
    { area: "Henderson", median: 490000, yoy: "-6.7%", dom: 40 },
    { area: "North Las Vegas", median: 429000, yoy: "-1.8%", dom: 27 },
    { area: "Summerlin (single-family)", median: 736000, yoy: "+9.0%", dom: 38 },
  ],
  areasMonth: "October 2026",

  sources: [
    {
      label: "Las Vegas REALTORS — November 2026 statistics",
      url: "https://members.lasvegasrealtor.com/statistics/pdf/2026-11-GLVAR-Housing-Stats%28t3govm4R8h4%29.pdf",
      checked: "2026-12-09",
    },
    {
      label: "Nevada Business Magazine — LVR November 2026 release",
      url: "https://nevadabusiness.com/2026/12/lvr-report-shows-housing-market-cooling-off-heading-into-holidays/",
      checked: "2026-12-09",
    },
    {
      label: "Freddie Mac — Primary Mortgage Market Survey",
      url: "https://www.freddiemac.com/pmms",
      checked: "2026-12-09",
    },
    {
      label: "Nevada Real Estate Group — Las Vegas market report (October 2026)",
      url: "https://www.nevadarealestategroup.com/market-report/cities/las-vegas/",
      checked: "2026-12-09",
    },
    {
      label: "Nevada Real Estate Group — Henderson market report (October 2026)",
      url: "https://www.nevadarealestategroup.com/market-report/cities/henderson/",
      checked: "2026-12-09",
    },
    {
      label: "Nevada Real Estate Group — North Las Vegas market report (October 2026)",
      url: "https://www.nevadarealestategroup.com/market-report/cities/north-las-vegas/",
      checked: "2026-12-09",
    },
    {
      label: "Nevada Real Estate Group — Summerlin market report (October 2026)",
      url: "https://www.nevadarealestategroup.com/market-report/cities/summerlin/",
      checked: "2026-12-09",
    },
  ],
};

/** Monthly principal + interest on a 30-year fixed loan. */
export function monthlyPayment(loan: number, ratePct: number) {
  const i = ratePct / 1200;
  return Math.round((loan * i) / (1 - (1 + i) ** -360));
}

/** "-2.7%" -> "down 2.7%", "+0.2%" -> "up 0.2%", "0.0%" -> "flat". */
export function pctWord(pct: string) {
  if (/^[+-]?0(\.0+)?%$/.test(pct)) return "flat";
  return `${pct.startsWith("-") ? "down" : "up"} ${pct.replace(/^[+-]/, "")}`;
}

/** "2026-12-03" -> "December 3, 2026". */
export function longDate(iso: string) {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });
}
