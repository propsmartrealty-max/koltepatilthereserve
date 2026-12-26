import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms, MahaRERA Disclaimers & Editorial Standards | Kolte Patil The Reserve",
  description:
    "Terms of Use, MahaRERA PM1261012600748 statutory disclosures, and Google Helpful Content editorial methodology for The Reserve by Kolte-Patil, Sinhgad Road, Pune.",
  alternates: {
    canonical: "https://koltepatil.digital/terms",
  },
};

export default function TermsPage() {
  return (
    <main className="flex-1 w-full flex flex-col bg-[#06160E] text-white">
      <section className="pt-40 pb-16 px-6 md:px-12 border-b border-white/10">
        <div className="container mx-auto max-w-4xl text-center">
          <span className="text-[11px] uppercase tracking-[0.25em] text-[#D4AF37] font-semibold block mb-4">
            Statutory Compliance &amp; Google Helpful Content Standards
          </span>
          <h1 className="font-serif text-4xl md:text-5xl mb-4 leading-tight text-white">
            Terms of Use &amp; Statutory Disclaimers
          </h1>
          <p className="text-xs text-white/60">Effective Date: January 1, 2026 • MahaRERA: PM1261012600748</p>
        </div>
      </section>

      <section className="py-16 px-6 md:px-12">
        <article className="container mx-auto max-w-4xl space-y-8 text-sm md:text-base text-[#C8D6CF] leading-relaxed font-light">
          <section className="space-y-3">
            <h2 className="font-serif text-2xl text-white">1. MahaRERA Registration &amp; Statutory Notice</h2>
            <p>
              Phase 1 of The Reserve (<strong className="text-white">Vyana Phase-I — Towers T5, T6, T7</strong>) at Vadgaon Khurd, Sinhgad Road, Pune – 411041 is registered with the Maharashtra Real Estate Regulatory Authority (MahaRERA) under Registration No.{" "}
              <strong className="text-[#D4AF37]">PM1261012600748</strong>. Official sanctions, quarterly progress, and promoter disclosures are available at{" "}
              <a
                href="https://maharera.maharashtra.gov.in"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#D4AF37] hover:underline"
              >
                maharera.maharashtra.gov.in
              </a>
              .
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-2xl text-white">2. Editorial Accuracy &amp; Helpful Content Policy</h2>
            <p>
              All market reports, EMI/stamp-duty calculators, and Pune micro-market comparisons published on <strong className="text-white">koltepatil.digital</strong> are authored for transparent buyer decision-making. Statutory stamp duty rates (PMC 7% standard, 6% female co-owner concession) and home loan benchmarks (8.5% p.a.) are indicative; final transaction figures are governed by the registered Agreement for Sale and prevailing Government of Maharashtra notifications.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-2xl text-white">3. Artistic Impressions &amp; Specifications</h2>
            <p>
              Architectural renders, 3D masterplan views, floor plans, and amenity depictions are artistic impressions for illustrative reference. Carpet areas (791 sq.ft. for 2 BHK and 1,016 sq.ft. for 3 BHK) are stated as per RERA definitions. Specifications and layouts remain subject to statutory approvals.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="font-serif text-2xl text-white">4. Governing Law &amp; Jurisdiction</h2>
            <p>
              Use of this website is governed by the laws of India, with exclusive jurisdiction vested in the competent courts at Pune, Maharashtra. For verified project documentation, visit our{" "}
              <Link href="/kolte-patil-the-reserve-rera" className="text-[#D4AF37] hover:underline">
                MahaRERA Legal Hub
              </Link>
              .
            </p>
          </section>
        </article>
      </section>
    </main>
  );
}
