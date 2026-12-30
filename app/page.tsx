import Navbar from "@/components/layouts/Navbar";
import RealScoutListings from "@/components/realscout/RealScoutListings";
import FAQSection from "@/components/sections/FAQSection";
import Footer from "@/components/layouts/Footer";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { Phone } from "lucide-react";
import { grandParkImages } from "@/lib/grand-park-media";
import { DrJanPortrait } from "@/components/brand/DrJanPortrait";
import { headers } from "next/headers";
import { getPreferredOrigin } from "@/lib/canonical";
import { getPageDomainConfig } from "@/lib/get-domain-config";
import { getFaqsForDomain } from "@/lib/faq-config";
import { realscoutRange } from "@/lib/realscout-ranges";
import { vegasMarket as v } from "@/lib/vegas-market";
import { grandParkMarket as gp } from "@/lib/grand-park-market";
import { usd } from "@/lib/format";
import { agentInfo, siteConfig } from "@/lib/site-config";
import { GRAND_PARK_AREA_SERVED } from "@/lib/schema";

/** Page-level export for SEO CI; root layout still supplies canonical/robots. */
export const metadata: Metadata = {
  title: "Grand Park Village | Homes by Dr. Jan Duffy",
  description: siteConfig.description,
};

// Maps pageType → human-readable FAQ section title/subtitle
const FAQ_SECTION_COPY: Record<string, { title: string; subtitle: string }> = {
  community: {
    title: "Community Real Estate FAQ",
    subtitle:
      "Village-wide builders, floor plans, and how to start buying in Grand Park",
  },
  luxury: {
    title: "Luxury Las Vegas Real Estate FAQ",
    subtitle: "What high-end buyers and sellers ask Dr. Jan most",
  },
  "55plus": {
    title: "55+ Community FAQ",
    subtitle: "Everything active-adult buyers need to know before moving",
  },
  search: {
    title: "Las Vegas Home Search FAQ",
    subtitle: "Straight answers from a 35-year Las Vegas market expert",
  },
  lifestyle: {
    title: "Moving to Las Vegas FAQ",
    subtitle: "What relocating buyers ask Dr. Jan most often",
  },
  investment: {
    title: "Las Vegas Investment Property FAQ",
    subtitle: "Numbers, strategy, and market insight for investors",
  },
};

export default async function Home() {
  const config = await getPageDomainConfig();

  // ── Domain-aware FAQs ────────────────────────────────────────────────────
  const faqs = getFaqsForDomain(config.pageType, config.domain);
  const faqCopy =
    FAQ_SECTION_COPY[config.pageType] ?? FAQ_SECTION_COPY["search"];
  // Personalise the FAQ title with the neighborhood name for community/55+ pages
  const faqTitle =
    config.pageType === "community" || config.pageType === "55plus"
      ? `${config.neighborhood} FAQ`
      : faqCopy.title;

  // ── Schema: RealEstateAgent ──────────────────────────────────────────────
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    name: `Dr. Jan Duffy - ${config.neighborhood} Real Estate`,
    url: getPreferredOrigin((await headers()).get("x-domain")),
    telephone: "+17025001942",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Las Vegas",
      addressRegion: "NV",
    },
    areaServed: GRAND_PARK_AREA_SERVED,
  };

  // ── Schema: FAQPage ──────────────────────────────────────────────────────
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <Navbar />
      <main>
        {/* Domain-Aware Hero */}
        <section className="relative min-h-[640px] overflow-hidden bg-slate-900 text-white">
          <Image
            src={grandParkImages.hero}
            alt="Illustration of new homes beside a large park below desert mountains"
            fill
            priority
            fetchPriority="high"
            decoding="sync"
            quality={70}
            className="object-cover"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/45 via-slate-950/55 to-slate-950/80" />
          <span className="absolute bottom-2 right-3 z-10 rounded bg-black/40 px-2 py-0.5 text-[11px] font-medium text-white/90">
            Illustration
          </span>
          <div className="relative z-10 container mx-auto px-4 pb-20 pt-32 text-center md:pb-24 md:pt-40">
            <DrJanPortrait variant="hero" />
            {config.ctaBadge && (
              <span className="inline-block bg-blue-600 text-white text-sm font-semibold px-4 py-1 rounded-full mb-6">
                {config.ctaBadge}
              </span>
            )}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              {config.heroHeadline}
            </h1>
            <p className="text-xl md:text-2xl text-white/90 mb-10 max-w-3xl mx-auto">
              {config.heroSubheadline}
            </p>

            {/* RealScout Search Widget */}
            <div className="mb-8 flex justify-center">
              <div
                dangerouslySetInnerHTML={{
                  __html: `<realscout-simple-search agent-encoded-id="${config.realscoutAgentId}"></realscout-simple-search>`,
                }}
              />
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap justify-center gap-6 text-white/80 text-sm">
              <div className="flex items-center gap-2">
                <span className="font-semibold text-white">500+</span>
                <span>Clients Served</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-semibold text-white">Since 2008</span>
                <span>Las Vegas Experience</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-semibold text-white">4.9★</span>
                <span>Realtor.com (51 reviews, December 2026)</span>
              </div>
            </div>
          </div>
        </section>
        <RealScoutListings
          {...realscoutRange("/")}
          title="Homes for Sale Now"
        />

        {/* Grand Park at a glance — every fact from summerlin.com */}
        <section className="py-16 md:py-20 bg-white" aria-labelledby="glance-heading">
          <div className="container mx-auto px-4 max-w-6xl">
            <h2 id="glance-heading" className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              Grand Park Village at a Glance
            </h2>
            <p className="text-lg text-slate-600 max-w-3xl mb-10">
              Grand Park is one of Summerlin&apos;s newest villages, on high ground west of the 215 Beltway and north of
              Far Hills Avenue, with views back over the Las Vegas Valley. It takes its name from the park at its center.
            </p>
            <dl className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {[
                { term: "Neighborhoods", value: `${gp.neighborhoods}`, note: "with more than 70 floor plans" },
                { term: "Home sizes", value: `${gp.sqftRange} sq ft`, note: "townhomes, paired homes and houses" },
                { term: "Builder prices", value: "$400Ks to ~$2M", note: "base prices before lot premiums and options" },
                { term: "ZIP code", value: gp.zip, note: "Las Vegas, Clark County" },
              ].map((f) => (
                <div key={f.term} className="rounded-xl border border-slate-200 p-6">
                  <dt className="text-sm font-semibold uppercase tracking-wide text-slate-500">{f.term}</dt>
                  <dd className="mt-2 text-2xl font-bold text-slate-900">{f.value}</dd>
                  <dd className="mt-1 text-sm text-slate-600">{f.note}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-6 text-xs text-slate-500">
              Sources: summerlin.com, &ldquo;Summerlin&rsquo;s Grand Park Village Teeming with New Home Options&rdquo;
              (Oct. 13, 2026) and &ldquo;Where Holiday Magic Happens&rdquo; (Nov. 30, 2026), read December 26, 2026. The
              ZIP code is from Taylor Morrison&apos;s Ashland address. Schools are assigned by address; check zoning with
              CCSD for any home you consider.
            </p>
          </div>
        </section>

        {/* The park: open now vs planned */}
        <section className="py-16 md:py-20 bg-slate-50" aria-labelledby="park-heading">
          <div className="container mx-auto px-4 max-w-6xl">
            <div className="mb-6">
              <img
                src={grandParkImages.logo}
                alt="Grand Park Village Homes"
                width={440}
                height={88}
                className="h-14 w-auto"
              />
            </div>
            <h2 id="park-heading" className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              The Park: What&apos;s Open and What&apos;s Planned
            </h2>
            <p className="text-lg text-slate-600 max-w-3xl mb-8">
              Summerlin plans Grand Park at more than 90 acres, its largest park, built in phases. About 21 acres are
              open today.
            </p>
            <div className="mb-8 grid gap-4 md:grid-cols-3">
              {[
                {
                  name: "Council Park at Grand Park",
                  status: "Open · December 2025",
                  text: "21 acres: baseball fields, pickleball and basketball courts, a splash pad, a playground and adult exercise stations.",
                },
                {
                  name: "Terrace Park",
                  status: "Open · December 2025",
                  text: "2.6 acres with a play area and pickleball courts.",
                },
                {
                  name: "Later phases of Grand Park",
                  status: "Planned · no date published",
                  text: "The rest of the 90-plus acres. Glenrock also has a planned private park for its own residents.",
                },
              ].map((p) => (
                <article key={p.name} className="rounded-xl bg-white border border-slate-200 p-6">
                  <p className="text-xs font-semibold uppercase tracking-wide text-blue-700">{p.status}</p>
                  <h3 className="mt-2 text-lg font-bold text-slate-900">{p.name}</h3>
                  <p className="mt-2 text-sm text-slate-600">{p.text}</p>
                </article>
              ))}
            </div>
            <div className="mb-8 grid gap-4 md:grid-cols-3">
              <div className="relative h-56 overflow-hidden rounded-2xl md:h-72">
                <Image
                  src={grandParkImages.park}
                  alt="Illustration of a community park with sports courts and a splash pad"
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover"
                />
                <span className="absolute bottom-2 right-3 rounded bg-black/40 px-2 py-0.5 text-[11px] font-medium text-white/90">
                  Illustration
                </span>
              </div>
              <div className="relative h-56 overflow-hidden rounded-2xl md:h-72">
                <Image
                  src={grandParkImages.singleFamily}
                  alt="Illustration of a modern single-story desert home"
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover"
                />
                <span className="absolute bottom-2 right-3 rounded bg-black/40 px-2 py-0.5 text-[11px] font-medium text-white/90">
                  Illustration
                </span>
              </div>
              <div className="relative h-56 overflow-hidden rounded-2xl md:h-72">
                <Image
                  src={grandParkImages.townhomes}
                  alt="Illustration of modern two-story townhomes"
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover"
                />
                <span className="absolute bottom-2 right-3 rounded bg-black/40 px-2 py-0.5 text-[11px] font-medium text-white/90">
                  Illustration
                </span>
              </div>
            </div>
            <p className="text-xs text-slate-500 mb-6">
              Sources: summerlin.com history timeline and articles of Oct. 13 and Nov. 30, 2026, read December 26, 2026.
            </p>
            <Link
              href="/neighborhoods/grand-park/park"
              className="inline-flex bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-md font-semibold"
            >
              Full Park Guide
            </Link>
          </div>
        </section>

        {/* Builders and base prices */}
        <section className="py-16 md:py-20 bg-white" aria-labelledby="builders-heading">
          <div className="container mx-auto px-4 max-w-6xl">
            <h2 id="builders-heading" className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              Grand Park Builders and Base Prices
            </h2>
            <p className="text-lg text-slate-600 max-w-3xl mb-8">
              Every collection selling in Grand Park, lowest base price first. Lot premiums and options are extra, so the
              price you pay is usually higher than the base.
            </p>
            <div className="overflow-x-auto rounded-xl border border-slate-200">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 text-slate-700">
                  <tr>
                    <th className="px-4 py-3">Collection</th>
                    <th className="px-4 py-3">Builder</th>
                    <th className="px-4 py-3">Home type</th>
                    <th className="px-4 py-3">Sq ft</th>
                    <th className="px-4 py-3">Base price</th>
                    <th className="px-4 py-3">Where we read it</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {gp.collections.map((c) => (
                    <tr key={c.name}>
                      <td className="px-4 py-3 font-semibold text-slate-900">{c.name}</td>
                      <td className="px-4 py-3">{c.builder}</td>
                      <td className="px-4 py-3">{c.homeType}</td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        {c.sqftLow.toLocaleString()}–{c.sqftHigh.toLocaleString()}
                      </td>
                      <td className="px-4 py-3">{c.priceNote}</td>
                      <td className="px-4 py-3 text-slate-500">{c.source}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-sm text-slate-600">
              Builders change prices without notice. Call Dr. Jan before your first sales-office visit so she can be
              registered as your agent.{" "}
              <Link href="/neighborhoods/grand-park/market-report" className="text-blue-700 font-medium hover:underline">
                Grand Park market report
              </Link>
            </p>
          </div>
        </section>

        {/* ZIP 89138 sales — Rechat */}
        <section className="py-16 bg-slate-900 text-white" aria-labelledby="sales-heading">
          <div className="container mx-auto px-4 max-w-5xl">
            <div className="text-center mb-10">
              <h2 id="sales-heading" className="text-3xl font-bold mb-3">
                Home Sales in ZIP {gp.zip}, November 2026
              </h2>
              <p className="text-slate-300 max-w-3xl mx-auto">
                Rechat has no Grand Park area of its own, so these figures cover the whole ZIP code, which includes
                Grand Park and other western Summerlin neighborhoods. All home types, resale and new.
              </p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { value: usd(gp.zipStats.novMedian), label: "Median sale price", sub: `${gp.zipStats.novYoY} vs. Nov. 2025` },
                { value: String(gp.zipStats.novSold), label: "Homes sold", sub: "November 2026" },
                { value: `${gp.zipStats.novDom} days`, label: "Median days on market", sub: "November 2026" },
                { value: String(gp.zipStats.novActive), label: "Homes listed for sale", sub: "end of November" },
              ].map(({ value, label, sub }) => (
                <div key={label} className="text-center">
                  <div className="text-4xl font-bold text-blue-400 mb-1">{value}</div>
                  <div className="text-slate-300 text-sm">{label}</div>
                  <div className="text-slate-400 text-xs mt-1">{sub}</div>
                </div>
              ))}
            </div>
            <p className="mt-8 text-center text-slate-300">
              Over the 12 months to November 2026, {gp.zipStats.twelveSold} homes sold in the ZIP at an average of{" "}
              {usd(gp.zipStats.twelveAverage)}, about ${gp.zipStats.twelvePricePerSqft} a square foot.
            </p>
            <p className="mt-4 text-center text-xs text-slate-400">
              Source: Rechat market data, ZIP {gp.zip}, November 2026 and December 2025 to November 2026.
            </p>
            <p className="mt-6 text-center text-sm text-slate-300">
              For comparison, the Las Vegas Valley single-family median was {usd(v.lvr.sfMedian)} in {v.month}, down{" "}
              {v.lvr.sfMedianYoY.replace("-", "")} from a year earlier, with nearly {v.lvr.monthsSupply} months of
              supply.
            </p>
            <p className="mt-1 text-center text-xs text-slate-400">
              Las Vegas Valley, {v.month} · Source: Las Vegas REALTORS®
            </p>
            <div className="text-center mt-8">
              <Link
                href="/market-report"
                className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-md font-semibold transition-colors"
              >
                Full Market Report
              </Link>
            </div>
          </div>
        </section>

        {/* Summerlin context — summerlin.com and Howard Hughes 2025 annual report */}
        <section className="py-16 md:py-20 bg-white" aria-labelledby="summerlin-heading">
          <div className="container mx-auto px-4 max-w-6xl">
            <h2 id="summerlin-heading" className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              Grand Park&apos;s Place in Summerlin
            </h2>
            <p className="text-lg text-slate-600 max-w-3xl mb-10">
              Grand Park is one of the newest villages in a master plan that has been building since 1990, on the western
              edge of the valley beside Red Rock Canyon.
            </p>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {[
                { value: "About 22,500 acres", label: "Summerlin's size, building since 1990" },
                { value: "About 132,000", label: "people living in Summerlin" },
                { value: "300+ parks", label: "from pocket parks to Grand Park" },
                { value: "200+ miles", label: "of trails" },
                { value: "10 golf courses", label: "across the community" },
                { value: "1,978 acres", label: "of residential land left to sell at the end of 2025; sell-out projected for 2043" },
              ].map((f) => (
                <div key={f.value} className="rounded-xl bg-slate-50 p-6">
                  <p className="text-2xl font-bold text-slate-900">{f.value}</p>
                  <p className="mt-1 text-slate-600">{f.label}</p>
                </div>
              ))}
            </div>
            <p className="mt-6 text-xs text-slate-500">
              Sources: summerlin.com and Howard Hughes Holdings 2025 annual report.
            </p>
          </div>
        </section>

        {/* Domain-Aware FAQ with FAQPage schema already injected above */}
        <FAQSection faqs={faqs} title={faqTitle} subtitle={faqCopy.subtitle} />

        {/* Domain-Specific CTA */}
        <section className="py-16 md:py-20 bg-blue-600 text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              {config.ctaHeadline}
            </h2>
            <p className="text-xl text-white mb-8 max-w-2xl mx-auto">
              {config.ctaSubheadline}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href={agentInfo.phoneTel}
                className="inline-flex items-center justify-center bg-white text-blue-600 px-8 py-4 rounded-md font-bold text-lg hover:bg-blue-50 transition-colors"
              >
                <Phone className="h-5 w-5 mr-2" />
                Call {agentInfo.phone}
              </a>
              <Link
                href="/contact"
                className="inline-block bg-blue-700 hover:bg-blue-800 text-white px-8 py-4 rounded-md font-bold text-lg transition-colors"
              >
                Send a Message
              </Link>
              <a
                href="https://calendly.com/drjanduffy/buyer-consultation-30-min?hide_gdpr_banner=1&utm_source=grandparkvillagehomes.com&utm_medium=website&utm_content=home"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-blue-800 hover:bg-blue-900 text-white px-8 py-4 rounded-md font-bold text-lg transition-colors border border-blue-400/40"
              >
                Schedule a Buyer Consultation
                <span className="sr-only"> (opens Calendly in a new tab)</span>
              </a>
            </div>
            <p className="mt-6 text-white text-sm">
              Dr. Jan Duffy, REALTOR® | Licensed since 2008
            </p>
            <p className="mt-2 text-white/80 text-xs">Last updated December 26, 2026</p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
