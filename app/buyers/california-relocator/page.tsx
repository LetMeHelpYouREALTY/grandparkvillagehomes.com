import Navbar from "@/components/layouts/Navbar";
import Footer from "@/components/layouts/Footer";
import RealScoutListings from "@/components/realscout/RealScoutListings";
import { realscoutRange } from "@/lib/realscout-ranges";
import Link from "next/link";
import {
  Phone,
  Sun,
  Briefcase,
  Plane,
  Calculator,
  MapPin,
  CheckCircle,
  TrendingUp,
} from "lucide-react";
import { areaPriceTag } from "@/lib/area-market";
import type { Metadata } from "next";
import { vegasMarket } from "@/lib/vegas-market";
import { usd } from "@/lib/format";

import { selfCanonicalMetadata } from "@/lib/page-metadata";
import AgentPhoto from "@/components/AgentPhoto";
import PageIllustration from "@/components/PageIllustration";

export const metadata: Metadata = {
  title: "Relocating from California to Las Vegas",
  description:
    "Moving from California to Las Vegas? No state income tax, a $476,000 valley single-family median (Nov. 2026), and new homes in Grand Park. Dr. Jan Duffy helps CA relocators find their perfect Las Vegas home. Call (702) 500-1942.",
  keywords: [
    "California to Las Vegas relocation",
    "moving from California to Nevada",
    "California relocator Las Vegas",
    "no state income tax Nevada",
    "Las Vegas homes California buyers",
    "Dr. Jan Duffy relocation",
  ],
  ...selfCanonicalMetadata,
};


const realEstateAgentSchema = {
  "@context": "https://schema.org",
  "@type": "RealEstateAgent",
  name: "Dr. Jan Duffy - Berkshire Hathaway HomeServices Nevada Properties",
  telephone: "+17025001942",
  url: "https://www.grandparkvillagehomes.com/buyers/california-relocator",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Las Vegas",
    addressRegion: "NV",
  },
  areaServed: ["Las Vegas", "Henderson", "Summerlin", "North Las Vegas"],
  priceRange: "$400,000+",
};

export default function CaliforniaRelocatorPage() {
  return (
    <>
<script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(realEstateAgentSchema) }}
      />
      <Navbar />
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          {/* Breadcrumb */}
          <div className="max-w-6xl mx-auto mb-6">
            <nav className="text-sm text-slate-500">
              <Link href="/" className="hover:text-blue-600">Home</Link>
              {" / "}
              <Link href="/buyers" className="hover:text-blue-600">Buyers</Link>
              {" / "}
              <span className="text-slate-900">California Relocator</span>
            </nav>
          </div>

          <PageIllustration scene="road" label="Illustration of a car on the road into the Las Vegas Valley" />
          {/* Hero */}
          <div className="max-w-4xl mx-auto text-center mb-16">
            <div className="inline-flex items-center bg-amber-100 text-amber-800 px-4 py-2 rounded-full text-sm font-semibold mb-6">
              <Sun className="h-4 w-4 mr-2" />
              Moving from California
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 mb-6">
              Relocating from California?<br />
              <span className="text-blue-600">Welcome Home to Las Vegas</span>
            </h1>
            <p className="text-xl md:text-2xl text-slate-600 mb-8">
              No state income tax. A {usd(vegasMarket.lvr.sfMedian)} valley single-family median. Same sunshine.
            </p>
            <a
              href="tel:+17025001942"
              className="inline-flex items-center bg-blue-600 text-white px-8 py-4 rounded-md font-bold text-lg hover:bg-blue-700 transition-colors"
            >
              <Phone className="h-5 w-5 mr-2" />
              Start Your Tax-Free Life → (702) 500-1942
            </a>
          </div>
          <RealScoutListings compact {...realscoutRange("/buyers/california-relocator")} />

          {/* Tax Savings Comparison */}
          <section className="mb-16 bg-gradient-to-br from-green-600 to-green-700 text-white rounded-2xl p-8 md:p-12 max-w-5xl mx-auto">
            <div className="flex items-center justify-center mb-6">
              <Calculator className="h-10 w-10 mr-3" />
              <h2 className="text-3xl font-bold">California vs. Nevada: The Numbers</h2>
            </div>
            <div className="grid md:grid-cols-3 gap-8 mb-8">
              <div className="text-center bg-white/10 rounded-xl p-6">
                <div className="text-4xl font-bold mb-2">0%</div>
                <div className="text-green-100">Nevada State Income Tax</div>
                <div className="text-sm text-green-200 mt-2">Nevada has no personal income tax</div>
              </div>
              <div className="text-center bg-white/10 rounded-xl p-6">
                <div className="text-4xl font-bold mb-2">{usd(vegasMarket.lvr.sfMedian)}</div>
                <div className="text-green-100">Valley Single-Family Median</div>
                <div className="text-sm text-green-200 mt-2">{vegasMarket.month}, Las Vegas REALTORS®</div>
              </div>
              <div className="text-center bg-white/10 rounded-xl p-6">
                <div className="text-4xl font-bold mb-2">$730,000</div>
                <div className="text-green-100">ZIP 89138 Median Sale</div>
                <div className="text-sm text-green-200 mt-2">Includes Grand Park; November 2026, Rechat</div>
              </div>
            </div>
            <div className="text-center">
              <p className="text-green-100 text-lg">
                Your tax savings depend on your income and what you sell in California. Ask a tax advisor for your own numbers before you move.
              </p>
            </div>
          </section>

          {/* What new homes cost in Grand Park */}
          <section className="mb-16 max-w-5xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-4 text-center">
              What New Homes Cost in Grand Park
            </h2>
            <p className="text-slate-600 text-center max-w-3xl mx-auto mb-8">
              Base prices builders list today for three Grand Park collections, before lot premiums and options. Compare
              them with what your California home would sell for.
            </p>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                { price: "$574,950", what: "Iris Glen paired home, 2,040 sq ft", src: "Richmond American Homes" },
                { price: "$645,000", what: "Aberdeen Collection I, 1,869 sq ft, two-story", src: "Tri Pointe Homes" },
                { price: "$1,039,990", what: "Ashland single-story, 2,450 sq ft", src: "Taylor Morrison" },
              ].map((r) => (
                <div key={r.what} className="bg-green-50 border border-green-200 rounded-xl p-6">
                  <div className="text-2xl font-bold text-green-900">From {r.price}</div>
                  <p className="mt-2 text-green-800">{r.what}</p>
                  <p className="mt-2 text-xs text-green-700">{r.src} website, read December 26, 2026</p>
                </div>
              ))}
            </div>
            <p className="mt-4 text-center text-sm text-slate-500">
              <Link href="/neighborhoods/grand-park/market-report" className="text-blue-600 hover:underline">
                See every Grand Park collection
              </Link>
            </p>
          </section>

          {/* Top Neighborhoods for CA Relocators */}
          <section className="mb-16 max-w-5xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">
              Top 3 Neighborhoods for California Relocators
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow">
                <div className="bg-blue-600 text-white p-4">
                  <h3 className="font-bold text-xl">Summerlin</h3>
                  <p className="text-blue-100 text-sm">Summerlin West: {areaPriceTag("summerlin")} (Rechat)</p>
                </div>
                <div className="p-6">
                  <p className="text-slate-600 mb-4">
                    "The Irvine of Las Vegas" - Master-planned with 300+ parks & trails,
                    Downtown Summerlin shopping, and Red Rock Canyon views.
                  </p>
                  <div className="text-sm text-slate-500 mb-4">
                    <strong>Best for:</strong> Orange County and coastal CA relocators
                  </div>
                  <ul className="text-sm space-y-1 text-slate-700">
                    <li className="flex items-center">
                      <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                      Red Rock Canyon views
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                      300+ parks & trails
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                      Upscale dining & shopping
                    </li>
                  </ul>
                  <Link
                    href="/neighborhoods/summerlin"
                    className="block mt-4 text-blue-600 font-semibold hover:text-blue-700"
                  >
                    Explore Summerlin →
                  </Link>
                </div>
              </div>

              <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow">
                <div className="bg-green-600 text-white p-4">
                  <h3 className="font-bold text-xl">Henderson / Inspirada</h3>
                  <p className="text-green-100 text-sm">Henderson: {areaPriceTag("henderson")} (Rechat)</p>
                </div>
                <div className="p-6">
                  <p className="text-slate-600 mb-4">
                    Henderson = San Diego suburbs meets tech corridor. Google's data center,
                    new construction, and resort-style community amenities.
                  </p>
                  <div className="text-sm text-slate-500 mb-4">
                    <strong>Best for:</strong> Tech workers, remote workers, San Diego relocators
                  </div>
                  <ul className="text-sm space-y-1 text-slate-700">
                    <li className="flex items-center">
                      <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                      Tech job growth
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                      Resort-style community pools
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                      New construction options
                    </li>
                  </ul>
                  <Link
                    href="/neighborhoods/henderson"
                    className="block mt-4 text-blue-600 font-semibold hover:text-blue-700"
                  >
                    Explore Henderson →
                  </Link>
                </div>
              </div>

              <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow">
                <div className="bg-purple-600 text-white p-4">
                  <h3 className="font-bold text-xl">The Ridges</h3>
                  <p className="text-purple-100 text-sm">{areaPriceTag("the-ridges")} (Rechat)</p>
                </div>
                <div className="p-6">
                  <p className="text-slate-600 mb-4">
                    Newport Coast quality, Vegas prices. Guard-gated luxury with Strip views,
                    the private Amara Golf Club (formerly Bear's Best), and custom estates.
                  </p>
                  <div className="text-sm text-slate-500 mb-4">
                    <strong>Best for:</strong> Beverly Hills/Newport Beach luxury buyers
                  </div>
                  <ul className="text-sm space-y-1 text-slate-700">
                    <li className="flex items-center">
                      <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                      Guard-gated privacy
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                      Custom home sites
                    </li>
                    <li className="flex items-center">
                      <CheckCircle className="h-4 w-4 text-green-500 mr-2" />
                      Red Rock Canyon access
                    </li>
                  </ul>
                  <Link
                    href="/neighborhoods/the-ridges"
                    className="block mt-4 text-blue-600 font-semibold hover:text-blue-700"
                  >
                    Explore The Ridges →
                  </Link>
                </div>
              </div>
            </div>
          </section>

          {/* Remote Work Lifestyle */}
          <section className="mb-16 bg-slate-50 rounded-2xl p-8 md:p-12 max-w-5xl mx-auto">
            <div className="flex items-center mb-6">
              <Briefcase className="h-8 w-8 text-blue-600 mr-3" />
              <h2 className="text-3xl font-bold text-slate-900">Remote Work, Vegas Lifestyle</h2>
            </div>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <p className="text-slate-700 mb-4">
                  Keep your California salary, lose the California taxes. Thousands of tech workers,
                  executives, and entrepreneurs have discovered that Las Vegas offers the perfect
                  remote work base:
                </p>
                <ul className="space-y-3">
                  <li className="flex items-start">
                    <TrendingUp className="h-5 w-5 text-green-600 mr-2 mt-1 flex-shrink-0" />
                    <span><strong>Same income, lower costs:</strong> Keep your Bay Area salary while paying Nevada prices</span>
                  </li>
                  <li className="flex items-start">
                    <Plane className="h-5 w-5 text-blue-600 mr-2 mt-1 flex-shrink-0" />
                    <span><strong>Easy travel:</strong> Direct flights to SFO, LAX, SJC for when you need to be in-office</span>
                  </li>
                  <li className="flex items-start">
                    <Sun className="h-5 w-5 text-amber-500 mr-2 mt-1 flex-shrink-0" />
                    <span><strong>Work-life balance:</strong> Golf at 2pm, hike Red Rock after work, world-class dining</span>
                  </li>
                </ul>
              </div>
              <div className="bg-white rounded-xl p-6 border border-slate-200">
                <h3 className="font-bold text-slate-900 mb-4">Henderson Tech Corridor</h3>
                <p className="text-slate-600 mb-4">
                  Large data centers operate across the valley, including in Henderson, and
                  Nevada has no corporate income tax.
                </p>
                <p className="text-sm text-slate-500">
                  Many California tech workers find themselves with <em>more</em> local job options
                  after moving to Vegas than they expected.
                </p>
              </div>
            </div>
          </section>

          {/* FAQ Section */}
          <section className="mb-16 max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">
              California Relocator FAQs
            </h2>
            <div className="space-y-6">
              <div className="bg-white border border-slate-200 rounded-lg p-6">
                <h3 className="font-bold text-slate-900 mb-2">
                  How much can I save moving from California to Nevada?
                </h3>
                <p className="text-slate-600">
                  Nevada has no state income tax, so the savings depend on your California tax
                  bill. On housing, the Las Vegas Valley single-family median was {usd(vegasMarket.lvr.sfMedian)} in{" "}
                  {vegasMarket.month} (Las Vegas REALTORS®). Dr. Jan can price a specific Las Vegas home against
                  what your California home would sell for.
                </p>
              </div>
              <div className="bg-white border border-slate-200 rounded-lg p-6">
                <h3 className="font-bold text-slate-900 mb-2">
                  What neighborhoods do California relocators prefer?
                </h3>
                <p className="text-slate-600">
                  California buyers typically gravitate toward Summerlin (similar to Irvine/coastal
                  communities), Henderson (similar to San Diego suburbs, with new construction and a
                  growing tech corridor), and The Ridges
                  (comparable to Newport Coast luxury). These areas offer the quality and amenities
                  California buyers expect.
                </p>
              </div>
              <div className="bg-white border border-slate-200 rounded-lg p-6">
                <h3 className="font-bold text-slate-900 mb-2">
                  How long does it take to establish Nevada residency?
                </h3>
                <p className="text-slate-600">
                  Nevada residency can be established immediately upon moving. To benefit from no
                  state income tax, update your driver's license, register your vehicles, and
                  register to vote in Nevada. Most people complete this within 30 days.
                </p>
              </div>
              <div className="bg-white border border-slate-200 rounded-lg p-6">
                <h3 className="font-bold text-slate-900 mb-2">
                  Are there direct flights from Las Vegas to California?
                </h3>
                <p className="text-slate-600">
                  Yes! Las Vegas has extensive flight options to California. Southwest, United, and
                  other carriers offer dozens of daily flights to LAX, SFO, SAN, and other California
                  airports. Flight times are typically 1-1.5 hours.
                </p>
              </div>
              <div className="bg-white border border-slate-200 rounded-lg p-6">
                <h3 className="font-bold text-slate-900 mb-2">
                  What about schools compared to California?
                </h3>
                <p className="text-slate-600">
                  Nevada public schools overall rank lower than California's, and ratings vary
                  school by school. Dr. Jan Duffy can tell you which public schools are assigned to any
                  home you're considering, so you can review them yourself. Private options are
                  also available.
                </p>
              </div>
            </div>
          </section>

          {/* Expert Quote */}
          <section className="mb-16 max-w-4xl mx-auto">
            <div className="bg-blue-50 border-l-4 border-blue-600 rounded-r-xl p-8">
              <blockquote className="text-lg text-slate-700 italic mb-4">
                "I've helped hundreds of California buyers make the move to Las Vegas. The most
                common reaction? 'Why didn't we do this sooner?' Between the tax savings, the space,
                and the lifestyle, most clients can't believe what their California equity buys here.
                Licensed since 2008, I guide you through every step of the
                move—you don't have to figure this out alone."
              </blockquote>
              <cite className="text-slate-900 font-semibold">
                <span className="inline-flex items-center gap-3 not-italic">
                  <AgentPhoto size={48} />
                  <span>— Dr. Jan Duffy, Grand Park Village Homes</span>
                </span>
              </cite>
            </div>
          </section>

          {/* CTA */}
          <section className="text-center bg-blue-600 text-white rounded-2xl p-8 md:p-12 max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Start Your Tax-Free Life?
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Get a personalized relocation consultation with Dr. Jan Duffy. She'll show you exactly
              what your California equity buys in Las Vegas and help you find the perfect neighborhood.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:+17025001942"
                className="inline-flex items-center justify-center bg-white text-blue-600 px-8 py-4 rounded-md font-bold text-lg hover:bg-blue-50 transition-colors"
              >
                <Phone className="h-5 w-5 mr-2" />
                Call/Text (702) 500-1942
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center bg-blue-500 text-white px-8 py-4 rounded-md font-bold text-lg hover:bg-blue-400 transition-colors"
              >
                Schedule Consultation
              </Link>
            </div>
            <p className="mt-6 text-blue-200 text-sm">
              Dr. Jan Duffy | Grand Park Village Homes
            </p>
          </section>
        </div>
        <div className="text-center text-sm text-slate-500 mt-8">Last updated December 26, 2026</div>
      </main>
      <Footer />
    </>
  );
}
