import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/layouts/Navbar";
import Footer from "@/components/layouts/Footer";
import RealScoutListings from "@/components/realscout/RealScoutListings";
import { realscoutRange } from "@/lib/realscout-ranges";
import PageIllustration from "@/components/PageIllustration";
import SchemaScript from "@/components/SchemaScript";
import { grandParkImages } from "@/lib/grand-park-media";
import { combineSchemas, generateBreadcrumbSchema, generateFAQSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Grand Park in Summerlin: What Is Open and What Is Planned",
  description:
    "Summerlin plans Grand Park at more than 90 acres. Council Park (21 acres) and Terrace Park (2.6 acres) opened in December 2025; the remaining phases are still being planned. Dr. Jan Duffy.",
  keywords: [
    "Grand Park Summerlin",
    "Council Park at Grand Park",
    "Terrace Park Summerlin pickleball",
    "Grand Park Village amenities",
  ],
};

/** Each row from summerlin.com, read December 26, 2026. */
const parkGuide = [
  {
    name: "Council Park at Grand Park",
    status: "Open since December 2025",
    size: "21 acres",
    detail:
      "The first phase of Grand Park: baseball fields, pickleball and basketball courts, a splash pad, a playground and adult exercise stations.",
    source: "summerlin.com history timeline and Oct. 13, 2026 article",
  },
  {
    name: "Terrace Park",
    status: "Open since December 2025",
    size: "2.6 acres",
    detail: "A smaller park in Grand Park village with a play area and pickleball courts.",
    source: "summerlin.com history timeline",
  },
  {
    name: "Grand Park, later phases",
    status: "Planned",
    size: "Rest of the 90+ acres",
    detail:
      "Summerlin says the park is being developed in phases. No opening date for the remaining phases has been published.",
    source: "summerlin.com, Oct. 13 and Nov. 30, 2026",
  },
  {
    name: "Glenrock private park",
    status: "Planned",
    size: "Not published",
    detail: "Toll Brothers' gated Glenrock neighborhood has a planned private park for its own residents.",
    source: "summerlin.com, Nov. 30, 2026",
  },
];

const faqs = [
  {
    question: "How big is Grand Park?",
    answer:
      "Summerlin describes Grand Park as its largest park, spanning more than 90 acres when complete and built in phases. About 21 acres, the Council Park phase, is open today (summerlin.com).",
  },
  {
    question: "What can I use at Grand Park now?",
    answer:
      "Council Park at Grand Park opened in December 2025 with baseball fields, pickleball and basketball courts, a splash pad, a playground and adult exercise stations. Terrace Park, 2.6 acres with a play area and pickleball courts, opened the same month.",
  },
  {
    question: "When will the rest of the park open?",
    answer:
      "Summerlin has not published a date. If a homesite is sold to you as being next to a future part of the park, ask the builder what is built today and what is still planned, and get it in writing.",
  },
  {
    question: "Which homes sit near the park?",
    answer:
      "Grand Park village has single-family homes, paired homes and townhomes from 1,430 to 4,731 square feet. As of December 2026, builder prices run from the $400,000s to nearly $2 million (summerlin.com).",
  },
];

export default function GrandParkParkPage() {
  return (
    <>
      <SchemaScript
        schema={combineSchemas(
          generateBreadcrumbSchema([
            { name: "Home", url: "/" },
            { name: "Grand Park", url: "/neighborhoods/grand-park" },
            { name: "Central park", url: "/neighborhoods/grand-park/park" },
          ]),
          generateFAQSchema(faqs)
        )}
      />
      <Navbar />
      <main className="pb-16 pt-28">
        <div className="container mx-auto px-4">
          <PageIllustration scene="desert" label="Illustration of desert mountains above neighborhood rooftops" />
          <header className="mx-auto mb-10 max-w-3xl">
            <p className="text-sm font-semibold text-blue-700">Grand Park Village Homes</p>
            <h1 className="mt-2 text-4xl font-bold text-slate-900 md:text-5xl">Grand Park: what is open and what is planned</h1>
            <p className="mt-4 text-xl text-slate-600">
              Summerlin plans Grand Park at more than 90 acres, north of Far Hills Avenue and west of the 215 Beltway. The
              first 21 acres are open; the rest is still being planned.
            </p>
            <p className="mt-2 text-sm text-slate-500">Last updated December 26, 2026</p>
          </header>
          <RealScoutListings compact {...realscoutRange("/neighborhoods/grand-park/park")} />
          <div className="relative mx-auto mb-10 h-72 max-w-5xl overflow-hidden rounded-2xl md:h-96">
            <Image
              src={grandParkImages.park}
              alt="Illustration of a park with ball fields, courts, and paths beside new homes"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 1024px"
              priority
            />
            <span className="absolute bottom-2 right-3 rounded bg-black/40 px-2 py-0.5 text-[11px] font-medium text-white/90">Illustration</span>
          </div>
          <section className="mx-auto max-w-3xl">
            <h2 className="text-3xl font-bold text-slate-900">Park guide</h2>
            <div className="mt-4 space-y-4">
              {parkGuide.map((p) => (
                <article key={p.name} className="rounded-xl border border-slate-200 p-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-xl font-semibold text-slate-900">{p.name}</h3>
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        p.status === "Planned" ? "bg-amber-100 text-amber-900" : "bg-green-100 text-green-900"
                      }`}
                    >
                      {p.status}
                    </span>
                  </div>
                  <p className="mt-1 text-sm font-medium text-slate-500">{p.size}</p>
                  <p className="mt-2 text-slate-700">{p.detail}</p>
                  <p className="mt-2 text-xs text-slate-500">Source: {p.source}</p>
                </article>
              ))}
            </div>
            <p className="mt-6 text-lg text-slate-700">
              Homes around the park include single-family houses, paired homes, and townhomes. For the builder list, see{" "}
              <Link href="/neighborhoods/grand-park/builders" className="font-medium text-blue-700 hover:underline">Grand Park builders</Link>.
              For the Toll Brothers pin, see{" "}
              <Link href="/neighborhoods/grand-park/glenrock" className="font-medium text-blue-700 hover:underline">Glenrock at 360 Talon Heights St</Link>.
            </p>
            <p className="mt-4 text-lg text-slate-700">
              Call or text Dr. Jan Duffy at <a href="tel:+17025001942" className="font-medium text-blue-700">(702) 500-1942</a>.
            </p>
          </section>
          <section className="mx-auto mt-12 max-w-3xl">
            <h2 className="mb-6 text-3xl font-bold text-slate-900">Park questions</h2>
            {faqs.map((faq) => (
              <div key={faq.question} className="mb-6">
                <h3 className="text-xl font-semibold text-slate-900">{faq.question}</h3>
                <p className="mt-2 text-slate-700">{faq.answer}</p>
              </div>
            ))}
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
